"use client";

import { useEffect, useRef } from "react";
import type { CommandComponentProps } from "./registry";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
const FONT_SIZE = 14;
const TRAIL_ALPHA = 0.08;
const RESET_CHANCE = 0.975;

export default function MatrixAnimation({ onComplete }: CommandComponentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    if (!container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let drops: number[] = [];
    let animId = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));

      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

      const columns = Math.max(1, Math.floor(width / FONT_SIZE));
      drops = new Array(columns).fill(1);

      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
    };

    resize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => resize()) : null;
    resizeObserver?.observe(container);

    const onWindowResize = () => resize();
    window.addEventListener("resize", onWindowResize);

    const draw = () => {
      ctx.fillStyle = `rgba(0, 0, 0, ${TRAIL_ALPHA})`;
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#10b981";
      ctx.font = `${FONT_SIZE}px ui-monospace, SFMono-Regular, Menlo, monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = CHARS.charAt(Math.floor(Math.random() * CHARS.length));
        const x = i * FONT_SIZE;
        const y = drops[i] * FONT_SIZE;

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > RESET_CHANCE) {
          drops[i] = 0;
        }

        drops[i]++;
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    const onKeyDown = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (event.key === "Escape" || (event.ctrlKey && key === "c")) {
        event.preventDefault();
        onComplete?.();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onComplete]);

  return (
    <div className="absolute inset-0 z-30 pointer-events-none bg-black/95">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute bottom-2 left-3 text-[10px] font-mono text-emerald-400/70">
        matrix mode · press Esc or Ctrl+C to exit
      </div>
    </div>
  );
}
