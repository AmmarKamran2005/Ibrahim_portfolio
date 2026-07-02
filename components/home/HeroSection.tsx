"use client";

import { m, useReducedMotion } from "framer-motion";
import JellyButton from "@/components/ui/JellyButton";
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

const HEADLINE = "I build AI tools and automation that do real work.";

// Words start at opacity 0.01 (not 0) so the headline stays a valid LCP candidate.
const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const wordVariants = {
  hidden: { opacity: 0.01, y: 14, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.55, ease: EASE },
  },
};

const riseVariants = (delay: number) => ({
  hidden: { opacity: 0.01, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.5, ease: EASE },
  },
});

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const initial = shouldReduceMotion ? false : "hidden";

  return (
    <section
      aria-label="Introduction"
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        minHeight: "min(560px, 68vh)",
        padding: "2.5rem 0 1.5rem",
      }}
    >
      {/* Decorative layers — static grid + drifting single-hue glow */}
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Availability badge */}
        <m.div initial={initial} animate="show" variants={riseVariants(0)}>
          <span className="hero-badge" style={{ marginBottom: "1.5rem" }}>
            <span className="hero-badge-dot" aria-hidden="true" />
            Open to internships &amp; freelance work
          </span>
        </m.div>

        {/* Headline — staggered per-word blur+rise reveal */}
        <m.h1
          aria-label={HEADLINE}
          initial={initial}
          animate="show"
          variants={containerVariants}
          style={{
            fontSize: "clamp(2.125rem, 5.5vw, 3.75rem)",
            fontFamily: "var(--font-geist-sans), sans-serif",
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: "var(--t1)",
            maxWidth: "16ch",
            margin: "1.25rem 0 1.5rem",
          }}
        >
          {HEADLINE.split(" ").map((word, i) => (
            <m.span
              key={`${word}-${i}`}
              aria-hidden="true"
              variants={wordVariants}
              style={{ display: "inline-block" }}
            >
              {word === "AI" || word === "automation" ? (
                <span style={{ color: "var(--acc)" }}>{word}</span>
              ) : (
                word
              )}
              {" "}
            </m.span>
          ))}
        </m.h1>

        {/* Subline — plain-English proof, one block */}
        <m.p
          initial={initial}
          animate="show"
          variants={riseVariants(0.55)}
          style={{
            color: "var(--t2)",
            fontSize: "1rem",
            lineHeight: 1.7,
            maxWidth: "560px",
            margin: "0 0 2.25rem",
            fontFamily: "var(--font-geist-sans), sans-serif",
          }}
        >
          Software engineering student at UET Taxila. Three things you can try right now: an{" "}
          <strong style={{ color: "var(--t1)", fontWeight: 600 }}>
            AI assistant for university students
          </strong>
          , an{" "}
          <strong style={{ color: "var(--t1)", fontWeight: 600 }}>
            OCR engine that pulls text out of scanned documents
          </strong>
          , and a tool that{" "}
          <strong style={{ color: "var(--t1)", fontWeight: 600 }}>
            protects code from AI scraping
          </strong>
          .
        </m.p>

        {/* CTAs — projects first, live demo second */}
        <m.div
          initial={initial}
          animate="show"
          variants={riseVariants(0.7)}
          style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
        >
          <JellyButton href="/projects">
            View Projects <ArrowRight size={14} />
          </JellyButton>
          <JellyButton href="https://uet-gpt.vercel.app" external variant="ghost">
            UET GPT — live demo <ExternalLink size={14} />
          </JellyButton>
          <JellyButton href="https://github.com/devhms" external variant="ghost">
            <Github size={14} /> GitHub
          </JellyButton>
        </m.div>
      </div>
    </section>
  );
}
