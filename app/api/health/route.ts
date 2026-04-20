import { AI_CONFIG } from "@/ai/config";

export const runtime = "edge";
export const dynamic = "force-dynamic";

export async function GET() {
  const hasKey = !!process.env.GROQ_API_KEY;

  return Response.json(
    {
      ok: hasKey,
      model: AI_CONFIG.model,
      region: AI_CONFIG.preferredRegion,
      maxOutputTokens: AI_CONFIG.maxOutputTokens,
      ts: new Date().toISOString(),
    },
    { status: hasKey ? 200 : 500 }
  );
}
