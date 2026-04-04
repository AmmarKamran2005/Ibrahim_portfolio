import type { Metadata } from "next";

export const siteMetadata: Metadata = {
  title: {
    default: "Ibrahim Salman — Software that ships.",
    template: "%s · Ibrahim Salman",
  },
  description:
    "SWE student at UET Taxila. I build automation engines, offline AI tools, and cross-platform desktop apps. Open to internships.",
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
    url: "https://portfoliofinal-lyart-tau.vercel.app",
    siteName: "Ibrahim Salman",
    title: "Ibrahim Salman — Software that ships.",
    description:
      "SWE student at UET Taxila. I build automation engines, offline AI tools, and cross-platform desktop apps. Open to internships.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@devhms",
    title: "Ibrahim Salman — Software that ships.",
    description:
      "SWE student at UET Taxila. I build automation engines, offline AI tools, and cross-platform desktop apps. Open to internships.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://portfoliofinal-lyart-tau.vercel.app",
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
