"use client";

import { m, useReducedMotion } from "framer-motion";
import JellyButton from "@/components/ui/JellyButton";
import { ArrowRight, Github, MessageSquare } from "lucide-react";

const HEADLINE_WORDS = ["Software", "that", "ships."];
const SUBTITLE = "that scales, stays live, and gets iterated.";

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <m.div style={{ position: "relative" }}>
      {/* Headline */}
      <h1
        style={{
          fontSize: "clamp(2rem, 5vw, 3.5rem)",
          fontFamily: "var(--font-geist-mono), monospace",
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: "1rem",
          letterSpacing: "-0.02em",
          color: "var(--t1)",
        }}
      >
        {HEADLINE_WORDS.map((word, i) => (
          <m.span
            key={word}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={shouldReduceMotion ? {} : { y: -5, rotate: -1.5 }}
            style={{
              display: "inline-block",
              marginRight: "0.35em",
              cursor: "default",
            }}
          >
            {word}
          </m.span>
        ))}
      </h1>

      {/* Sub-headline */}
      <div
        style={{
          minHeight: "2rem",
          overflow: "visible",
          marginBottom: "2rem",
          position: "relative",
        }}
      >
        <m.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: 16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          style={{
            fontSize: "1rem",
            color: "var(--t2)",
            fontFamily: "var(--font-geist-mono), monospace",
          }}
        >
          {SUBTITLE}
        </m.div>
      </div>

      {/* Bio */}
      <m.p
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.5 }}
        style={{
          color: "var(--t2)",
          fontSize: "0.9375rem",
          lineHeight: 1.7,
          maxWidth: "520px",
          marginBottom: "2rem",
          fontFamily: "var(--font-geist-sans), sans-serif",
        }}
      >
        SE student at UET Taxila. I build automation engines, offline AI tools, and cross-platform
        desktop apps — from OCR pipelines to local speech-to-text systems. Open to internships and
        freelance work.
      </m.p>

      {/* CTAs */}
      <m.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
      >
        <JellyButton href="/assistant">
          Try Ibrahim GPT <MessageSquare size={14} />
        </JellyButton>
        <JellyButton href="/projects">
          View Projects <ArrowRight size={14} />
        </JellyButton>
        <JellyButton href="https://github.com/devhms" external>
          <Github size={14} /> GitHub
        </JellyButton>
      </m.div>
    </m.div>
  );
}
