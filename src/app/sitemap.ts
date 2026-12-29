import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const stier = ["", "/ejendomsservice", "/faste-aftaler", "/tomrerarbejde", "/maskinudlejning", "/om-os", "/kontakt", "/privatliv"];
  return stier.map((sti) => ({
    url: sti || "/",
    changeFrequency: "monthly",
    priority: sti === "" ? 1 : 0.7,
  }));
}
