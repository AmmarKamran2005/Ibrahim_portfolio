"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";
import JellyButton from "@/components/ui/JellyButton";
import { ArrowRight, Github } from "lucide-react";
import { cn } from "@/lib/utils";

// Register GSAP Plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

const HEADLINE_WORDS = ["Software", "that", "ships."];
const CYCLING = ["that matter.", "that ship.", "that scale.", "that inspire."];

export default function HeroSection() {
  const container = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  
  const [cycleIdx, setCycleIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  // 1. Core Entrance Animations (2026 Pro Max Strategy)
  useGSAP(() => {
    if (shouldReduceMotion) {
      gsap.set([".word", subRef.current, bioRef.current, ".cta-btn"], { 
        opacity: 1, 
        y: 0, 
        rotateX: 0 
      });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from(".word", {
      y: 40,
      opacity: 0,
      rotateX: -20,
      stagger: 0.1,
      duration: 1.2,
    })
    .from(subRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, "-=0.8")
    .from(bioRef.current, {
      y: 20,
      opacity: 0,
      duration: 0.8,
    }, "-=0.6")
    .from(".cta-btn", {
      y: 20,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
    }, "-=0.4");

    // Scroll-driven scale down (Subtle)
    gsap.to(container.current, {
      scale: 0.95,
      opacity: 0.8,
      scrollTrigger: {
        trigger: container.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { scope: container, dependencies: [shouldReduceMotion] });

  // 2. High-Perf Parallax (quickSetter avoids React render loop)
  useGSAP(() => {
    if (shouldReduceMotion) return;

    const xSetter = gsap.quickSetter(container.current, "x", "px");
    const ySetter = gsap.quickSetter(container.current, "y", "px");
    
    const handleMouse = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 40; // Max 40px move
      const y = (clientY / innerHeight - 0.5) * 40;
      
      xSetter(x);
      ySetter(y);
    };

    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, { scope: container, dependencies: [shouldReduceMotion] });

  // 3. Cycling sub-headline logic
  useGSAP(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      const el = subRef.current;
      if (!el) return;

      gsap.to(el, {
        y: -10,
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
          setCycleIdx((i) => (i + 1) % CYCLING.length);
          gsap.fromTo(el, 
            { y: 10, opacity: 0 }, 
            { y: 0, opacity: 1, duration: 0.3 }
          );
        }
      });
    }, 4000);
    return () => clearInterval(interval);
  }, { scope: container, dependencies: [shouldReduceMotion] });

  return (
    <div 
      ref={container} 
      className={cn("relative will-change-transform", "perspective-1000")}
    >
      {/* Headline */}
      <div
        ref={headlineRef}
        className="text-[clamp(2.5rem,8vw,4.5rem)] font-mono font-bold leading-[1.05] mb-6 tracking-tighter text-[var(--t1)] perspective-1000"
      >
        {HEADLINE_WORDS.map((word, i) => (
          <span
            key={i}
            className="word hero-word"
          >
            {word}
          </span>
        ))}
      </div>

      {/* Cycling sub-headline */}
      <div className="h-8 overflow-hidden mb-10 relative">
        <div
          ref={subRef}
          className="absolute text-lg text-[var(--t1)] font-mono"
        >
          {CYCLING[cycleIdx]}
        </div>
      </div>

      {/* Bio */}
      <p
        ref={bioRef}
        className="text-[var(--t2)] text-[1rem] leading-relaxed max-w-[540px] mb-10 font-sans opacity-90"
      >
        SE student at UET Taxila. I build high-performance scrapers, Next.js applications,
        and internal tools that scale. Focused on the intersection of **AI and DX**.
      </p>

      {/* CTAs */}
      <div ref={ctaRef} className="flex gap-4 flex-wrap">
        <div className="cta-btn">
          <JellyButton href="/projects">
            View Projects <ArrowRight size={14} className="ml-1" />
          </JellyButton>
        </div>
        <div className="cta-btn">
          <JellyButton href="https://github.com/devhms" external>
            <Github size={14} className="mr-2" /> GitHub
          </JellyButton>
        </div>
      </div>
    </div>
  );
}
