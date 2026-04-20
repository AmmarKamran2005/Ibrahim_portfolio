# Ibrahim GPT - Deploy Checklist

Every production deploy should pass this checklist.

## Before every deploy

```bash
# 1) Type-check first
npm run typecheck

# 2) Optional monthly package drift check
npm run upgrade-check
```

## After every deploy

```bash
# 3) Verify env and model wiring
curl https://your-domain.vercel.app/api/health

# Expected: { "ok": true, "model": "llama-3.3-70b-versatile", ... }

# 4) Send one chat request
curl -X POST https://your-domain.vercel.app/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"id":"u1","role":"user","parts":[{"type":"text","text":"salam"}]}]}'
```

## Required Vercel environment variables

Project -> Settings -> Environment Variables:

| Variable | Value |
|---|---|
| `GROQ_API_KEY` | `gsk_...` from console.groq.com/keys |
| `GROQ_MODEL` | `llama-3.3-70b-versatile` |

## Monthly upgrade ritual

```bash
npm run upgrade-check
npm install ai@latest @ai-sdk/groq@latest @ai-sdk/react@latest
npm run typecheck
npm run build
```

If upgrade breaks, check AI SDK migration guides and adjust in small commits.

## Debug order when chat fails

1. `GET /api/health` -> ensure key/model are loaded.
2. Check Vercel Function logs for `/api/chat`.
3. Check Groq dashboard for quota/rate limits.
4. Re-run the curl chat test to isolate frontend vs backend.

## Free-tier budget notes

- Groq free limits are strict; this app includes daily cap and per-IP cooldown guards.
- Keep prompts concise and avoid long transcripts to stay under token/min limits.
