# Portfolio Overhaul — Session Notes (July 2026)

This documents what changed in this session and what you (Ibrahim) need to
do before publishing. Delete this file once you've read it — it's not meant
to ship with the site.

---

## Why this happened

Starting complaint: "people who see my portfolio don't get what I'm
showing them," plus a general "make it impressive" + "find bugs" request.
Two rounds of deep, multi-agent audits (GitHub inventory, content/clarity,
technical/bugs, hero-section design research) turned up a lot — most of it
now fixed.

---

## What changed

### 1. Content — clarity over cleverness
- **Hero rewritten.** Old: "Software that ships." (a slogan, says nothing).
  New: *"I build AI tools and automation that do real work."* — states who
  you are and what you do in one line, backed by a subline naming the three
  live things a visitor can try right now.
- **Project lineup updated to match your actual GitHub.** Added **UET GPT**
  (your newest, most impressive, actually-deployed project — a RAG chatbot
  with Convex/Clerk/multi-LLM routing) and **Nightshade** (your Java
  code-anti-scraping tool) as featured projects. **Removed Zuban** — its
  public repo README is a verbatim copy of the upstream "Handy" project, so
  it read as an unattributed clone to anyone who clicked through.
- **Plain-English subtitles added to every project** ("B.L.A.S.T." →
  "Reads text out of documents (OCR)") so non-technical visitors (recruiters,
  clients) understand what each thing does without clicking in.
- **About page got a real prose bio** — it used to be *only* a TypeScript
  code block, unreadable to non-developers.
- **Removed self-grading language everywhere** ("a real production system,"
  "fully test-covered," "forensic audit," "serious hardening") — replaced
  with concrete, verifiable claims. Recruiters trust evidence, not adjectives.
- **Deduplicated mottos.** The site used to repeat "Discipline equals
  freedom" (an uncredited Jocko Willink quote) and "Ship first. Polish
  after." in 4+ places. Now it's just "Ship first. Polish after." once.
- **AI assistant ("Ibrahim GPT") had a hidden "Combat Mode"** that
  instructed it to insult rude visitors in Roman Urdu, in your first-person
  voice. **This was deleted.** It was a genuine reputational risk — a
  recruiter testing the bot could have gotten mocked by "you," on your own
  site. The assistant now has a professional, English-default voice.

### 2. Real bugs fixed
- **Terminal page rendered colorless** — 165+ places referenced
  `var(--term-*)` CSS variables that were never defined anywhere. Fixed.
- **Syntax highlighting was broken on every code block** (About page + all
  5 project "Code" tabs) — the syntax highlighter (`sugar-high`) emits
  `color: var(--sh-keyword)` etc., but the CSS defined `.sh-keyword`
  *classes* instead, which do nothing. Fixed — code blocks now show real
  color (keywords, strings, etc.).
- **Card shadows were invisible site-wide** — `var(--shadow-sm)` was used
  in 9+ places but never defined. Fixed.
- **OG image (the preview image shown when your link is shared on
  LinkedIn/Twitter/Slack) was a mislabeled JPEG at the wrong dimensions.**
  Replaced with a generated image at the correct 1200×630 PNG spec, showing
  the new hero headline.
- **Next.js had a known security vulnerability** — upgraded 15.5.7 →
  15.5.20 and ran `npm audit fix`.
- Pinch-zoom was blocked on mobile (accessibility violation) — fixed.
- Mobile hamburger menu was overlapping the breadcrumb — fixed.
- No favicon existed (404 on every page load) — added.
- Fixed a bunch of smaller inconsistencies: Capital Suite showed
  "COMPLETE" in one place and "COURSEWORK" in another; the terminal's fake
  git log advertised a feature ("NPV/IRR calculator") that isn't what
  Capital Suite actually is; text contrast on small gray text failed WCAG
  AA; keyboard users couldn't tab through the project-page tabs; the AI
  chat's daily quota counter drained on failed requests instead of only
  successful ones; duplicate/conflicting security headers were declared in
  three different files.
- Removed unused dependencies (`gsap`, `@gsap/react` — never imported) and
  dead code (an unused reducer field, a duplicate animation provider).
