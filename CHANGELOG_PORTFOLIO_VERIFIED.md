# Portfolio Verification Changelog

Date: 2026-04-03

## Why this update

Project descriptions had drifted from actual repository state. This pass aligns portfolio claims
with verifiable public sources and tightens baseline security/SEO/documentation.

## Verified Content Corrections

### Zuban

- Updated from a speculative local LLM tutoring narrative to the currently verifiable repository direction:
  offline speech-to-text (Handy-based architecture).
- Updated stack references to Tauri/Rust/React/Whisper/Parakeet.
- Updated architecture and impact sections to match current commit focus (WER scripts, CPU optimization paths).

Files:

- `app/projects/zuban/page.tsx`
- `lib/projects.ts`

### B.L.A.S.T.

- Corrected from stock-tracker narrative to OCR engine narrative aligned with `devhms/OCR`.
- Updated architecture section to A.N.T. layered model and OCR data flow.
- Updated stack/tagline and code sample to OCR pipeline representation.

Files:

- `app/projects/blast/page.tsx`
- `lib/projects.ts`

### Supporting consistency updates

- Updated `app/uses/page.tsx` AI/Data sections to reflect current tool emphasis.
- Updated terminal sample commit log text in `components/terminal/commands/data.ts`.
- Updated `app/about/page.tsx` stack snippet for consistency.

## Security and SEO Hardening

- Replaced middleware telemetry headers with practical security headers:
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
  - `Cross-Origin-Resource-Policy: same-origin`

- Expanded metadata quality:
  - keywords, canonical URL, richer OpenGraph/Twitter metadata, improved robots hints.

- Added crawler files:
  - `app/robots.ts`
  - `app/sitemap.ts`

Files:

- `middleware.ts`
- `lib/metadata.ts`
- `app/robots.ts`
- `app/sitemap.ts`

## Documentation Added/Updated

- Rewrote `README.md` for maintainable, factual project guidance.
- Added `RESEARCH_SKILLS_REPORT.md` with web-search skill/tool ranking and operational recommendations.

## Verification Sources Used

- `https://github.com/devhms/Zuban` (`README.md`, `package.json`, recent commits)
- `https://github.com/devhms/OCR` (`README.md`, `ARCHITECTURE.md`, recent commits)
- Public docs for Firecrawl, Tavily, SerpApi, and Browser-use

## Notes

- No destructive git operations were performed.
- Existing unrelated local changes were preserved.

## Additional Cleanup + Quality Pass

- Added `.playwright-mcp/` and `.firecrawl/` to `.gitignore` and removed local transient artifact directories.
- Updated `next.config.ts` with `outputFileTracingRoot: process.cwd()` to address workspace root tracing warning guidance.
- Fixed stale filename labels in project code tabs:
  - `app/projects/zuban/page.tsx` now references `src-tauri/transcribe.ts`
  - `app/projects/blast/page.tsx` now references `blast_ocr/main.py`
- Synced terminal-facing stack strings with verified portfolio direction (replaced LangChain references with Tauri/OCR).
