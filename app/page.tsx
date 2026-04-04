import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoGrid from "@/components/home/BentoGrid";

export const metadata: Metadata = {
  title: "Ibrahim Salman — Software that ships.",
  description:
    "SWE student at UET Taxila. I build automation engines, offline AI tools, and cross-platform desktop apps. Open to internships.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BentoGrid />

      <div
        style={{
          marginTop: "0.5rem",
          marginBottom: "2rem",
          background: "var(--bg2)",
          border: "1px solid var(--b1)",
          borderRadius: "12px",
          boxShadow: "var(--shadow-sm)",
          padding: "1rem 1.25rem",
        }}
      >
        <blockquote
          style={{
            borderLeft: "3px solid var(--color-cta)",
            paddingLeft: "0.875rem",
            margin: 0,
            fontStyle: "italic",
            color: "var(--t1)",
            lineHeight: 1.7,
          }}
        >
          &quot;Ship first. Polish after. Own the problem, not the code.&quot;
        </blockquote>
        <div
          style={{
            marginTop: "0.5rem",
            color: "var(--t3)",
            fontSize: "0.8125rem",
            fontFamily: "var(--font-geist-mono), monospace",
          }}
        >
          — Ibrahim Salman
        </div>
      </div>
    </>
  );
}
