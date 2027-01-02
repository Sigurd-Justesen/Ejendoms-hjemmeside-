import type { MetadataRoute } from "next";
import { absolutUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/henvendelser", "/api/"],
    },
    sitemap: absolutUrl("/sitemap.xml"),
  };
}
