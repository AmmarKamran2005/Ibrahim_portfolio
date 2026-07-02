import type { Metadata } from "next";
import { highlight } from "sugar-high";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ibrahim Salman — software engineering student at UET Taxila building AI tools, automation pipelines, and OCR systems.",
};

const SOURCE = `// about.ts — the same bio, as a module

export const ibrahim = {
  name:        "Ibrahim Salman",
  handle:      "@devhms",
  location:    "Islamabad, PK",   // UTC+5
  university:  "UET Taxila",
  semester:    2,
  stack: ["Python","TypeScript","Next.js","Java","RAG/LLM apps","OCR"],
  philosophy:  "Ship first. Polish after.",
  contact: {
    email:  "ibrahim.pk848@gmail.com",
    status: "open-to-work" as const
  }
} satisfies Developer`;

export default function AboutPage() {
  const highlighted = highlight(SOURCE);
  const HIGHLIGHTED_LINES = [4, 10];

  // Cursor and line highlight logic — no runtime string manipulation
  const highlightStyles = (
    <style>{`
      ${HIGHLIGHTED_LINES.map(
        (l) => `pre code .sh__line:nth-child(${l}) { 
        background: var(--acc-bg); 
        border-left: 2px solid var(--acc); 
      }`
      ).join("\n")}
      /* Position cursor at the end of the last line */
      pre code .sh__line:last-child { display: inline; }
    `}</style>
  );

  return (
    <>
      {highlightStyles}
      <div style={{ marginBottom: "1.75rem" }}>
        <h1
          style={{
            fontSize: "1.5rem",
            fontFamily: "var(--font-geist-mono), monospace",
            fontWeight: 700,
            color: "var(--t1)",
            margin: "0 0 0.375rem",
          }}
        >
          About
        </h1>
      </div>

      {/* Prose bio — readable by everyone, not just developers */}
      <div
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--b1)",
          borderRadius: "12px",
          boxShadow: "var(--shadow-sm)",
          padding: "1.5rem",
          marginBottom: "1.5rem",
        }}
      >
        <p
          style={{
            color: "var(--t1)",
            fontSize: "0.9375rem",
            lineHeight: 1.75,
            margin: "0 0 1rem",
          }}
        >
          I&apos;m Ibrahim Salman, a software engineering student at UET Taxila, based in
          Islamabad, Pakistan. I build AI-powered apps and automation that do real work. My
          flagship is <strong>UET GPT</strong>, a live AI assistant that answers university
          students&apos; questions using data crawled from university sources. I&apos;ve also
          shipped an OCR engine that reads text out of documents, a tool that protects source code
          from AI scraping, and several automation pipelines.
        </p>
        <p style={{ color: "var(--t2)", fontSize: "0.9375rem", lineHeight: 1.75, margin: 0 }}>
          I work mainly in Python, TypeScript, and Java, and I care about the unglamorous parts
          that make software trustworthy: tests, rate limits, error handling, and honest docs.
          I&apos;m open to internships and freelance work —{" "}
          <a href="mailto:ibrahim.pk848@gmail.com" style={{ color: "var(--acc)" }}>
            email me
          </a>
          .
        </p>
      </div>

      <div
        style={{
          background: "var(--bg2)",
          border: "1px solid var(--b1)",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {/* File tab chrome */}
        <div
          style={{
            background: "var(--bg3)",
            borderBottom: "1px solid var(--b1)",
            padding: "0.5rem 1rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
          }}
        >
          <div style={{ display: "flex", gap: "0.375rem" }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
          </div>
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--t3)",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            about.ts
          </span>
        </div>

        <pre style={{ margin: 0, borderRadius: 0, border: "none" }}>
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
          {/* Blinking amber cursor — SIBLING SPAN, outside the dangerouslySetInnerHTML div */}
          <span className="blink-cursor" aria-hidden="true" style={{ marginLeft: "0.125rem" }} />
        </pre>
      </div>

      {/* Metadata footer */}
      <div
        style={{
          marginTop: "1.5rem",
          padding: "1rem",
          background: "var(--bg2)",
          border: "1px solid var(--b1)",
          borderRadius: "12px",
          boxShadow: "var(--shadow-sm)",
          fontSize: "0.8125rem",
          fontFamily: "var(--font-geist-mono), monospace",
          color: "var(--t2)",
          display: "flex",
          flexWrap: "wrap",
          gap: "1.5rem",
        }}
      >
        <span>
          <span style={{ color: "var(--t3)" }}>semester: </span>2 of 8
        </span>
        <span>
          <span style={{ color: "var(--t3)" }}>timezone: </span>UTC+5 (PKT)
        </span>
        <span style={{ color: "var(--green)" }}>● status: open-to-work</span>
      </div>
    </>
  );
}
