import type { Metadata } from "next";
import { site } from "@/data/site";

/*
 * Free design landing page: where the QR codes on stickers, posters and posts
 * lead. One short page in English, then straight to the application Google Form.
 * /js/nami.js writes the visitor's source (utm_source) into the form's
 * "Where did you hear about NAMI?" answer, so each response shows its entry point.
 */

/** The application Google Form. Its address is on printed flyers: never change the form itself. */
const form = "https://docs.google.com/forms/d/e/1FAIpQLSfLiB77PlbyEcLeFKjqI4LZnaBKxnl810lzG8sEOXcsO-Q7hw/viewform";
/** "Where did you hear about NAMI?" (its "Other" box takes the source code) */
const sourceEntry = "20157931";
const applyHref = `${form}?usp=pp_url&entry.${sourceEntry}=__other_option__&entry.${sourceEntry}.other_option_response=website`;

export const metadata: Metadata = {
  title: "Free Interior Design for Homes & Workplaces in Sydney | NAMI",
  description:
    "Free interior design for 10 Sydney homes and workplaces: shops, offices and cafés. Apply in 3 minutes.",
  alternates: { canonical: "/free-design" },
  openGraph: {
    title: "Free Interior Design for Homes & Workplaces in Sydney | NAMI",
    description: "Free interior design for 10 Sydney homes and workplaces. Apply in 3 minutes.",
    images: ["/images/portfolio/simply-special/01.jpg"],
  },
};

const included = [
  "A design consultation, in person or online",
  "A design concept & mood board",
  "Up to 2 rounds of changes",
  "Help finding a licensed builder",
];

function Apply() {
  return (
    <a
      href={applyHref}
      data-form-link
      className="flex w-full items-center justify-center gap-3 bg-vermilion px-6 py-5 text-center text-paper transition-opacity hover:opacity-90"
    >
      <span>
        <span className="block text-[1.25rem] font-semibold tracking-wide">Apply now</span>
        <span className="block text-[0.85rem] opacity-90">Takes about 3 minutes</span>
      </span>
      <span aria-hidden className="text-[1.5rem]">→</span>
    </a>
  );
}

export default function Page() {
  return (
    <main className="mx-auto min-h-screen max-w-xl bg-paper text-navy">
      <header className="flex items-center justify-between px-5 py-4">
        <a href="/" aria-label="NAMI website">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/nami-logo.png" alt="NAMI" width={724} height={188} className="h-8 w-auto" />
        </a>
        <a href="/" className="text-[0.9rem] underline underline-offset-4 opacity-70">
          Visit our website
        </a>
      </header>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/portfolio/simply-special/01.jpg"
        alt="A calm timber deck designed by NAMI"
        width={1800}
        height={1200}
        className="aspect-[3/2] w-full object-cover"
      />

      <section className="px-5 pb-8 pt-7">
        <p className="text-[0.8rem] font-semibold tracking-[0.2em] text-vermilion">10 PLACES ONLY</p>
        <h1 className="title mt-2 text-[3.6rem] !leading-none">FREE</h1>
        <p className="title mt-1 text-[2rem] !leading-tight">Interior design for homes &amp; workplaces</p>
        <p className="mt-4 text-[1.05rem] leading-relaxed text-navy/80">
          Your home, shop, office or café in Sydney: calm, natural spaces from a designer from Japan.
        </p>
        <div className="mt-6">
          <Apply />
        </div>
      </section>

      <section className="border-t border-navy/15 px-5 py-7">
        <h2 className="text-[0.8rem] font-semibold tracking-[0.2em] text-vermilion">WHAT YOU GET, FREE</h2>
        <ul className="mt-3 divide-y divide-navy/10">
          {included.map((line) => (
            <li key={line} className="flex gap-3 py-3 text-[1.05rem]">
              <span aria-hidden className="text-vermilion">✓</span>
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.875rem] leading-relaxed text-navy/65">
          For homeowners, people planning to buy or build, and local businesses. Design only: construction, materials and
          furniture are not included.
        </p>
        <div className="mt-6">
          <Apply />
        </div>
      </section>

      <footer className="border-t border-navy/15 px-5 py-7 text-[0.9rem] text-navy/75">
        <p>Questions? Just ask.</p>
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
          <a href={site.whatsapp} className="underline underline-offset-4">WhatsApp {site.phone}</a>
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">{site.email}</a>
          <a href={site.instagram} className="underline underline-offset-4">{site.instagramHandle}</a>
        </p>
        <p className="mt-6">
          <a href="/" className="underline underline-offset-4">nami-studio.com.au</a> · NAMI STUDIO, Sydney
        </p>
      </footer>
    </main>
  );
}
