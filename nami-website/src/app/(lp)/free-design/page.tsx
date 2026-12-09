/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { site } from "@/data/site";
import { Apply } from "./Apply";
import { Effects } from "./Effects";
import { Tour3D } from "./Tour3D";
import "./lp.css";

/*
 * Free design landing page: where the QR codes on stickers, posters and posts
 * lead. It shows how NAMI works (a floor plan turned into a 3D walk-through),
 * the one-team service from design to aftercare, and the free offer, then goes
 * straight to the application Google Form. /js/nami.js writes the visitor's
 * source (utm_source) into the form's "Where did you hear about NAMI?" answer.
 */

export const metadata: Metadata = {
  title: "Free Interior Design for Homes & Workplaces in Sydney | NAMI",
  description:
    "Free interior design in Sydney, for one room or the whole home, and for offices, shops and cafés. See your space in 3D before it's built. 10 places only.",
  alternates: { canonical: "/free-design" },
  openGraph: {
    title: "Free Interior Design for Homes & Workplaces in Sydney | NAMI",
    description: "One room or the whole home, designed free. See it in 3D before it's built. 10 places only.",
    images: ["/images/portfolio/old-meets-new/08.jpg"],
  },
};

const team = [
  {
    n: "01",
    t: "Design",
    b: "Layout, materials, lighting and furniture, shown in 3D so you can decide with confidence.",
  },
  {
    n: "02",
    t: "Finding the right builder",
    b: "We brief licensed builders on your design and help you compare their quotes.",
  },
  {
    n: "03",
    t: "Construction management",
    b: "Our staff look after the build: schedule, quality and every detail, so you don't have to.",
  },
  {
    n: "04",
    t: "After you move in",
    b: "Something not quite right, or a new idea? Ask us anything, any time.",
  },
];

const included = [
  "A design consultation, in person or online",
  "A design concept & mood board",
  "Up to 2 rounds of changes",
  "Help finding a licensed builder",
];

const homes = ["Kitchen", "Bathroom", "Living room", "Bedroom", "The whole home"];
const work = ["Office", "Shop", "Café"];

const projects = [
  { src: "/images/portfolio/old-meets-new/08.jpg", alt: "Living room with timber floors and warm light" },
  { src: "/images/portfolio/old-meets-new/03.jpg", alt: "Hallway with a timber slat ceiling" },
  { src: "/images/portfolio/welcome-home/03.jpg", alt: "Bright kitchen with timber cabinetry" },
  { src: "/images/portfolio/old-meets-new/06.jpg", alt: "Calm bathroom with a timber vanity" },
  { src: "/images/portfolio/living-in-green/10.jpg", alt: "Kitchen with timber cabinets and a garden view" },
  { src: "/images/portfolio/simply-special/01.jpg", alt: "Timber deck and outdoor living" },
];

function Kicker({ children }: { children: React.ReactNode }) {
  return <p className="text-[0.75rem] font-semibold tracking-[0.22em] text-vermilion">{children}</p>;
}

