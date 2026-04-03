# Web Search Skills Evaluation (Agent Stack)

Date: 2026-04-03

## Objective

Identify the strongest web-search and web-extraction skill stack for AI-agent workflows,
then decide what to keep, replace, or de-prioritize.

## Sources Reviewed

- Firecrawl docs and MCP server docs
- Tavily docs / SDK references
- SerpApi docs / SDK references
- Browser-use docs
- Current local skill catalog in this workspace and globally available skills

## Practical Ranking

1. Firecrawl (search + scrape + crawl + interact)

- Best default for agentic research where extraction quality matters more than snippet-only search.
- Covers both discovery and content extraction in one flow.

2. Tavily (search API for agent pipelines)

- Strong for retrieval-oriented search in LLM systems.
- Useful as a complementary provider when available.

3. SerpApi (broad SERP coverage)

- Excellent raw SERP access and ecosystem support.
- Better as a fallback/search breadth layer than primary extraction layer.

4. Browser-use / Playwright

- Best for interactive navigation and JS-heavy flows, not as first-line web search.

## Skill Decisions

Keep:

- `firecrawl`
- `firecrawl-search`
- `firecrawl-scrape`
- `firecrawl-crawl`
- `firecrawl-instruct`
- `firecrawl-agent`
- `Browser Use`

De-prioritize in default workflow:

- Generic snippet-only search when extraction is required.

No removals were executed automatically because skills are managed globally/in separate locations.

## Recommended Operational Order

1. Search with `firecrawl-search`
2. Extract page content with `firecrawl-scrape`
3. Crawl sections with `firecrawl-crawl` for multi-page docs
4. Use `firecrawl-instruct` or `Browser Use` for interactive pages/logins
5. Use `firecrawl-agent` for schema-bound structured extraction

## Constraints Observed in Current Environment

- Google search tool returned 403 (account verification required).
- Firecrawl CLI is installed but not authenticated in this environment.
- GitHub CLI (`gh`) is unauthenticated; GitHub MCP tools were used instead.

## Outcome

The portfolio workflow should treat Firecrawl as the primary web-research substrate,
with browser automation as the interaction fallback and secondary search providers only when needed.

## Session Notes (This run)

- Loaded and used the `firecrawl-search` skill as requested.
- Attempted to execute Firecrawl CLI search commands directly, but CLI auth prompt blocked non-interactive execution.
- Retrieved supporting public docs via `webfetch` and GitHub sources to keep progress moving.
