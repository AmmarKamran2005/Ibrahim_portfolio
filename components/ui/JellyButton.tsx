"use client";

import { m, useReducedMotion } from "framer-motion";
import Link from "next/link";

interface JellyButtonProps {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}

export default function JellyButton({ href, children, external = false }: JellyButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const transitionProps = shouldReduceMotion 
    ? { duration: 0.01 } 
    : { type: "spring" as const, stiffness: 350, damping: 20 };

  const style = {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0.625rem 1.25rem",
    borderRadius: "6px",
    fontSize: "0.8125rem",
    fontFamily: "var(--font-geist-mono), monospace",
    fontWeight: 500,
    textDecoration: "none",
    background: "linear-gradient(135deg, var(--color-cta), #D9480F)",
    color: "#FFFFFF",
    border: "none",
    cursor: "pointer",
    letterSpacing: "0.01em",
  };

  if (external) {
    return (
      <m.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={style}
        whileHover={{ scale: shouldReduceMotion ? 1 : 1.04, y: shouldReduceMotion ? 0 : -2 }}
        whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
        transition={transitionProps}
      >
        {children}
      </m.a>
    );
  }

  return (
    <m.div
      whileHover={{ scale: shouldReduceMotion ? 1 : 1.04, y: shouldReduceMotion ? 0 : -2 }}
      whileTap={{ scale: shouldReduceMotion ? 1 : 0.97 }}
      transition={transitionProps}
      style={{ display: "inline-block" }}
    >
      <Link href={href} style={style}>
        {children}
      </Link>
    </m.div>
  );
}
