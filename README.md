# Ibrahim Salman — Developer Portfolio

Next.js 15 portfolio focused on real, shipped work: a live RAG-based AI assistant (UET GPT),
a code-protection tool (Nightshade), OCR systems, and automation pipelines.

## Tech Stack

- Framework: Next.js 15 (App Router)
- Language: TypeScript (strict)
- Styling: CSS variables + component-level inline styles
- Animation: Framer Motion with `LazyMotion`
- Theme: `next-themes`
- Assistant: Vercel AI SDK + Groq (`/assistant`, `/api/chat`, `/api/health`)

## Featured Projects (kept in sync with GitHub)

- **UET GPT** — flagship. Live at https://uet-gpt.vercel.app (`devhms/uet_gpt`)
- **Nightshade** — code anti-scraping tool, v3.5.0 (`devhms/nightshade`)
- **B.L.A.S.T.** — OCR engine with live Streamlit demo (`devhms/OCR`)
- **Dawn Scraper** — news-to-JSON pipeline
- **Capital Suite** — Java OOP coursework

When a project changes, update `lib/projects.ts`, the matching page under `app/projects/`,
`data/ibrahim/knowledge.ts` (assistant facts), and `public/llms.txt` together.

## Security + SEO Baseline

- Security headers in `middleware.ts` (`nosniff`, `DENY`, referrer policy, permissions policy, CORP).
- Canonical URL, robots, OpenGraph/Twitter metadata in `lib/metadata.ts`; JSON-LD in `components/seo/Schema.tsx`.
- `app/robots.ts` and `app/sitemap.ts` provide crawler-ready defaults; `public/llms.txt` for AI crawlers.

## Development

Prerequisites: Node.js 18+, npm.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
```

Assistant env vars (`.env.local` for dev):

```bash
GROQ_API_KEY=your_key_here
GROQ_MODEL=llama-3.3-70b-versatile
```

## Content Update Checklist

1. Validate claims against the linked repo README and recent commits.
2. Keep `lib/projects.ts`, project pages, assistant knowledge, and `llms.txt` in sync.
3. Re-run lint, typecheck, and build before shipping.

## License

MIT (c) Ibrahim Salman
