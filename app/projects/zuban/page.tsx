import type { Metadata } from "next";
import Badge from "@/components/ui/Badge";
import Callout from "@/components/ui/Callout";
import CodeBlock from "@/components/ui/CodeBlock";
import ProjectTabs from "@/components/ui/ProjectTabs";
import { zubanCode } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Zuban",
  description:
    "Zuban repository currently tracks an offline speech-to-text desktop app (Handy-based) built with Tauri + Rust + React.",
};

const overview = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
    <div>
      <div className="section-label">Problem</div>
      <p
        style={{ fontWeight: 700, color: "var(--t1)", margin: "0 0 0.5rem", fontSize: "0.9375rem" }}
      >
        The current Zuban repository is not a chat tutor stack; it is an offline speech-to-text app
        codebase focused on private transcription across desktop platforms.
      </p>
      <p style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: 0 }}>
        It follows the Handy architecture: local recording, VAD-based silence filtering, and model
        inference without sending audio to cloud APIs. This keeps privacy guarantees strong and
        costs predictable.
      </p>
    </div>

    <div>
      <div className="section-label">Architecture</div>
      <Callout label="Key Decision">
        Kept the transcription path local-first: Tauri desktop shell, Rust backend for system/audio
        integration, and selectable model engines (Whisper and Parakeet).
      </Callout>
      <div className="flow-diagram" style={{ marginTop: "0.875rem" }}>
        {`Global shortcut
  └─→ Start/stop local recording
      └─→ VAD trims non-speech segments
          └─→ Whisper or Parakeet inference
              └─→ Transcribed text
                  └─→ Paste/insert into active text field`}
      </div>
    </div>

    <div>
      <div className="section-label">Impact / Learnings</div>
      <p
        style={{ color: "var(--t2)", fontSize: "0.875rem", lineHeight: 1.7, margin: "0 0 0.5rem" }}
      >
        The recent commit stream is strongly focused on transcription benchmarking and CPU
        efficiency, including faster-whisper evaluation paths and compute-type tuning.
      </p>
      <p style={{ color: "var(--t3)", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>
        This page intentionally reflects repository reality to avoid resume drift. If a separate
        tutor product exists, it should be linked as a distinct repo with its own architecture and
        metrics.
      </p>
    </div>
  </div>
);

const architecture = (
  <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
    <div>
      <div className="section-label">Stack</div>
      <div className="flow-diagram">
        {`Frontend:   React + TypeScript + Tailwind (desktop settings UI)
Shell:      Tauri app (cross-platform desktop)
Backend:    Rust for audio/system integration
Models:     Whisper family + Parakeet V3 option
Input:      Global shortcuts + push-to-talk mode`}
      </div>
    </div>
    <div>
      <div className="section-label">Current Workstream</div>
      <div className="flow-diagram">
        {`Recent commits in this repo center on:
- WER evaluation script fixes and synthetic test modes
- UTF-8 handling for Urdu outputs
- CPU-optimized benchmark paths (faster-whisper, int8 options)

Direction: improve offline STT quality and deployability.`}
      </div>
    </div>
  </div>
);

const code = <CodeBlock code={zubanCode} filename="src-tauri/transcribe.ts" />;

export default function ZubanPage() {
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
            Zuban
          </h1>
          <div style={{ fontSize: "0.8125rem", color: "var(--t3)" }}>
            Offline Speech-to-Text (Handy-based repo)
          </div>
        </div>
        <Badge status="IN PROGRESS" />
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
