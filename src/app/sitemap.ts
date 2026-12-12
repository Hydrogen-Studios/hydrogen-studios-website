import type { MetadataRoute } from "next";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { canonicalUrl, seoPages } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const file = join(process.cwd(), "public", "octane-docs", "generated", "routes.json");
  const routes: unknown = JSON.parse(await readFile(file, "utf8"));
  if (!Array.isArray(routes) || !routes.every((path: unknown) =>
    typeof path === "string" && /^\/octane\/docs(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)?$/.test(path))) {
    throw new Error("Invalid generated OCTANE documentation routes.");
  }
  return [
    ...Object.values(seoPages).map(({ path }) => ({ url: canonicalUrl(path) })),
    ...routes.map((path: string) => ({ url: canonicalUrl(path) })),
  ];
}
