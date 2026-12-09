/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { site } from "@/data/site";
import { Apply } from "./Apply";
import { Story } from "./Story";

/*
 * Free design landing page: where the QR codes on stickers, posters and posts
 * lead. A short scroll story (a room furnished step by step), then the offer and
 * straight to the application Google Form. /js/nami.js writes the visitor's
 * source (utm_source) into the form's "Where did you hear about NAMI?" answer.
 */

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

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-clip bg-paper text-navy">
      {/* First screen */}
      <section className="relative flex min-h-[100svh] flex-col bg-paper">
        <header className="mx-auto flex w-full max-w-xl items-center justify-between px-5 py-4">
          <a href="/" aria-label="NAMI website">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo/nami-logo.png" alt="NAMI" width={724} height={188} className="h-8 w-auto" />
          </a>
          <a href="/" className="text-[0.9rem] underline underline-offset-4 opacity-70">
            Visit our website
          </a>
        </header>

        <div className="relative z-10 mx-auto w-full max-w-xl flex-1 px-6 pt-2 text-center">
          <p className="text-[0.8rem] font-semibold tracking-[0.25em] text-vermilion">10 PLACES ONLY</p>
          <h1 className="title mt-2 text-[6.5rem] !leading-none text-vermilion" aria-label="FREE interior design">
            {"FREE".split("").map((c, k) => (
              <span key={k} className="fd-hop" style={{ animationDelay: `${0.15 + k * 0.12}s` }} aria-hidden>
                {c}
              </span>
            ))}
          </h1>
          <p className="title mt-2 text-[1.9rem] !leading-tight">Interior design for homes &amp; workplaces</p>
          <p className="mx-auto mt-3 max-w-sm text-[1rem] leading-relaxed text-navy/75">
            Your home, shop, office or café in Sydney: calm, natural spaces from a designer from Japan.
          </p>
          <div className="mx-auto mt-6 max-w-sm">
            <Apply />
          </div>
          <p className="fd-hint mt-6 text-[0.9rem] text-navy/60">
            Scroll: Nami will build you a room <span aria-hidden>↓</span>
          </p>
        </div>

        {/* Sydney coast, with Nami waving hello */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[36svh] overflow-hidden" aria-hidden>
          <img
            data-a="coast"
            src="/images/free-design/coast.webp"
            alt=""
            width={1360}
            height={768}
            className="h-full w-full object-cover object-[50%_70%]"
          />
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-paper to-transparent" />
          <div className="fd-pop absolute bottom-[6%] left-[4%] w-[26%] max-w-[150px]">
            <img src="/images/free-design/nami-wave.webp" alt="" className="fd-wobble w-full" />
          </div>
        </div>
      </section>

      <Story />

      {/* What you get */}
      <section className="mx-auto max-w-xl px-5 py-12">
        <h2 className="fd-up text-[0.8rem] font-semibold tracking-[0.2em] text-vermilion">WHAT YOU GET, FREE</h2>
        <ul className="mt-3 divide-y divide-navy/10">
          {included.map((line, k) => (
            <li key={line} className="fd-up flex gap-3 py-3 text-[1.05rem]" style={{ transitionDelay: `${k * 90}ms` }}>
              <span aria-hidden className="text-vermilion">✓</span>
              {line}
            </li>
          ))}
        </ul>

        <figure className="fd-up mt-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/portfolio/simply-special/01.jpg"
            alt="A calm timber deck designed by NAMI"
            width={1800}
            height={1200}
            loading="lazy"
            className="aspect-[3/2] w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-[0.85rem] text-navy/60">A real NAMI project in Sydney</figcaption>
        </figure>

        <p className="fd-up mt-6 text-[0.875rem] leading-relaxed text-navy/65">
          For homeowners, people planning to buy or build, and local businesses. Design only: construction, materials and
          furniture are not included.
        </p>
        <div className="fd-up mt-6">
          <Apply />
        </div>
      </section>

      <footer className="mx-auto max-w-xl border-t border-navy/15 px-5 pb-28 pt-7 text-[0.9rem] text-navy/75">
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
