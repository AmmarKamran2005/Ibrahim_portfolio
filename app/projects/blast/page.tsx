import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Callout from "@/components/ui/Callout";
import CodeBlock from "@/components/ui/CodeBlock";
import ProjectTabs from "@/components/ui/ProjectTabs";
import { blastCode } from "@/lib/projects";

export const metadata: Metadata = {
  title: "B.L.A.S.T.",
  description:
    "B.L.A.S.T. OCR Engine — deterministic OCR for PDF, PPTX, and images with CLI + Streamlit interfaces.",
};

const overview = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
    <div>
      <div className="section-label">Problem</div>
      <p
        style={{ fontWeight: 700, color: "var(--t1)", margin: "0 0 0.5rem", fontSize: "0.9375rem" }}
      >
        Getting text out of scanned PDFs, slide decks, and photos is tedious and unreliable —
        existing tools break on messy real-world documents.
      </p>
      <p style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>
        B.L.A.S.T. reads text out of documents automatically (a technique called OCR) and turns it
        into clean Markdown or Word files. One pipeline handles multi-page documents, retries
        automatically when a page fails, and produces deterministic output for the same input. Try
        it yourself in the live demo.
      </p>
    </div>

    <div>
      <div className="section-label">Architecture</div>
      <Callout label="Key Decision">
        Split the system into three clear layers — routing, validation, and extraction — so each
        part stays independently testable and failures are isolated.
      </Callout>
      <div className="flow-diagram" style={{ marginTop: "0.875rem" }}>
        {`Input document (PDF/PPTX/Image)
  └─→ Navigator (blast_ocr/main.py)
      └─→ Preprocess + route by source type
          └─→ Robust OCR extractor
              └─→ Self-healing retries/backoff
                  └─→ Markdown + DOCX output
                      └─→ Job metrics in SQLite`}
      </div>
    </div>

    <div>
      <div className="section-label">Impact / Learnings</div>
      <p
        style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: "0 0 0.5rem" }}
      >
        The project demonstrates that OCR reliability comes from architecture discipline: strict
        module boundaries, retry policies, and explicit cleanup matter more than adding more
        heuristics.
      </p>
      <p style={{ color: "var(--t3)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
        160+ automated tests cover the extraction, retry, and cleanup paths — and the live
        Streamlit deployment runs the same pipeline as the CLI.
      </p>
    </div>
  </div>
);

const architecture = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
    <div>
      <div className="section-label">Layered Design</div>
      <div className="flow-diagram">
        {`Layer 1 (Architect): architecture/ + SOP docs
Layer 2 (Navigator): blast_ocr/main.py routing and control flow
Layer 3 (Tool): blast_ocr/core/* modules for extraction/healing/parallelism

Thread-safety: global OCR lock around thread-unsafe calls
Session isolation: scoped sessions per worker thread`}
      </div>
    </div>

    <div>
      <div className="section-label">Runtime Output</div>
      <div className="flow-diagram">
        {`CLI:        python run.py <file-or-dir> --out <dir>
GUI:        streamlit run blast_ocr/ui/web_app.py
Artifacts:  formatted markdown + docx
Storage:    SQLite job history + timing metadata
Controls:   env-based knobs for workers/confidence/backoff`}
      </div>
    </div>
  </div>
);

const code = <CodeBlock code={blastCode} filename="blast_ocr/main.py" highlightLines={[4, 12]} />;

export default function BlastPage() {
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
            B.L.A.S.T.
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "var(--t3)" }}>
            Automatic document text-reader (OCR) — PDFs, slides, and images in, clean text out.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <a
            href="https://e92sgmxdkwsrrqvfyujcsn.streamlit.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="badge badge-live"
            style={{ textDecoration: "none" }}
          >
            Live demo ↗
          </a>
          <a
            href="https://github.com/devhms/OCR"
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
