import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Uses",
  description: "The stack, tools, and hardware Ibrahim Salman uses daily.",
};

export default function UsesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
