import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/projects",
  "/projects/blast",
  "/projects/dawn",
  "/projects/zuban",
  "/projects/capital",
  "/uses",
  "/contact",
  "/terminal",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://ibrahim.dev";
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
