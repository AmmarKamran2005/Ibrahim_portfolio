"use client";

import { useReducedMotion, m } from "framer-motion";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

function BentoCard({
  children,
  href,
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  ariaLabel?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  const CardContent = (
    <div
      role="article"
      aria-label={ariaLabel}
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        padding: "1.5rem",
        borderRadius: "12px",
        background: "var(--bg2)",
        border: "1px solid var(--b1)",
        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
        transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <m.div
        className={className}
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={shouldReduceMotion ? {} : { y: -5, scale: 1.01 }}
        transition={{ duration: 0.4 }}
      >
        <Link 
          href={href} 
          className="no-underline text-inherit block h-full group"
          aria-label={ariaLabel}
        >
          {CardContent}
        </Link>
      </m.div>
    );
  }

  return (
    <m.div
      className={className}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      {CardContent}
    </m.div>
  );
}

export default function BentoGrid() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
        gap: "1.5rem",
        marginTop: "3rem",
        marginBottom: "5rem",
      }}
      className="md:grid-cols-12"
    >
      {/* Projects */}
      {projects.map((p, i) => (
        <BentoCard
          key={p.id}
          href={p.href}
          ariaLabel={`Project: ${p.title}`}
          className={cn(i < 2 ? "md:col-span-6" : "md:col-span-4")}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
            <h3
              style={{
                fontSize: "1.125rem",
                fontWeight: 600,
                color: "var(--t1)",
                margin: 0,
              }}
            >
              {p.title}
            </h3>
            <Badge status={p.status} />
          </div>
          <p
            style={{
              fontSize: "0.875rem",
              color: "var(--t2)",
              lineHeight: 1.6,
              margin: 0,
              flex: 1,
            }}
          >
            {p.tagline}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {p.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                style={{
                  fontSize: "0.75rem",
                  color: "var(--t3)",
                  background: "var(--bg3)",
                  border: "1px solid var(--b1)",
                  borderRadius: "4px",
                  padding: "0.25rem 0.625rem",
                  fontFamily: "var(--font-geist-mono), monospace",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </BentoCard>
      ))}

      {/* About card */}
      <BentoCard href="/about" className="md:col-span-4" ariaLabel="Navigate to About Me">
        <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--t3)" }}>
          about.ts
        </div>
        <div style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.875rem", color: "var(--t2)", lineHeight: 1.7 }}>
          <span style={{ color: "var(--t3)" }}>export const </span>
          <span style={{ color: "var(--t1)" }}>ibrahim</span>
          <span style={{ color: "var(--t3)" }}> = {"{"}</span>
          <br />
          <span style={{ color: "var(--t3)", paddingLeft: "1rem" }}>status: </span>
          <span style={{ color: "#16a34a" }}>&quot;open-to-work&quot;</span>
          <br />
          <span style={{ color: "var(--t3)" }}>{"}"}</span>
        </div>
      </BentoCard>

      {/* Terminal card */}
      <BentoCard href="/terminal" className="md:col-span-4" ariaLabel="Navigate to Interactive Terminal">
        <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--t3)" }}>
          Terminal
        </div>
        <div style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.875rem", color: "var(--t2)", lineHeight: 1.7 }}>
          <span style={{ color: "var(--acc)" }}>$ </span>
          <span style={{ color: "var(--t1)" }}>whoami</span>
          <br />
          <span>Ibrahim Salman — software student</span>
        </div>
      </BentoCard>

      {/* Philosophy card */}
      <BentoCard className="md:col-span-4" ariaLabel="My Philosophy">
        <div style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--t3)" }}>
          Philosophy
        </div>
        <blockquote style={{ fontFamily: "var(--font-geist-mono), monospace", fontSize: "0.875rem", color: "var(--t1)", lineHeight: 1.6, margin: 0, borderLeft: "2px solid var(--acc)", paddingLeft: "0.75rem" }}>
          &quot;Discipline equals freedom.&quot;
        </blockquote>
      </BentoCard>
    </div>
  );
}
