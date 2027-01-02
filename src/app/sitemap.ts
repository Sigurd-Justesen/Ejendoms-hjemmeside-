import type { MetadataRoute } from "next";
import { absolutUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const stier = ["/", "/ejendomsservice", "/tomrerarbejde", "/maskinudlejning", "/om-os", "/kontakt", "/privatliv"];
  return stier.map((sti) => ({
    url: absolutUrl(sti),
    changeFrequency: "monthly",
    priority: sti === "/" ? 1 : 0.7,
  }));
}
