import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // PGlite skal køre uden for Next.js-bundleren, ellers fejler lokal lagring.
  serverExternalPackages: ["@electric-sql/pglite"],
  async redirects() {
    return [{ source: "/faste-aftaler", destination: "/ejendomsservice", permanent: true }];
  },
};

export default nextConfig;
