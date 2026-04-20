"use client";

import { useReducedMotion, m } from "framer-motion";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const ASSISTANT_TAGLINES = [
  "Ask about projects, stack, and how I build.",
  "Rate-limited and production-hardened for free-tier reality.",
];

const proofLineById: Record<string, string> = {
  blast:
    "17 forensic bugs found and fixed post-audit. Three input formats. Exponential backoff retry logic.",
  zuban:
    "Full audio pipeline: cpal -> rubato -> VAD -> Whisper/Parakeet/Moonshine. CI/CD across macOS, Windows, Linux.",
  dawn: "Structured JSON output for NLP training. Feeds the PakE dialect corpus pipeline.",
};

function BentoCard({
  children,
  href,
  className = "",
  ariaLabel,
  anchor = false,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string;
  ariaLabel?: string;
  anchor?: boolean;
}) {
  const shouldReduceMotion = useReducedMotion();

  const content = (
    <div
      role="article"
      aria-label={ariaLabel}
      className={cn(
        "bento-glass h-full p-6 flex flex-col gap-4 relative group/card",
        anchor && "bento-anchor"
      )}
    >
      {children}
    </div>
  );

  return (
    <m.div
      className={className}
      initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
    >
      {href ? (
        <Link href={href} className="block h-full no-underline text-inherit outline-none">
          {content}
        </Link>
      ) : (
        content
      )}
    </m.div>
  );
}

export default function BentoGrid() {
  const pBlast = projects.find((p) => p.id === "blast");
  const pDawn = projects.find((p) => p.id === "dawn");
  const pZuban = projects.find((p) => p.id === "zuban");
  const pCapital = projects.find((p) => p.id === "capital");

  if (!pBlast || !pDawn || !pZuban || !pCapital) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12 mb-20 transition-all duration-500">
      {/* 
          LAYOUT ARCHITECTURE (DESKTOP):
          Row 1: [ Project 0 (8x2) ] [ About (4x1)  ]
          Row 2: [ (Proj 0 cont.)   ] [ Status (4x1) ]
          Row 3: [ Project 1 (4x1) ] [ Project 2 (4x1) ] [ Terminal (4x1) ]
          Row 4: [ Project 3 (8x1) ] [ Philosophy (4x1) ]
      */}

      {/* Row 1 & 2: Anchor Spotlight */}
      <BentoCard
        href={pBlast.href}
        anchor
        className="col-span-full md:col-span-8 md:row-span-2"
        ariaLabel={`Featured Project: ${pBlast.title}`}
      >
        <div className="flex justify-between items-start mb-4">
          <Badge status={pBlast.status} />
          <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest">
            Featured
          </span>
        </div>
        <h3 className="text-4xl font-bold tracking-tight mb-4 group-hover/card:text-acc transition-colors">
          {pBlast.title}
        </h3>
        <p className="text-lg text-t2 leading-relaxed mb-8 max-w-lg">{pBlast.tagline}</p>
        <p className="text-xs text-t3 mt-[-1.25rem] mb-6">{proofLineById[pBlast.id] ?? ""}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-b1/30">
          {pBlast.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-bg3/50 border border-b1 rounded-lg text-xs font-mono text-t3"
            >
              {tech}
            </span>
          ))}
        </div>
      </BentoCard>

      {/* About Card: Restoring Code Snippet Feel */}
      <BentoCard href="/about" className="col-span-full md:col-span-4" ariaLabel="About Ibrahim">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-3 block">
          identity.ts
        </span>
        <div className="font-mono text-[13px] leading-relaxed text-t2 overflow-hidden">
          <span className="text-t3">export const </span>
          <span className="text-t1">ibrahim</span>
          <span className="text-t3"> = {"{"}</span>
          <br />
          <span className="text-t3 pl-4">status: </span>
          <span className="text-green">&quot;active&quot;</span>,
          <br />
          <span className="text-t3 pl-4">role: </span>
          <span className="text-acc">&quot;developer&quot;</span>
          <br />
          <span className="text-t3">{"}"}</span>
        </div>
      </BentoCard>

      {/* Status Card */}
      <BentoCard className="col-span-full md:col-span-4" ariaLabel="Current Status">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-3 block">
          Live Update
        </span>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
          <span className="text-sm font-medium text-t1">Open to Internships</span>
        </div>
        <p className="text-xs text-t3 mt-3 leading-relaxed">
          Specializing in Python scrapers, Next.js, and Local LLM systems.
        </p>
      </BentoCard>

      {/* Row 3: Modular Trio */}
      <BentoCard
        href={pDawn.href}
        className="col-span-full md:col-span-4"
        ariaLabel={`Project: ${pDawn.title}`}
      >
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold">{pDawn.title}</h4>
          <Badge status={pDawn.status} />
        </div>
        <p className="text-sm text-t2 line-clamp-2 mt-2">{pDawn.tagline}</p>
        <p className="text-xs text-t3 mt-1">{proofLineById[pDawn.id] ?? ""}</p>
      </BentoCard>

      <BentoCard
        href={pZuban.href}
        className="col-span-full md:col-span-4"
        ariaLabel={`Project: ${pZuban.title}`}
      >
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold">{pZuban.title}</h4>
          <Badge status={pZuban.status} />
        </div>
        <p className="text-sm text-t2 line-clamp-2 mt-2">{pZuban.tagline}</p>
        <p className="text-xs text-t3 mt-1">{proofLineById[pZuban.id] ?? ""}</p>
      </BentoCard>

      <BentoCard
        href="/terminal"
        className="col-span-full md:col-span-4"
        ariaLabel="Interactive Terminal"
      >
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-2 block">
          Console
        </span>
        <div className="font-mono text-xs text-acc group-hover/card:translate-x-1 transition-transform">
          $ uptime --pretty
        </div>
        <p className="text-xs text-t2 mt-1">up 4 days, 12 hours, 14 mins</p>
      </BentoCard>

      <BentoCard
        href="/assistant"
        className="col-span-full md:col-span-4"
        ariaLabel="Ibrahim GPT Assistant"
      >
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-2 block">
          Assistant
        </span>
        <div className="font-mono text-xs text-acc group-hover/card:translate-x-1 transition-transform">
          $ open assistant
        </div>
        <p className="text-xs text-t2 mt-1">{ASSISTANT_TAGLINES[0]}</p>
        <p className="text-[11px] text-t3 mt-1">{ASSISTANT_TAGLINES[1]}</p>
      </BentoCard>

      {/* Row 4: Final Asymmetry */}
      <BentoCard
        href={pCapital.href}
        className="col-span-full md:col-span-8"
        ariaLabel={`Project: ${pCapital.title}`}
      >
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-xl font-bold">{pCapital.title}</h4>
          <Badge status={pCapital.status} />
        </div>
        <p className="text-sm text-t2 max-w-sm">{pCapital.tagline}</p>
        <div className="mt-4 flex gap-2">
          {pCapital.stack.slice(0, 4).map((s) => (
            <span key={s} className="text-[10px] font-mono text-t3 opacity-60">
              #{s}
            </span>
          ))}
        </div>
      </BentoCard>

      <BentoCard className="col-span-full md:col-span-4" ariaLabel="Design Philosophy">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-2 block">
          Philosophy
        </span>
        <blockquote className="border-l-2 border-acc pl-3 italic text-sm text-t2">
          &quot;Discipline equals freedom.&quot;
        </blockquote>
      </BentoCard>
    </div>
  );
}
