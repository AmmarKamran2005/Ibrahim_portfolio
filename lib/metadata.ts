import type { Metadata } from "next";

const SITE_TITLE = "Ibrahim Salman — AI tools & automation that do real work";
const SITE_DESCRIPTION =
  "Software engineering student at UET Taxila. I build AI assistants (RAG), OCR systems, and automation pipelines — live and demoable. Open to internships and freelance work.";

export const siteMetadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s · Ibrahim Salman",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Ibrahim Salman",
    "devhms",
    "portfolio",
    "AI developer",
    "RAG",
    "LLM apps",
    "Python",
    "Next.js",
    "TypeScript",
    "OCR",
    "automation",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://portfoliofinal-lyart-tau.vercel.app",
    siteName: "Ibrahim Salman",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    // Images come from app/opengraph-image.tsx (generated, correctly sized)
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devhms",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};
