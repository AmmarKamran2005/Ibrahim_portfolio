import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Callout from "@/components/ui/Callout";
import CodeBlock from "@/components/ui/CodeBlock";
import ProjectTabs from "@/components/ui/ProjectTabs";
import { nightshadeCode } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Nightshade — protects source code from AI scraping",
  description:
    "A Java 21 tool that rewrites code so it stays perfectly functional for humans and compilers, but becomes useless as AI training data.",
};

const overview = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
    <div>
      <div className="section-label">Problem</div>
      <p
        style={{ fontWeight: 700, color: "var(--t1)", margin: "0 0 0.5rem", fontSize: "0.9375rem" }}
      >
        AI companies scrape public code to train their models — usually without asking the people
        who wrote it.
      </p>
      <p style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>
        Nightshade gives developers a way to fight back. It subtly rewrites your source code so it
        still compiles and behaves exactly the same for humans and machines — but becomes
        &quot;poisoned&quot;, low-quality training material for any AI that scrapes it. Your code
        keeps working; the scraper gets noise.
      </p>
    </div>

    <div>
      <div className="section-label">What I built</div>
      <Callout label="Key Decision">
        Every transformation must be provably semantics-preserving — the pipeline verifies after
        each pass that the code still compiles and behaves identically.
      </Callout>
      <p
        style={{
          color: "var(--t2)",
          fontSize: "0.875rem",
          lineHeight: 1.7,
          margin: "0.875rem 0 0",
        }}
      >
        Eight obfuscation strategies — including misleading identifier renames, plausible dead-code
        injection, comment poisoning, string encoding, control-flow flattening, and a steganographic
        watermark that can prove ownership — applied through a weighted entropy pipeline over an
        AST/lexer.
        Built for Java first, with Python, JavaScript, and TypeScript support, it ships as a CLI, a
        GitHub Action, and a pre-commit hook. Named in homage to the Nightshade image-poisoning
        research project — this applies the same idea to source code. Co-created with
        Saif-ur-Rehman.
      </p>
    </div>

    <div>
      <div className="section-label">Impact / Learnings</div>
      <p
        style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: "0 0 0.5rem" }}
      >
        Released at v3.5.0 with a JUnit 5 test suite and a hardened release pipeline: SLSA
        provenance, Sigstore signing, an SBOM, and CodeQL scanning.
      </p>
      <p style={{ color: "var(--t3)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
        This project taught me compiler-level engineering: lexing, AST manipulation, and what
        &quot;the code must behave identically&quot; actually demands from a verification step.
      </p>
    </div>
  </div>
);

const architecture = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
    <div>
      <div className="section-label">Pipeline Design</div>
      <div className="flow-diagram">
        {`Source file (Java / Python / JS / TS)
  └─→ Lexer + AST parse
      └─→ Entropy ranker — weight strategies against a budget
          └─→ Apply strategies in ranked order:
              identifier scrambling → dead code → comment poisoning
              → string encoding → control-flow flattening → watermark
              └─→ Verify semantics preserved (compile + behavior check)
                  └─→ Render poisoned-but-working source`}
      </div>
    </div>

    <div>
      <div className="section-label">Distribution & Hardening</div>
      <div className="flow-diagram">
        {`Ships as:   CLI (Java 21 / Maven) · GitHub Action · pre-commit hook
Tests:      JUnit 5 + JaCoCo coverage
Supply chain: SLSA L3 provenance · Sigstore Cosign signing
            CycloneDX SBOM · CodeQL · OpenSSF Scorecard
Release:    v3.5.0`}
      </div>
    </div>
  </div>
);

const code = (
  <CodeBlock code={nightshadeCode} filename="PoisonPipeline.java" highlightLines={[15, 20]} />
);

export default function NightshadePage() {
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
            Nightshade
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "var(--t3)" }}>
            Protects source code from being scraped for AI training.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <a
            href="https://github.com/devhms/nightshade"
            target="_blank"
            rel="noopener noreferrer"
            className="badge badge-complete"
            style={{ textDecoration: "none" }}
          >
            GitHub ↗
          </a>
          <Badge status="RELEASED" />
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
