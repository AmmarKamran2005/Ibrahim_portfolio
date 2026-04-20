import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/react";
import Providers from "@/components/providers/Providers";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import StatusBar from "@/components/layout/StatusBar";
import Schema from "@/components/seo/Schema";
import { siteMetadata } from "@/lib/metadata";
import "./globals.css";

export const metadata: Metadata = {
  ...siteMetadata,
  metadataBase: new URL("https://portfoliofinal-lyart-tau.vercel.app"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: true,
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <head>
        <Schema />
      </head>
      <body className="antialiased overflow-x-hidden font-sans">
        <Providers>
          <div className="grain" aria-hidden="true" />
          <div className="aurora" aria-hidden="true">
            <div className="aurora-blob" />
            <div className="aurora-blob" />
            <div className="aurora-blob" />
          </div>
          <div className="page-layout">
            <Sidebar />
            <div className="page-content">
              <Topbar />
              <main className="main-content">{children}</main>
            </div>
          </div>
          <StatusBar />
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
