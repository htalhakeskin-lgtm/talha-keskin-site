import type { MetadataRoute } from "next";

import { env } from "@/lib/env";
import { absoluteUrl } from "@/lib/seo";

/**
 * Previews and local builds: nothing is indexed. Production: everything public except the
 * review page (style tile) and the CV print pages, which exist only to produce the PDFs.
 */
export const REVIEW_AND_PRINT_PATHS = ["/tr/stil", "/en/stil", "/tr/cv/", "/en/cv/"];

export default function robots(): MetadataRoute.Robots {
  if (!env.INDEXABLE) return { rules: [{ userAgent: "*", disallow: "/" }] };
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: REVIEW_AND_PRINT_PATHS }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
