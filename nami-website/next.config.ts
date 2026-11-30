import type { NextConfig } from "next";
import { redirectList } from "./redirects.mjs";

const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  devIndicators: false,
  // One 404 page for addresses that match nothing (there is a root layout per language)
  experimental: { globalNotFound: true },
  // The site is now one page plus the project pages; old addresses land on their section
  // On Netlify the site is published as plain files (STATIC_EXPORT=1); the
  // redirects then go to out/_redirects instead (scripts/write-redirects.mjs).
  ...(staticExport
    ? { output: "export" as const }
    : {
        async redirects() {
          return redirectList;
        },
      }),
  images: {
    // Plain files have no image server: photos are served as they are
    unoptimized: staticExport,
    // Placeholder artwork is SVG. Remove once real photography (JPG/WebP) is in place.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
