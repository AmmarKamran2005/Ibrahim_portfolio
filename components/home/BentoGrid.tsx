"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Badge from "@/components/ui/Badge";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

function BentoCard({
  children,
  href,
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  className?: string; // Grid spans (md:col-span-n)
  ariaLabel?: string;
}) {
  const innerCard = (
    <div 
      className="bento-card w-full h-full"
      role="article"
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );

  if (href) {
    return (
      <Link 
        href={href} 
        className={cn("no-underline text-inherit block group", className)} 
        aria-label={ariaLabel}
      >
        {innerCard}
      </Link>
    );
  }

  return (
    <div className={className}>
      {innerCard}
    </div>
  );
}

export default function BentoGrid() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.from(".bento-card", {
      y: 50,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        toggleActions: "play none none none",
      }
    });
  }, { scope: container });

  return (
    <div 
      ref={container}
      className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-12 mb-20"
    >
      {/* Projects — 2 per row on large */}
      {projects.map((p, i) => (
        <BentoCard 
          key={p.id} 
          href={p.href} 
          ariaLabel={`Project: ${p.title}`}
          className={cn(
            "bento-card",
            i < 2 ? "md:col-span-6" : "md:col-span-4"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-base font-semibold text-[var(--t1)] font-sans m-0">
              {p.title}
            </h3>
            <Badge status={p.status} />
          </div>
          <p className="text-sm text-[var(--t2)] leading-relaxed m-0 flex-1 opacity-80">
            {p.tagline}
          </p>
          <div className="flex flex-wrap gap-2">
            {p.stack.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-[10px] uppercase tracking-wider text-[var(--t3)] bg-[var(--bg3)] border border-[var(--b1)] rounded-md px-2 py-1 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </BentoCard>
      ))}

      {/* About card */}
      <BentoCard href="/about" className="bento-card md:col-span-4" ariaLabel="Navigate to About Me">
        <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--t3)] font-mono">
          about.ts
        </div>
        <div className="font-mono text-sm text-[var(--t2)] leading-relaxed">
          <span className="text-[var(--t3)]">export const </span>
          <span className="text-[var(--t1)]">ibrahim</span>
          <span className="text-[var(--t3)]"> = {"{"}</span>
          <div className="pl-4">
            <span className="text-[var(--t3)]">status: </span>
            <span className="text-green-500">&quot;open-to-work&quot;</span>
          </div>
          <span className="text-[var(--t3)]">{"}"}</span>
        </div>
      </BentoCard>

      {/* Terminal card */}
      <BentoCard href="/terminal" className="bento-card md:col-span-4" ariaLabel="Navigate to Interactive Terminal">
        <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--t3)] font-mono">
          Terminal
        </div>
        <div className="font-mono text-sm text-[var(--t2)] leading-relaxed">
          <span className="text-blue-500/80">$ </span>
          <span className="text-[var(--t1)]">whoami</span>
          <div className="opacity-70">Ibrahim Salman — software student</div>
        </div>
      </BentoCard>

      {/* Philosophy card */}
      <BentoCard className="bento-card md:col-span-4" ariaLabel="My Philosophy">
        <div className="text-[10px] uppercase tracking-[0.1em] text-[var(--t3)] font-mono">
          Philosophy
        </div>
        <blockquote className="m-0 pl-4 border-l-2 border-blue-500 font-mono text-sm text-[var(--t1)] leading-relaxed">
          &quot;Discipline equals freedom.&quot;
        </blockquote>
        <p className="text-[10px] text-[var(--t3)] m-0 font-mono italic">
          Ship first. Polish after.
        </p>
      </BentoCard>
    </div>
  );
}
