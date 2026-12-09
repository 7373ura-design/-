/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { FloatingContact } from "@/components/FloatingContact";
import { Apply } from "./Apply";
import { Effects } from "./Effects";
import "./lp.css";

/*
 * Free design landing page: where the QR codes on stickers, posters and posts
 * lead. Short on purpose: the launch offer, what's free, real project photos,
 * then straight to the application Google Form. /js/nami.js writes the
 * visitor's source (utm_source) into the form's "Where did you hear about NAMI?" answer.
 */

export const metadata: Metadata = {
  title: "Free Interior Design in Sydney: NAMI STUDIO Launch Offer",
  description:
    "To celebrate our launch, NAMI STUDIO is designing 10 Sydney spaces for free: one room, a whole home, an office or a shop. Apply in 3 minutes.",
  alternates: { canonical: "/free-design" },
  openGraph: {
    title: "Free Interior Design in Sydney: NAMI STUDIO Launch Offer",
    description: "One room, a whole home, an office or a shop, designed free. 10 places only.",
    images: ["/images/portfolio/old-meets-new/08.jpg"],
  },
};

const included = [
  "A design consultation, in person or online",
  "A design concept & mood board",
  "Up to 2 rounds of changes",
  "Help finding a licensed builder",
];

const spaces = ["Kitchen", "Bathroom", "Living room", "Bedroom", "Whole home", "Office", "Shop"];

