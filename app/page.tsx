import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import BentoGrid from "@/components/home/BentoGrid";

export const metadata: Metadata = {
  title: "Ibrahim Salman — AI tools & automation that do real work",
  description:
    "Software engineering student at UET Taxila. I build AI assistants (RAG), OCR systems, and automation pipelines — live and demoable. Open to internships and freelance work.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BentoGrid />
    </>
  );
}
