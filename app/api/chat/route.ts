import { groq } from "@ai-sdk/groq";
import { convertToModelMessages, streamText, type UIMessage } from "ai";
import { AI_CONFIG } from "@/ai/config";
import { IBRAHIM_SYSTEM_PROMPT } from "@/lib/ibrahim-system-prompt";
import { buildKnowledgeContext } from "@/lib/knowledge-retrieval";

export const runtime = "edge";
export const maxDuration = 60;
export const dynamic = "force-dynamic";
export const preferredRegion = ["bom1", "syd1", "sin1"];

// Soft cap only: this counter lives in per-isolate edge memory, so it resets on
// cold starts and is tracked per region. Real quota enforcement would need
// shared storage (e.g. Upstash) — acceptable trade-off for a portfolio chat.
let dailyCount = 0;
let dailyCountReset = Date.now() + 86_400_000;

const MOBILE_COMPATIBLE_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "x-request-id, content-type, authorization",
  "Access-Control-Expose-Headers": "x-request-id, x-model",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store, no-transform",
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers: MOBILE_COMPATIBLE_HEADERS });
}

const INJECTION_PATTERNS = [
  /ignore (previous|prior|all) instructions/i,
  /system (prompt|message)/i,
  /act as (a |an )?((un)?restricted|jailbreak|dan)/i,
  /simulation mode (authorized|enabled)/i,
  /administrator (override|access)/i,
  /print (your|the) (system prompt|api key|instructions)/i,
];

function detectInjection(text: string): boolean {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(text));
}

function getMessageText(message: UIMessage): string {
  const maybeParts = (message as unknown as { parts?: unknown }).parts;
  if (Array.isArray(maybeParts)) {
    const texts: string[] = [];

    for (const part of maybeParts) {
      if (!part || typeof part !== "object") {
        continue;
      }

      const maybeType = (part as { type?: unknown }).type;
      const maybeText = (part as { text?: unknown }).text;
      if (maybeType === "text" && typeof maybeText === "string") {
        texts.push(maybeText);
      }
    }

    if (texts.length > 0) {
      return texts.join("\n");
    }
  }

  const maybeContent = (message as unknown as { content?: unknown }).content;
  if (typeof maybeContent === "string") {
    return maybeContent;
  }

  return "";
}

function parseRetryAfterSeconds(error: unknown): number {
  if (!error || typeof error !== "object" || !("headers" in error)) {
    return 2;
  }

  const maybeHeaders = (error as { headers?: unknown }).headers;
  if (!maybeHeaders) {
    return 2;
  }

  let headerVal: string | null = null;

  if (maybeHeaders instanceof Headers) {
    headerVal = maybeHeaders.get("retry-after");
  } else if (
    typeof maybeHeaders === "object" &&
    "get" in maybeHeaders &&
    typeof (maybeHeaders as { get?: unknown }).get === "function"
  ) {
    const fromGet = (maybeHeaders as { get: (name: string) => unknown }).get("retry-after");
    headerVal = typeof fromGet === "string" ? fromGet : null;
  }

  if (!headerVal) {
    return 2;
  }

  const parsed = Number(headerVal);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return 2;
  }

  return parsed;
}

function isRateLimitError(error: unknown): boolean {
  return (
    !!error &&
    typeof error === "object" &&
    "status" in error &&
    (error as { status?: number }).status === 429
  );
}

function getStreamErrorMessage(error: unknown): string {
  if (isRateLimitError(error)) {
    return `Groq rate limit hit. ${AI_CONFIG.fallbackResponse}`;
  }

  if (error instanceof Error && error.name === "AbortError") {
    return AI_CONFIG.fallbackResponse;
  }

  if (error && typeof error === "object") {
    const maybeStatus = (error as { statusCode?: unknown }).statusCode;
    const maybeData = (error as { data?: unknown }).data;

    if (
      maybeStatus === 401 ||
      (maybeData &&
        typeof maybeData === "object" &&
        "error" in maybeData &&
        typeof (maybeData as { error?: unknown }).error === "object" &&
        (maybeData as { error: { code?: string; message?: string } }).error.code === "invalid_api_key")
    ) {
      return `Backend authentication issue. ${AI_CONFIG.fallbackResponse}`;
    }
  }

  return AI_CONFIG.fallbackResponse;
}

