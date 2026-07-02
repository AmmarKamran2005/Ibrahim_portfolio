"use client";

import { useReducedMotion, m } from "framer-motion";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const proofLineById: Record<string, string> = {
  "uet-gpt": "Live at uet-gpt.vercel.app — sign-in, rate limiting, error monitoring, automated tests.",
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
  const pUetGpt = projects.find((p) => p.id === "uet-gpt");
  const pNightshade = projects.find((p) => p.id === "nightshade");
  const pBlast = projects.find((p) => p.id === "blast");
  const pDawn = projects.find((p) => p.id === "dawn");

  if (!pUetGpt || !pNightshade || !pBlast || !pDawn) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12 mb-20 transition-all duration-500">
      {/*
          LAYOUT (DESKTOP):
          Row 1-2: [ UET GPT featured (8x2) ] [ About (4x1) / Status (4x1) ]
          Row 3:   [ Nightshade (4) ] [ B.L.A.S.T. (4) ] [ Assistant (4) ]
          Row 4:   [ Dawn Scraper (8) ] [ Philosophy (4) ]
      */}

      {/* Featured: UET GPT */}
      <BentoCard
        href={pUetGpt.href}
        anchor
        className="col-span-full md:col-span-8 md:row-span-2"
        ariaLabel={`Featured Project: ${pUetGpt.title}`}
      >
        <div className="flex justify-between items-start mb-4">
          <Badge status={pUetGpt.status} />
          <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest">
            Featured
          </span>
        </div>
        <h3 className="text-4xl font-bold tracking-tight mb-1 group-hover/card:text-acc transition-colors">
          {pUetGpt.title}
        </h3>
        <p className="text-sm font-mono text-t3 mb-3">{pUetGpt.plainTitle}</p>
        <p className="text-lg text-t2 leading-relaxed mb-6 max-w-lg">{pUetGpt.tagline}</p>
        <p className="text-xs text-t3 mb-6">{proofLineById[pUetGpt.id]}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4 border-t border-b1/30">
          {pUetGpt.stack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-bg3/50 border border-b1 rounded-lg text-xs font-mono text-t3"
            >
              {tech}
            </span>
          ))}
        </div>
      </BentoCard>

      {/* About — plain English, no code metaphor */}
      <BentoCard href="/about" className="col-span-full md:col-span-4" ariaLabel="About Ibrahim">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-3 block">
          About
        </span>
        <p className="text-sm text-t1 leading-relaxed">
          I&apos;m Ibrahim Salman — a software engineering student at UET Taxila. Two live apps, a
          released CLI tool, and more on the way.
        </p>
        <p className="text-xs text-t3 mt-auto group-hover/card:text-t2 transition-colors">
          More about me →
        </p>
      </BentoCard>

      {/* Status */}
      <BentoCard className="col-span-full md:col-span-4" ariaLabel="Current Status">
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-3 block">
          Availability
        </span>
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green animate-pulse" />
          <span className="text-sm font-medium text-t1">Open to Internships &amp; Freelance</span>
        </div>
        <p className="text-xs text-t3 mt-3 leading-relaxed">
          AI chatbots (RAG) · automation pipelines · OCR — Python, TypeScript, Java.
        </p>
      </BentoCard>

      {/* Row 3 */}
      <BentoCard
        href={pNightshade.href}
        className="col-span-full md:col-span-4"
        ariaLabel={`Project: ${pNightshade.title}`}
      >
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold">{pNightshade.title}</h4>
          <Badge status={pNightshade.status} />
        </div>
        <p className="text-xs font-mono text-t3">{pNightshade.plainTitle}</p>
        <p className="text-sm text-t2 line-clamp-2">{pNightshade.tagline}</p>
      </BentoCard>

      <BentoCard
        href={pBlast.href}
        className="col-span-full md:col-span-4"
        ariaLabel={`Project: ${pBlast.title}`}
      >
        <div className="flex justify-between items-start">
          <h4 className="text-lg font-semibold">{pBlast.title}</h4>
          <Badge status={pBlast.status} />
        </div>
        <p className="text-xs font-mono text-t3">{pBlast.plainTitle}</p>
        <p className="text-sm text-t2 line-clamp-2">{pBlast.tagline}</p>
      </BentoCard>

      <BentoCard
        href="/assistant"
        className="col-span-full md:col-span-4"
        ariaLabel="Ibrahim GPT Assistant"
      >
        <span className="text-[10px] font-mono opacity-40 uppercase tracking-widest mb-2 block">
          Assistant
        </span>
        <p className="text-sm text-t1 font-medium">Ask my AI assistant anything</p>
        <p className="text-xs text-t2 mt-1 leading-relaxed">
          A live demo of my LLM work — ask about projects, stack, and availability.
        </p>
      </BentoCard>

      {/* Row 4 */}
      <BentoCard
        href={pDawn.href}
        className="col-span-full md:col-span-8"
        ariaLabel={`Project: ${pDawn.title}`}
      >
        <div className="flex justify-between items-start mb-2">
          <h4 className="text-xl font-bold">{pDawn.title}</h4>
          <Badge status={pDawn.status} />
        </div>
        <p className="text-xs font-mono text-t3 mb-1">{pDawn.plainTitle}</p>
        <p className="text-sm text-t2 max-w-sm">{pDawn.tagline}</p>
        <div className="mt-4 flex gap-2">
          {pDawn.stack.slice(0, 4).map((s) => (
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
          &quot;Ship first. Polish after. Own the problem, not the code.&quot;
        </blockquote>
      </BentoCard>
    </div>
  );
}
