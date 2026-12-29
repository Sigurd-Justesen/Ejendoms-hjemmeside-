import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite skal køre uden for Next.js-bundleren, ellers fejler lokal lagring.
  serverExternalPackages: ["@electric-sql/pglite"],
};

export default nextConfig;
