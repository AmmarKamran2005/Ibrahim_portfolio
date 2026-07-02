import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Callout from "@/components/ui/Callout";
import CodeBlock from "@/components/ui/CodeBlock";
import ProjectTabs from "@/components/ui/ProjectTabs";
import { uetGptCode } from "@/lib/projects";

export const metadata: Metadata = {
  title: "UET GPT — AI assistant for university students",
  description:
    "A live, ChatGPT-style assistant that answers UET students' questions using real university data. Next.js, Convex, RAG, multi-LLM routing.",
};

const overview = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
    <div>
      <div className="section-label">Problem</div>
      <p
        style={{ fontWeight: 700, color: "var(--t1)", margin: "0 0 0.5rem", fontSize: "0.9375rem" }}
      >
        University information lives scattered across dozens of pages, PDFs, and notice boards —
        students waste hours hunting for answers about admissions, fees, and courses.
      </p>
      <p style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>
        UET GPT is a ChatGPT-style assistant built specifically for University of Engineering and
        Technology students. Ask it a question and it answers using up-to-date university
        information collected by its own crawler, instead of making things up. Live at
        uet-gpt.vercel.app.
      </p>
    </div>

    <div>
      <div className="section-label">What I built</div>
      <Callout label="Key Decision">
        Grounded every answer in retrieved university content (RAG) rather than trusting the
        model&apos;s memory — the assistant cites what it knows and says so when it doesn&apos;t.
      </Callout>
      <p
        style={{
          color: "var(--t2)",
          fontSize: "0.875rem",
          lineHeight: 1.7,
          margin: "0.875rem 0 0",
        }}
      >
        The full production stack: a Next.js frontend, a Convex backend using its Agent, RAG, and
        Workflow components, sign-in with Clerk, rate limiting with Upstash Redis, and error
        monitoring with Sentry. A separate Python crawler (Crawl4AI) collects university content
        and feeds it into the knowledge base. Answers are routed across three LLM providers — Groq,
        Google Gemini, and Cerebras — so the app stays fast and available even when one provider
        is down or rate-limited.
      </p>
    </div>

    <div>
      <div className="section-label">Impact / Learnings</div>
      <p
        style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: "0 0 0.5rem" }}
      >
        My most complete system to date: auth, rate limiting, observability, automated testing
        (Playwright + Vitest), and a data-ingestion pipeline.
      </p>
      <p style={{ color: "var(--t3)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
        The hardest lesson: retrieval quality beats model quality. Most wrong answers trace back to
        bad chunking or stale crawls, not the LLM — so the crawler and index deserve as much
        engineering as the chat loop.
      </p>
    </div>
  </div>
);

const architecture = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
    <div>
      <div className="section-label">System Design</div>
      <div className="flow-diagram">
        {`University websites
  └─→ Crawl4AI pipeline (Python) — crawl, clean, chunk
      └─→ Convex vector store (RAG component)

Student question
  └─→ Next.js app (Clerk auth + Upstash rate limit)
      └─→ Convex Agent — retrieve top chunks
          └─→ Multi-provider routing: Groq / Gemini / Cerebras
              └─→ Streamed, grounded answer
                  └─→ Sentry monitoring + Convex Workflow for background jobs`}
      </div>
    </div>

    <div>
      <div className="section-label">Production Hardening</div>
      <div className="flow-diagram">
        {`Auth:          Clerk (sign-in, per-user history)
Rate limiting: Upstash Redis — per-user + global caps
Fallbacks:     3 LLM providers, ordered by speed/availability
Monitoring:    Sentry error tracking
Testing:       Playwright end-to-end + Vitest unit tests
Docs:          ARCHITECTURE.md, THREAT_MODEL.md, PRODUCT.md`}
      </div>
    </div>
  </div>
);

const code = <CodeBlock code={uetGptCode} filename="convex/agent.ts" highlightLines={[16, 24]} />;

export default function UetGptPage() {
  return (
    <>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "1rem",
          marginBottom: "1.75rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "1.5rem",
              fontFamily: "var(--font-geist-mono), monospace",
              fontWeight: 700,
              color: "var(--t1)",
              margin: "0 0 0.25rem",
            }}
          >
            UET GPT
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "var(--t3)" }}>
            AI assistant for university students — live and in use.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <a
            href="https://uet-gpt.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="badge badge-live"
            style={{ textDecoration: "none" }}
          >
            Live demo ↗
          </a>
          <a
            href="https://github.com/devhms/uet_gpt"
            target="_blank"
            rel="noopener noreferrer"
            className="badge badge-complete"
            style={{ textDecoration: "none" }}
          >
            GitHub ↗
          </a>
          <Badge status="LIVE" />
        </div>
      </div>

      <ProjectTabs
        tabs={[
          { id: "overview", label: "Overview", content: overview },
          { id: "architecture", label: "Architecture", content: architecture },
          { id: "code", label: "Code", content: code },
        ]}
      />
    </>
  );
}
