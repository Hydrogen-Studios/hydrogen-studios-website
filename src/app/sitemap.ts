import type { MetadataRoute } from "next";
import { canonicalUrl, seoPages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(seoPages).map(({ path }) => ({ url: canonicalUrl(path) }));
}
