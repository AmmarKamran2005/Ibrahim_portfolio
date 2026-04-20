export const AI_CONFIG = {
  model: (process.env.GROQ_MODEL ?? "llama-3.3-70b-versatile") as string,
  maxOutputTokens: 350,
  maxHistoryTurns: 12,
  maxPayloadChars: 8000,
  upstreamTimeoutMs: 22000,
  perIpCooldownMs: 3000,
  dailySoftCap: 800,
  preferredRegion: "bom1" as const,
  fallbackResponse:
    "Yaar, backend issue aa gaya. You can still reach me at ibrahim.pk848@gmail.com and I will get back to you.",
} as const;
