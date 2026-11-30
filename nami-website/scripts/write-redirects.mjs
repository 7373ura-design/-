// Netlify files for the plain-files build, from the same list next.config.ts uses:
// out/_redirects (old addresses) and out/_headers (share images are PNG).
import { readdirSync, writeFileSync } from "node:fs";
import { redirectList } from "../redirects.mjs";

const out = new URL("../out/", import.meta.url);
const lines = redirectList.map((r) => `${r.source}  ${r.destination}  ${r.permanent ? 301 : 302}`);
// The English share image is built under a hashed name; serve it at its plain address too
const og = readdirSync(out).find((f) => /^opengraph-image-\w+$/.test(f));
if (og) lines.unshift(`/opengraph-image  /${og}  200`);
writeFileSync(new URL("_redirects", out), lines.join("\n") + "\n");

const headers = ["/opengraph-image*", "/ja/opengraph-image", "/zh/opengraph-image"]
  .map((p) => `${p}\n  Content-Type: image/png`)
  .join("\n");
writeFileSync(new URL("_headers", out), headers + "\n");
console.log(`out/_redirects: ${lines.length} rules; out/_headers written`);
