import type { MetadataRoute } from "next";
import { hideFromSearch, site } from "@/lib/data";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return hideFromSearch
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: `https://${site.domain}/sitemap.xml` };
}