- Deleted ~14 stray planning/debug files that were sitting in the repo root
  (`.bak` files, old audit logs, research prompts, etc.).

### 3. Hero section — visual upgrade
Built from web research on what makes dark-theme developer portfolio heroes
feel premium (not "AI slop") in 2026:
- A static, CSS-only dot-grid background (zero runtime cost)
- A single-hue accent glow that drifts slowly (GPU-cheap, respects
  `prefers-reduced-motion`)
- A staggered per-word reveal animation on the headline (one consistent
  easing curve, under 0.9s total)
- A pulsing "Open to internships & freelance work" availability badge

---

## Verification performed
- `npm run typecheck` — 0 errors
- `npm run lint` — 0 warnings/errors
- `npm run build` — successful, all 18 routes compile
- Live-tested in a running dev server: light theme, dark theme, mobile
  viewport, keyboard navigation, terminal color rendering, syntax
  highlighting, OG image bytes/dimensions, hero animation

---

## What YOU need to do before publishing

These are things only you can do (accounts, assets, personal decisions) —
nothing code-related is blocking you.

### Must do
1. **Add a resume/CV link.** The single most common thing a recruiter looks
   for after the hero is a downloadable resume. There currently isn't one
   anywhere on the site. Add a PDF to `/public/resume.pdf` and link it from
   the Contact page (and maybe the hero).
2. **Rename your Streamlit app.** The B.L.A.S.T. live demo currently links
   to `https://e92sgmxdkwsrrqvfyujcsn.streamlit.app/` — a random-string
   subdomain that looks like a phishing link to anyone who hovers over it.
   Streamlit lets you rename deployed apps in their dashboard — do that,
   then update the URL in `lib/projects.ts` and `app/projects/blast/page.tsx`.
3. **Consider renaming your Vercel project / getting a custom domain.**
   The live URL is `portfoliofinal-lyart-tau.vercel.app` — the random
   suffix undercuts the "polished, production-grade" impression the rest
   of the site is going for now. Renaming the Vercel project (free) or
   buying a domain (ibrahimsalman.dev, or similar) is a cheap, high-impact
   fix. **If you do this, update the hardcoded domain in 5 files:**
   `lib/metadata.ts`, `components/seo/Schema.tsx`, `app/sitemap.ts`,
   `app/robots.ts`, `app/layout.tsx`.

### Should double check
4. **Verify the Nightshade language-support claim.** The project page now
   says it's "built for Java first, with Python, JavaScript, and
   TypeScript support" — make sure that's accurate to the actual repo
   before it goes live to a technical audience who might check.
5. **Verify the "160+ tests" and "17 bugs fixed" numbers for B.L.A.S.T.**
   are still accurate — these are cited on both the homepage and the
   project detail page now, so they need to match reality.
6. **Set your `GROQ_API_KEY` env var on Vercel** (and `GROQ_MODEL` if you
   want a non-default model) — the `/assistant` chatbot won't work without it.
7. **Read through `/assistant` once yourself** and try a few messages —
   confirm the tone feels like you, since the system prompt was rewritten
   from scratch.

### Nice to have (not blocking)
8. Your GitHub repos have no descriptions or topics set — anyone who
   clicks through from the portfolio to github.com/devhms sees a wall of
   unlabeled repos. Takes ~15 minutes to add a one-liner + topics to your
   ~6 real projects (uet_gpt, nightshade, OCR, DailyAutomationSystem,
   Typed_to_handwritten, Sheet_to_whatsapp_automation) and archive/hide the
   empty ones (CapitalSuite, News_Scrapper) and the unmodified template
   (ai-sdk-starter-groq).
9. Your name appears three different ways across old repos/docs ("Ibrahim
   Salman" / "Muhammad Ibrahim Salman" / "Hafiz Muhammad Ibrahim Salman") —
   worth standardizing to one, everywhere.

---

## Nothing here is committed yet
All 62 changed files are sitting in your working tree, uncommitted. Review
the diff, then ask for a commit when you're ready — this file (and any
other stray `.md` you don't want shipped) should be deleted or `.gitignore`d
first.
