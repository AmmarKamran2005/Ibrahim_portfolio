"use client";

import { MotionConfig } from "framer-motion";
import AnimationProvider from "./AnimationProvider";
import ThemeProvider from "./ThemeProvider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AnimationProvider>
        <ThemeProvider>{children}</ThemeProvider>
      </AnimationProvider>
    </MotionConfig>
  );
}