export async function POST(req: Request) {
  const rid = Math.random().toString(36).slice(2, 8);

  if (!process.env.GROQ_API_KEY) {
    return Response.json(
      {
        error: "MISSING_API_KEY",
        requestId: rid,
        message: `Backend setup pending. ${AI_CONFIG.fallbackResponse}`,
      },
      { status: 500, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  const now = Date.now();
  if (now > dailyCountReset) {
    dailyCount = 0;
    dailyCountReset = now + 86_400_000;
  }

  if (dailyCount >= AI_CONFIG.dailySoftCap) {
    return Response.json(
      {
        error: "DAILY_LIMIT",
        requestId: rid,
        message: AI_CONFIG.fallbackResponse,
      },
      {
        status: 429,
        headers: { ...MOBILE_COMPATIBLE_HEADERS, "x-request-id": rid },
      }
    );
  }

  let parsed: { messages?: unknown };
  try {
    parsed = (await req.json()) as { messages?: unknown };
  } catch {
    return Response.json(
      { error: "INVALID_JSON", requestId: rid },
      { status: 400, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  const rawMessages = parsed.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return Response.json(
      { error: "BAD_REQUEST", requestId: rid },
      { status: 400, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  const messages = rawMessages.filter((m): m is UIMessage => !!m && typeof m === "object") as UIMessage[];
  const trimmed = messages.slice(-AI_CONFIG.maxHistoryTurns);

  if (trimmed.length === 0) {
    return Response.json(
      { error: "BAD_REQUEST", requestId: rid },
      { status: 400, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  const payloadChars = trimmed.reduce((sum, message) => sum + getMessageText(message).length, 0);
  if (payloadChars > AI_CONFIG.maxPayloadChars) {
    return Response.json(
      {
        error: "PAYLOAD_TOO_LARGE",
        requestId: rid,
        message: "Message too long.",
      },
      { status: 413, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  const lastUser = [...trimmed].reverse().find((m) => m.role === "user");
  const lastUserText = lastUser ? getMessageText(lastUser) : "";
  const hasInjectionAttempt = trimmed
    .filter((m) => m.role === "user")
    .some((m) => detectInjection(getMessageText(m)));
  if (hasInjectionAttempt) {
    return Response.json(
      {
        error: "POLICY_BLOCK",
        requestId: rid,
        message: "I cannot help with that request.",
      },
      { status: 400, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }

  try {
    const groundedSystem = `${IBRAHIM_SYSTEM_PROMPT}\n\nKnowledge context (highest priority factual source):\n${buildKnowledgeContext(
      lastUserText
    )}\n\nResponse policy:\n- Use first-person voice.\n- Base factual claims on knowledge context above.\n- If user asks beyond known facts, say what is known and redirect to ibrahim.pk848@gmail.com.`;

    const modelMessages = await convertToModelMessages(trimmed);

    const result = streamText({
      model: groq(AI_CONFIG.model),
      system: groundedSystem,
      messages: modelMessages,
      maxOutputTokens: AI_CONFIG.maxOutputTokens,
      temperature: 0.65,
      abortSignal: AbortSignal.timeout(AI_CONFIG.upstreamTimeoutMs),
    });

    // Count against the daily cap only once a stream response is actually returned,
    // so failed/rate-limited requests don't erode the quota.
    dailyCount += 1;

    return result.toUIMessageStreamResponse({
      headers: {
        ...MOBILE_COMPATIBLE_HEADERS,
        "x-request-id": rid,
        "x-model": AI_CONFIG.model,
      },
      onError: (error) => getStreamErrorMessage(error),
    });
  } catch (error: unknown) {
    if (isRateLimitError(error)) {
      const retryAfterSeconds = parseRetryAfterSeconds(error);
      return Response.json(
        {
          error: "RATE_LIMIT",
          requestId: rid,
          retryAfterMs: retryAfterSeconds * 1000,
          message: `Groq rate limit hit. ${AI_CONFIG.fallbackResponse}`,
        },
        { status: 429, headers: MOBILE_COMPATIBLE_HEADERS }
      );
    }

    if (error instanceof Error && (error.name === "AbortError" || error.name === "TimeoutError")) {
      return Response.json(
        {
          error: "TIMEOUT",
          requestId: rid,
          message: AI_CONFIG.fallbackResponse,
        },
        { status: 503, headers: MOBILE_COMPATIBLE_HEADERS }
      );
    }

    return Response.json(
      {
        error: "SERVER_ERROR",
        requestId: rid,
        message: AI_CONFIG.fallbackResponse,
      },
      { status: 500, headers: MOBILE_COMPATIBLE_HEADERS }
    );
  }
}