export default function Page() {
  return (
    <main className="min-h-screen overflow-x-clip bg-paper text-navy">
      {/* First screen */}
      <section className="relative">
        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 md:px-8">
          <a href="/" aria-label="NAMI website">
            <img src="/images/logo/nami-logo.png" alt="NAMI" width={724} height={188} className="h-8 w-auto" />
          </a>
          <a href="/" className="text-[0.9rem] underline underline-offset-4 opacity-70">
            Visit our website
          </a>
        </header>

        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 pb-12 pt-4 md:grid-cols-[1.05fr_1fr] md:gap-12 md:px-8 md:pb-20 md:pt-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-vermilion/10 px-3 py-1 text-[0.8rem] font-semibold tracking-[0.12em] text-vermilion">
              <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-hidden /> 10 PLACES ONLY
            </p>
            <h1 className="title mt-4 text-[2.6rem] !leading-[1.08] md:text-[3.6rem]">
              Interior design,
              <br />
              <span className="text-vermilion">free.</span>
            </h1>
            <p className="mt-4 max-w-md text-[1.1rem] leading-relaxed text-navy/80">
              One room or every room: a kitchen, a bathroom, or the whole home. Offices, shops and cafés too.
            </p>
            <p className="mt-3 max-w-md text-[0.98rem] leading-relaxed text-navy/65">
              See your space in 3D before anything is built. Then one team takes you from design to builder to
              finished build, and stays with you after you move in.
            </p>
            <div className="mt-7 max-w-sm">
              <Apply />
            </div>
          </div>
          <figure className="relative">
            <img
              src="/images/portfolio/old-meets-new/08.jpg"
              alt="A warm living room with timber floors, designed by NAMI"
              width={1800}
              height={1200}
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-[0_20px_50px_-20px_rgba(30,58,92,0.35)]"
            />
            <figcaption className="mt-2 text-[0.8rem] text-navy/55">A real NAMI project in Sydney</figcaption>
          </figure>
        </div>
      </section>

      {/* How we propose: the 3D tour */}
      <section className="bg-cream pt-14 md:pt-20">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <Kicker>HOW WE PROPOSE</Kicker>
          <h2 className="title mt-3 text-[2rem] !leading-tight md:text-[2.6rem]">See your space before it&rsquo;s built</h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-navy/70">
            We turn your floor plan into a 3D model and walk you through it, room by room. No guessing from
            drawings. Scroll to try it.
          </p>
          <p className="mt-4 text-[0.9rem] text-navy/50" aria-hidden>
            ↓
          </p>
        </div>
        <Tour3D />
      </section>

      {/* One team */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <div className="fd-up max-w-xl">
          <Kicker>ONE TEAM, START TO FINISH</Kicker>
          <h2 className="title mt-3 text-[2rem] !leading-tight md:text-[2.6rem]">
            From the first sketch to life in your new space
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-navy/70">
            No handing you a drawing and walking away. Our staff take responsibility at every stage.
          </p>
        </div>
        <ol className="mt-10 grid gap-4 md:grid-cols-4">
          {team.map((s, k) => (
            <li
              key={s.n}
              className="fd-up rounded-2xl border border-navy/10 bg-white/60 p-5"
              style={{ transitionDelay: `${k * 90}ms` }}
            >
              <p className="title text-[1.6rem] text-vermilion">{s.n}</p>
              <p className="mt-2 text-[1.1rem] font-semibold">{s.t}</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-navy/70">{s.b}</p>
            </li>
          ))}
        </ol>
        <p className="fd-up mt-6 text-[0.9rem] text-navy/60">
          The design is free. If you go ahead with the build, we stay with you all the way.
        </p>
      </section>

      {/* The offer */}
      <section className="bg-navy text-paper">
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div className="fd-up">
            <p className="text-[0.75rem] font-semibold tracking-[0.22em] text-aqua">FREE, FOR 10 PLACES</p>
            <h2 className="title mt-3 text-[2rem] !leading-tight md:text-[2.6rem]">One room, or every room</h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-paper/75">
              Start with just the kitchen or bathroom, or let us design the whole place. Homes and workplaces alike.
            </p>
            <p className="mt-6 text-[0.8rem] font-semibold tracking-[0.15em] text-paper/60">HOMES</p>
            <div className="mt-2 flex flex-wrap gap-2 text-navy">
              {homes.map((h) => (
                <span key={h} className="fd-chip">{h}</span>
              ))}
            </div>
            <p className="mt-5 text-[0.8rem] font-semibold tracking-[0.15em] text-paper/60">WORKPLACES</p>
            <div className="mt-2 flex flex-wrap gap-2 text-navy">
              {work.map((h) => (
                <span key={h} className="fd-chip">{h}</span>
              ))}
            </div>
          </div>
          <div className="fd-up rounded-2xl bg-paper p-6 text-navy md:p-8">
            <p className="text-[0.8rem] font-semibold tracking-[0.15em] text-vermilion">WHAT YOU GET, FREE</p>
            <ul className="mt-3 divide-y divide-navy/10">
              {included.map((line) => (
                <li key={line} className="flex gap-3 py-3 text-[1.02rem]">
                  <span aria-hidden className="text-vermilion">✓</span>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.85rem] leading-relaxed text-navy/60">
              For homeowners, people planning to buy or build, and local businesses in Sydney. Design only:
              construction, materials and furniture are not included.
            </p>
            <div className="mt-6">
              <Apply />
            </div>
          </div>
        </div>
      </section>

      {/* Real projects */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <div className="fd-up">
          <Kicker>OUR WORK</Kicker>
          <h2 className="title mt-3 text-[2rem] !leading-tight md:text-[2.6rem]">Real NAMI projects in Sydney</h2>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {projects.map((p, k) => (
            <img
              key={p.src}
              src={p.src}
              alt={p.alt}
              loading="lazy"
              className="fd-up aspect-[4/3] w-full rounded-xl object-cover"
              style={{ transitionDelay: `${(k % 3) * 80}ms` }}
            />
          ))}
        </div>
        <p className="mt-5 text-[0.95rem]">
          <a href="/" className="underline underline-offset-4">See more on our website →</a>
        </p>
      </section>

      {/* Last call */}
      <section id="apply" className="bg-cream">
        <div className="mx-auto max-w-xl px-5 py-16 text-center md:py-24">
          <Kicker>10 PLACES ONLY</Kicker>
          <h2 className="title mt-3 text-[2.1rem] !leading-tight md:text-[2.7rem]">Let&rsquo;s design your space, free</h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-navy/70">
            Tell us a little about your home or workplace. It takes about 3 minutes.
          </p>
          <div className="mx-auto mt-7 max-w-sm">
            <Apply />
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-5xl border-t border-navy/15 px-5 pb-10 pt-7 text-[0.9rem] text-navy/75 md:px-8">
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

      <Effects />
    </main>
  );
}
