import type { NextConfig } from "next";

const statiskEksport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // PGlite skal køre uden for Next.js-bundleren, ellers fejler lokal lagring.
  serverExternalPackages: ["@electric-sql/pglite"],
  // Kun webhotel-eksporten. Den almindelige Grok Build-udgave bliver på serveren.
  ...(statiskEksport
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return [{ source: "/faste-aftaler", destination: "/ejendomsservice", permanent: true }];
        },
      }),
};

export default nextConfig;