const photos = [
  { src: "/images/portfolio/old-meets-new/03.jpg", alt: "Hallway with a timber slat ceiling" },
  { src: "/images/portfolio/welcome-home/03.jpg", alt: "Bright kitchen with timber cabinetry" },
  { src: "/images/portfolio/old-meets-new/06.jpg", alt: "Calm bathroom with a timber vanity" },
  { src: "/images/portfolio/living-in-green/10.jpg", alt: "Kitchen with timber cabinets and a garden view" },
];

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-clip bg-paper text-navy">
      <header className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 md:px-8">
        <a href="/" aria-label="NAMI website">
          <img src="/images/logo/nami-logo.png" alt="NAMI" width={724} height={188} className="h-8 w-auto" />
        </a>
        <a href="/" className="text-[0.9rem] underline underline-offset-4 opacity-70">
          Visit our website
        </a>
      </header>

      {/* Offer */}
      <section className="mx-auto grid max-w-5xl items-center gap-8 px-5 pb-12 pt-2 md:grid-cols-2 md:gap-12 md:px-8 md:pb-16 md:pt-8">
        <div>
          <h1 className="title text-[2.7rem] !leading-[1.08] md:text-[3.5rem]">
            <span className="text-vermilion">Free</span> Interior Design Project
          </h1>
          <p className="mt-4 text-[1.1rem] leading-relaxed text-navy/80">
            To celebrate the launch of NAMI STUDIO, we&rsquo;re designing 10 homes and workplaces for free.
          </p>
          <p className="mt-3 text-[1rem] leading-relaxed text-navy/70">
            <span className="font-semibold text-navy">Who it&rsquo;s for:</span> homeowners, people planning to buy or
            build, and local businesses.
          </p>
          <div className="mt-7 max-w-sm">
            <Apply />
          </div>
        </div>
        <figure>
          <img
            src="/images/portfolio/old-meets-new/08.jpg"
            alt="A warm living room with timber floors, designed by NAMI"
            width={1800}
            height={1200}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
          <figcaption className="mt-2 text-[0.8rem] text-navy/55">A past project in Sydney by our founder</figcaption>
        </figure>
      </section>

      {/* Any space */}
      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
          <h2 className="title text-[1.9rem] !leading-tight md:text-[2.3rem]">Big or small, all welcome</h2>
          <ul className="mt-4 space-y-2 text-[1.05rem] text-navy/85">
            <li>✓ Just one room</li>
            <li>✓ The whole home or workplace</li>
            <li>✓ Or simply a quick chat about your ideas</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {spaces.map((s) => (
              <span key={s} className="fd-chip">{s}</span>
            ))}
          </div>
        </div>
      </section>

      {/* What's free */}
      <section className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">
        <h2 className="title text-[1.9rem] !leading-tight md:text-[2.3rem]">What&rsquo;s free</h2>
        <p className="mt-3 text-[1.05rem] leading-relaxed text-navy/80">
          Take as much or as little as you like. Just a design consultation is fine too.
        </p>
        <ul className="mt-4 grid gap-x-8 md:grid-cols-2">
          {included.map((line) => (
            <li key={line} className="flex gap-3 border-b border-navy/10 py-3 text-[1.05rem]">
              <span aria-hidden className="text-vermilion">✓</span>
              {line}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.95rem] leading-relaxed text-navy/65">
          Design only: construction, materials and furniture are not included.
        </p>
        <p className="mt-2 text-[0.95rem] leading-relaxed text-navy/65">
          All we ask: let us share your finished space on Instagram and in our portfolio, and leave us a review.
        </p>
      </section>

      {/* Photos */}
      <section className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {photos.map((p) => (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover" />
          ))}
        </div>
        <p className="mt-4 text-[0.95rem]">
          <a href="/nami-works" className="underline underline-offset-4">More of our work on our website →</a>
        </p>
      </section>

      {/* Who we are */}
      <section className="mx-auto mt-12 max-w-5xl px-5 md:mt-16 md:px-8">
        <div className="rounded-2xl bg-cream p-6 md:p-10">
          <h2 className="title text-[1.9rem] !leading-tight md:text-[2.3rem]">Who is NAMI?</h2>
          <p className="mt-3 text-[1.05rem] leading-relaxed text-navy/80">
            NAMI STUDIO is a Japanese interior design studio founded by Nami, a designer from Japan.
          </p>
          <ul className="mt-4 space-y-2 text-[1rem] text-navy/80">
            <li>✓ Qualified in interior design, architecture and Japanese gardens</li>
            <li>✓ Real estate qualifications in Japan and NSW, so we design with your property&rsquo;s value in mind</li>
            <li>✓ Mentored by Japan Homes, who have built homes across Australia and New Zealand for over 20 years</li>
          </ul>
          <p className="mt-5 text-[0.95rem]">
            <a href="/about" className="underline underline-offset-4">Read more about us on our website →</a>
          </p>
        </div>
      </section>

      {/* Apply */}
      <section id="apply" className="mx-auto max-w-xl px-5 py-14 text-center md:py-20">
        <p className="text-[0.8rem] font-semibold tracking-[0.2em] text-vermilion">10 PLACES ONLY</p>
        <h2 className="title mt-3 text-[2rem] !leading-tight">Let&rsquo;s design your space</h2>
        <ol className="mx-auto mt-5 max-w-xs space-y-2 text-left text-[1rem] text-navy/80">
          <li><span className="mr-2 font-semibold text-vermilion">1</span>Apply online (about 3 minutes)</li>
          <li><span className="mr-2 font-semibold text-vermilion">2</span>We get in touch to arrange a chat</li>
          <li><span className="mr-2 font-semibold text-vermilion">3</span>Your free design consultation</li>
        </ol>
        <div className="mx-auto mt-6 max-w-sm">
          <Apply />
        </div>
        <p className="mt-5 text-[0.95rem] text-navy/65">If all 10 places go, we&rsquo;ll offer you a discount instead.</p>
      </section>

      <footer className="mx-auto max-w-5xl border-t border-navy/15 px-5 pb-10 pt-7 text-[0.9rem] text-navy/75 md:px-8">
        <p>Feel free to message us with any questions.</p>
        <div className="mt-3">
          <FloatingContact lang="en" inline />
        </div>
        <p className="mt-7">For more information, visit our website:</p>
        <p className="mt-1">
          <a href="/" className="text-[1.05rem] font-semibold underline underline-offset-4">nami-studio.com.au →</a>
        </p>
      </footer>

      <Effects />
    </main>
  );
}
