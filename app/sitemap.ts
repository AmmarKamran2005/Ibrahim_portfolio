import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/projects",
  "/projects/uet-gpt",
  "/projects/nightshade",
  "/projects/blast",
  "/projects/dawn",
  "/projects/capital",
  "/uses",
  "/contact",
  "/terminal",
  "/assistant",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://portfoliofinal-lyart-tau.vercel.app";
  // Static date — update this when content changes rather than using new Date()
  // which would mark every page as modified on every deployment.
  const lastModified = new Date("2026-07-02");

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
