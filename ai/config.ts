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
    "Yaar, AI side lag raha hai abhi. Direct contact karo: ibrahim.pk848@gmail.com - ya portfolio check karo: portfoliofinal-lyart-tau.vercel.app",
} as const;
