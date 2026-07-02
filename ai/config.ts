export const AI_CONFIG = {
  model: (process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile") as string,
  maxOutputTokens: 350,
  maxHistoryTurns: 12,
  maxPayloadChars: 8000,
  upstreamTimeoutMs: 25000,
  dailySoftCap: 800,
  fallbackResponse:
    "Something went wrong on the backend. You can still reach me at ibrahim.pk848@gmail.com and I will get back to you.",
} as const;
