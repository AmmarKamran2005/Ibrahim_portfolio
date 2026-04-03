import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title: {
    default: "Ibrahim Salman — @devhms",
    template: "%s · Ibrahim Salman",
  },
  description:
    "Software Engineering student at UET Taxila. Building Python automation, OCR systems, and local-first developer tooling. Open to internships and freelance work.",
  keywords: [
    "Ibrahim Salman",
    "devhms",
    "portfolio",
    "Python",
    "Next.js",
    "OCR",
    "Tauri",
    "speech to text",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ibrahim.dev",
    siteName: "Ibrahim Salman",
    title: "Ibrahim Salman — @devhms",
    description:
      "Software Engineering student at UET Taxila building OCR systems, automation pipelines, and local-first tooling.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devhms",
    title: "Ibrahim Salman — @devhms",
    description: "Portfolio: OCR, automation, and local-first software engineering projects.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://ibrahim.dev",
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
