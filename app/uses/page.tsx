"use client";

import { useEffect, useState } from "react";

const sections = [
  {
    label: "Languages",
    items: [
      { name: "Python 3.12", note: "Primary language — scripting, data, APIs" },
      { name: "TypeScript", note: "Strict mode, no escape hatches" },
      { name: "Java 21", note: "OOP coursework + patterns" },
      { name: "SQL", note: "Postgres + SQLite for local data" },
    ],
  },
  {
    label: "Frontend",
    items: [
      { name: "Next.js 15", note: "App Router, RSC, Turbopack" },
      { name: "Tailwind CSS", note: "Utility-first + CSS custom properties" },
      { name: "Framer Motion", note: "LazyMotion + MotionConfig reducedMotion" },
    ],
  },
  {
    label: "AI / LLM",
    items: [
      { name: "Vercel AI SDK", note: "Streaming LLM apps — chat, tool calls, providers" },
      { name: "Groq / Gemini", note: "Fast + capable model routing (UET GPT)" },
      { name: "RAG on Convex", note: "Grounded answers over crawled content" },
      { name: "EasyOCR", note: "Text extraction engine behind B.L.A.S.T." },
    ],
  },
  {
    label: "Data",
    items: [
      { name: "pandas", note: "Transform + normalize scraped data" },
      { name: "BeautifulSoup4", note: "HTML parsing for news/data extraction" },
      { name: "SQLite", note: "Local job/history persistence for OCR workflows" },
    ],
  },
  {
    label: "Tooling",
    items: [
      { name: "VS Code", note: "Primary editor" },
      { name: "Git + GitHub", note: "@devhms" },
      { name: "Vercel", note: "Deploy target for Next.js projects" },
      { name: "ESLint + Prettier", note: "Zero config disagreements" },
    ],
  },
];

export default function UsesPage() {
  const [isMobile, setIsMobile] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");

    const onChange = () => {
      setIsMobile(media.matches);
    };

    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      <div style={{ marginBottom: "2.5rem" }}>
        <h1
          style={{
            fontSize: "1.5rem",
            fontFamily: "var(--font-geist-mono), monospace",
            fontWeight: 700,
            color: "var(--t1)",
            margin: "0 0 0.5rem",
          }}
        >
          Uses
        </h1>
        <p style={{ color: "var(--t2)", fontSize: "0.9rem", lineHeight: 1.6, margin: 0 }}>
          The tools I reach for daily.
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {sections.map((section) => {
          const showAll = expanded[section.label] ?? false;
          const visibleItems = isMobile && !showAll ? section.items.slice(0, 3) : section.items;
          const hasMoreThanThree = section.items.length > 3;

          return (
            <div key={section.label}>
              <div className="section-label">{section.label}</div>
              <div
                style={{
                  background: "var(--bg2)",
                  border: "1px solid var(--b1)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                {visibleItems.map((item, i) => (
                  <div
                    key={item.name}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      gap: "1rem",
                      padding: "0.75rem 1rem",
                      borderBottom: i < visibleItems.length - 1 ? "1px solid var(--b1)" : "none",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.875rem",
                        color: "var(--t1)",
                        flexShrink: 0,
                      }}
                    >
                      {item.name}
                    </span>
                    <span
                      style={{
                        fontSize: "0.8125rem",
                        color: "var(--t3)",
                        textAlign: "right",
                      }}
                    >
                      {item.note}
                    </span>
                  </div>
                ))}

                {isMobile && hasMoreThanThree && (
                  <div
                    style={{
                      borderTop: "1px solid var(--b1)",
                      padding: "0.625rem 1rem",
                      background: "var(--bg3)",
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={showAll}
                      onClick={() =>
                        setExpanded((prev) => ({
                          ...prev,
                          [section.label]: !showAll,
                        }))
                      }
                      style={{
                        border: "none",
                        background: "transparent",
                        color: "var(--acc)",
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: "0.8125rem",
                        cursor: "pointer",
                        padding: 0,
                      }}
                    >
                      {showAll ? "Show less" : `Show all ${section.items.length} tools`}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
