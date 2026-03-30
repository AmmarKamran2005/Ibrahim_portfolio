import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    // ppr: "incremental", // Disabled: Requires Next.js Canary
    optimizePackageImports: ["gsap", "lucide-react", "@gsap/react"],
    reactCompiler: true,
  },
};

export default nextConfig;
