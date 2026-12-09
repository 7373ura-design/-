// Makes the built site (out/) work on GitHub Pages, which has no server-side
// redirects or headers. Run after `next build` and write-redirects.mjs.
//
// - Each fixed redirect in out/_redirects becomes a small page that forwards
//   the visitor (QR short links /f/<code> keep their utm tracking).
// - Rules with a placeholder (/f/:code, /works/:slug) are handled in 404.html.
// - Open Graph images get a .png name so they are served as images.
// - Adds CNAME (the custom domain) and .nojekyll (so /_next/ is published).
import fs from "node:fs";
import path from "node:path";

const out = path.resolve(process.argv[2] || "out");
const domain = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://nami-studio.com.au").host;
const exists = (p) => fs.existsSync(path.join(out, p));

const rules = fs
  .readFileSync(path.join(out, "_redirects"), "utf8")
  .split("\n")
  .map((l) => l.trim())
  .filter((l) => l && !l.startsWith("#"))
  .map((l) => {
    const [from, to, status = "301"] = l.split(/\s+/);
    return { from, to, status };
  });

const page = (to) => `<!doctype html><meta charset="utf-8"><title>Redirecting…</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${to}">
<meta http-equiv="refresh" content="0; url=${to}">
<script>location.replace(${JSON.stringify(to)} + (location.hash && ${JSON.stringify(to)}.indexOf("#") < 0 ? location.hash : ""))</script>
<a href="${to}">Continue</a>
`;

const dynamic = [];
let pages = 0;
for (const r of rules) {
  if (r.status === "200") continue; // rewrites to Open Graph images: handled below
  if (r.from.includes(":") || r.from.includes("*")) {
    dynamic.push(r);
    continue;
  }
  const rel = r.from.replace(/^\//, "");
  // Like Netlify: a real page wins over a redirect.
  if (exists(rel + ".html") || exists(path.join(rel, "index.html"))) continue;
  fs.mkdirSync(path.dirname(path.join(out, rel + ".html")), { recursive: true });
  fs.writeFileSync(path.join(out, rel + ".html"), page(r.to));
  pages++;
}

// 404.html: forward placeholder rules, e.g. /f/anything -> /free-design?utm_source=anything
const patterns = dynamic.map((r) => {
  const names = [];
  const re = r.from.replace(/[.?+^$|()[\]{}\\]/g, "\\$&").replace(/:(\w+)/g, (_, n) => (names.push(n), "([^/]+)"));
  return { re: `^${re}/?$`, names, to: r.to };
});
const script = `<script>(function(){var p=location.pathname,R=${JSON.stringify(patterns)};for(var i=0;i<R.length;i++){var m=p.match(new RegExp(R[i].re));if(m){var t=R[i].to;R[i].names.forEach(function(n,k){t=t.split(":"+n).join(m[k+1])});location.replace(t);return}}})()</script>`;
const nf = path.join(out, "404.html");
fs.writeFileSync(nf, fs.readFileSync(nf, "utf8").replace("<head>", "<head>" + script));

// Open Graph images have no file extension: give them .png and update references.
const og = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/^opengraph-image[^.]*$/.test(e.name)) og.push(p);
  }
})(out);
for (const p of og) fs.renameSync(p, p + ".png");
const names = og.map((p) => path.basename(p)).sort((a, b) => b.length - a.length);
let refs = 0;
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|txt|xml)$/.test(e.name)) {
      let s = fs.readFileSync(p, "utf8"), t = s;
      for (const n of names) t = t.replace(new RegExp(n.replace(/[-]/g, "\\-") + "(?![\\w.-])", "g"), n + ".png");
      if (t !== s) (fs.writeFileSync(p, t), refs++);
    }
  }
})(out);

fs.writeFileSync(path.join(out, "CNAME"), domain + "\n");
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log(`GitHub Pages: ${pages} redirect pages, ${patterns.length} patterns in 404.html, ${og.length} OG images (${refs} files updated), CNAME ${domain}`);
