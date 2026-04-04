import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://portfoliofinal-lyart-tau.vercel.app/sitemap.xml",
    host: "https://portfoliofinal-lyart-tau.vercel.app",
  };
}
