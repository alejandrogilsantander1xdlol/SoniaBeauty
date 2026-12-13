import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`;
  const paths = ["", "reservar/", "legal/aviso-legal/", "legal/privacidad/", "legal/cookies/"];
  return ["es", "en"].flatMap((l) => paths.map((p) => ({ url: `${base}/${l}/${p}` })));
}
