import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Built once at build time (the site is published as plain files). */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
