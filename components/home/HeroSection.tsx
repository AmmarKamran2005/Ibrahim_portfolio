"use client";

import { useRef, useState, useEffect } from "react";
import { m, AnimatePresence, useSpring, useMotionValue, useReducedMotion } from "framer-motion";
import JellyButton from "@/components/ui/JellyButton";
import { ArrowRight, Github } from "lucide-react";

const HEADLINE_WORDS = ["Software", "that", "ships."];
const CYCLING = ["that matter.", "that scale.", "that inspire.", "that ship."];

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [cycleIdx, setCycleIdx] = useState(0);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const activeRef = useRef(true);
  const shouldReduceMotion = useReducedMotion();

  // Mouse Parallax Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 25 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const interval = setInterval(() => {
      setCycleIdx((prev) => (prev + 1) % CYCLING.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [shouldReduceMotion]);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    let isTouch = false;
    if (typeof window !== "undefined") {
      isTouch = window.matchMedia("(pointer: coarse)").matches;
    }

    const handleMouse = (e: MouseEvent) => {
      if (!activeRef.current || shouldReduceMotion) return;
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX.set(((e.clientX - cx) / cx) * 18);
      mouseY.set(((e.clientY - cy) / cy) * 12);
    };

    if (!isTouch && !shouldReduceMotion) {
      window.addEventListener("mousemove", handleMouse);
    }

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        activeRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observerRef.current.observe(hero);

    return () => {
      if (!isTouch) window.removeEventListener("mousemove", handleMouse);
      observerRef.current?.disconnect();
    };
  }, [shouldReduceMotion, mouseX, mouseY]);

  return (
    <m.div
      ref={heroRef}
      style={{ 
        x: shouldReduceMotion ? 0 : springX, 
        y: shouldReduceMotion ? 0 : springY, 
        position: "relative" 
      }}
    >
      {/* Headline */}
      <div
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
      </div>

      {/* Cycling sub-headline */}
      <div
        style={{
          height: "2rem",
          overflow: "hidden",
          marginBottom: "2rem",
          position: "relative",
        }}
      >
        <AnimatePresence mode="wait">
          <m.div
            key={cycleIdx}
            initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 1, y: 0 } : { y: -16, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              fontSize: "1rem",
              color: "var(--t2)",
              fontFamily: "var(--font-geist-mono), monospace",
            }}
          >
            {CYCLING[cycleIdx]}
          </m.div>
        </AnimatePresence>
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
        SE student at UET Taxila. I build Python scrapers, Next.js applications,
        and local-first LLM tools. Open to internships and freelance work.
      </m.p>

      {/* CTAs */}
      <m.div
        initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
      >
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
