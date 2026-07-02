import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Assistant",
  description:
    "Ibrahim GPT — an AI assistant that answers questions about Ibrahim Salman's projects, stack, and availability. A live demo of his LLM work.",
};

export default function AssistantLayout({ children }: { children: React.ReactNode }) {
  return children;
}
