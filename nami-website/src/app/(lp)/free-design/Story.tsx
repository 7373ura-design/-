"use client";

import { useEffect, useRef } from "react";
import { Apply, applyHref } from "./Apply";
import "./story.css";

/*
 * The scroll story: a NAMI wave washes in, then an empty room is furnished
 * one piece at a time (light, timber floor and rug, sofa, plant and art) and
 * stamped "designed by NAMI". Then two shoji panels slide open on the offer.
 * Scroll position drives everything; with reduced motion the finished room shows.
 */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const bump = (t: number, a: number, b: number) => Math.sin(Math.PI * seg(t, a, b));
const easeOutBack = (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const easeOutElastic = (t: number) =>
  t === 0 || t === 1 ? t : 2 ** (-10 * t) * Math.sin((t * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1;
function easeOutBounce(t: number) {
  const n = 7.5625, d = 2.75;
  if (t < 1 / d) return n * t * t;
  if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
  if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
  return n * (t -= 2.625 / d) * t + 0.984375;
}

/** Scroll progress through a tall section whose stage sticks to the screen. */
function progress(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
}

const steps = [
  { at: 0, label: "Imagine…", title: "An empty room. Just walls and a window." },
  { at: 0.15, label: "Step 1", title: "We start with light." },
  { at: 0.33, label: "Step 2", title: "Then natural textures: timber and linen." },
  { at: 0.5, label: "Step 3", title: "Somewhere to sit and slow down." },
  { at: 0.67, label: "Step 4", title: "A little life, a little art." },
  { at: 0.85, label: "Done", title: "Calm, natural, yours. Designed for free." },
];

export function Story() {
  const story = useRef<HTMLDivElement>(null);
  const shoji = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const s = story.current, j = shoji.current;
    if (!s || !j) return;
    const q = (name: string) => s.querySelector<HTMLElement | SVGElement>(`[data-a="${name}"]`);
    const el = {
      wave: q("wave"), clip: s.querySelector<SVGRectElement>("#fd-reveal"), lamp: q("lamp"), glow: q("glow"),
      floor: q("floor"), rug: q("rug"), sofa: q("sofa"), plant: q("plant"), art: q("art"),
      stamp: q("stamp"), sparkle: q("sparkle"), mascot: q("mascot"), dots: s.querySelectorAll<HTMLElement>("[data-dot]"),
      caps: s.querySelectorAll<HTMLElement>("[data-cap]"),
    };
    const jl = j.querySelector<HTMLElement>("[data-a=left]"), jr = j.querySelector<HTMLElement>("[data-a=right]");
    const letters = j.querySelectorAll<HTMLElement>("[data-letter]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (e: Element | null, t: string, o?: number) => {
      if (!e) return;
      (e as HTMLElement).style.transform = t;
      if (o !== undefined) (e as HTMLElement).style.opacity = String(o);
    };

    function draw() {
      const p = reduce ? 1 : progress(s!);

      // The wave washes across and the room appears behind it.
      const w = seg(p, 0, 0.13);
      set(el.wave, `translateX(${-110 + 230 * easeInOut(w)}%)`, w > 0 && w < 1 ? 1 : 0);
      el.clip?.setAttribute("width", String(30 + 400 * easeInOut(seg(p, 0.01, 0.12))));

      // Light: the pendant drops on its cord, stretches, lands and bounces.
      const l = seg(p, 0.15, 0.27);
      const lsq = bump(l, 0.4, 0.75);
      set(el.lamp, `translateY(${(1 - easeOutBounce(l)) * -170}px) scale(${1 + 0.2 * lsq}, ${1 + 0.35 * bump(l, 0, 0.4) - 0.2 * lsq})`, l > 0 ? 1 : 0);
      set(el.glow, `scale(${0.4 + 0.6 * easeOutBack(seg(p, 0.26, 0.31))})`, seg(p, 0.26, 0.31));

      // Timber floor slides in, the linen rug unrolls.
      const f = seg(p, 0.33, 0.42);
      set(el.floor, `translateY(${(1 - easeOutBack(f)) * 60}px)`, f);
      const r = seg(p, 0.38, 0.48);
      set(el.rug, `scaleX(${easeOutElastic(r)})`, r > 0 ? 1 : 0);

      // Sofa: falls, squashes flat on landing, then springs back.
      const so = seg(p, 0.5, 0.63);
      const ssq = bump(so, 0.45, 0.8);
      set(el.sofa, `translateY(${(1 - easeOutBounce(so)) * -260}px) scale(${1 + 0.18 * ssq}, ${1 + 0.25 * bump(so, 0, 0.42) - 0.22 * ssq})`, so > 0 ? 1 : 0);

      // Plant grows with a wobble, the art swings onto its nail.
      const pl = seg(p, 0.67, 0.79);
      set(el.plant, `scale(${0.6 + 0.4 * easeOutElastic(pl)}, ${easeOutElastic(pl)})`, pl > 0 ? 1 : 0);
      const a = seg(p, 0.71, 0.83);
      set(el.art, `rotate(${(1 - easeOutElastic(a)) * -28}deg)`, a > 0 ? 1 : 0);

      // The NAMI stamp thumps down at the end.
      const st = seg(p, 0.86, 0.95);
      set(el.stamp, `scale(${2.4 - 1.4 * easeOutBounce(st)}) rotate(-10deg)`, st > 0 ? Math.min(1, st * 3) : 0);
      set(el.sparkle, `scale(${easeOutBack(seg(p, 0.9, 1))})`, seg(p, 0.9, 1));

      // The little wave rides along the bottom as you scroll.
      if (el.mascot) (el.mascot as HTMLElement).style.left = `${6 + p * 88}%`;

      const i = steps.reduce((n, st, k) => (p >= st.at ? k : n), 0);
      el.caps.forEach((c, k) => c.classList.toggle("is-on", k === i));
      el.dots.forEach((d, k) => d.classList.toggle("is-on", k <= i));

      // Shoji: the panels slide apart and FREE pops up behind them.
      const sp = reduce ? 1 : progress(j!);
      const open = easeInOut(seg(sp, 0.08, 0.55));
      set(jl, `translateX(${-102 * open}%)`);
      set(jr, `translateX(${102 * open}%)`);
      letters.forEach((e, k) => {
        const t = seg(sp, 0.3 + k * 0.06, 0.5 + k * 0.06);
        set(e, `translateY(${(1 - easeOutBack(t)) * 40}px) scale(${1 + 0.3 * bump(t, 0.5, 1) * 0.5}, ${easeOutBack(t)})`, t > 0 ? 1 : 0);
      });

      // A slim Apply bar once the first screen has gone, hidden where the big button is.
      const jr2 = j!.getBoundingClientRect();
      const nearCta = jr2.top < window.innerHeight && jr2.bottom > 0;
      bar.current?.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.8 && !nearCta);
    }

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.15 },
    );
    document.querySelectorAll(".fd-up").forEach((e) => io.observe(e));

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      {/* The room story */}
      <div ref={story} className="relative h-[520vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-cream">
          <div className="relative z-10 px-5 pt-5 text-center">
            <div className="flex justify-center gap-1.5" aria-hidden>
              {steps.map((st) => (
                <span key={st.label} data-dot className="fd-dot" />
              ))}
            </div>
            <div className="relative mx-auto mt-3 h-[4.6rem] max-w-md">
              {steps.map((st) => (
                <p key={st.label} data-cap className="fd-cap">
                  <span className="block text-[0.75rem] font-semibold tracking-[0.2em] text-vermilion uppercase">{st.label}</span>
                  <span className="title mt-1 block text-[1.45rem] !leading-snug">{st.title}</span>
                </p>
              ))}
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-3">
            <Room />
            {/* the NAMI wave that washes the room in */}
            <div data-a="wave" className="fd-sweep" aria-hidden>
              <svg viewBox="0 0 200 400" preserveAspectRatio="none" className="h-full w-full">
                <path d="M60 0 C110 40 20 80 70 120 C120 160 30 200 80 240 C130 280 40 320 90 360 C120 385 90 400 90 400 L0 400 L0 0Z" fill="#2a8bc0" />
                <path d="M40 0 C90 40 0 80 50 120 C100 160 10 200 60 240 C110 280 20 320 70 360 C100 385 70 400 70 400 L0 400 L0 0Z" fill="#75c9d5" />
              </svg>
            </div>
          </div>

          <div className="relative h-[6.5rem] px-3" aria-hidden>
            <div className="fd-track" />
            <div data-a="mascot" className="absolute top-1 left-[6%]">
              <Mascot />
            </div>
          </div>
        </div>
      </div>

      {/* Shoji reveal */}
      <div ref={shoji} className="relative h-[230vh]">
        <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden bg-paper">
          <div className="relative z-0 w-full max-w-md px-6 text-center">
            <p className="text-[0.8rem] font-semibold tracking-[0.25em] text-vermilion">10 PLACES ONLY</p>
            <p className="title mt-2 flex justify-center text-[6.5rem] !leading-none text-vermilion" aria-label="FREE">
              {"FREE".split("").map((c, k) => (
                <span key={k} data-letter className="fd-letter" aria-hidden>{c}</span>
              ))}
            </p>
            <p className="title mt-2 text-[1.7rem] !leading-tight">Interior design for homes &amp; workplaces</p>
            <p className="mt-2 text-[0.95rem] text-navy/70">Homes, shops, offices and cafés in Sydney</p>
            <div className="mt-7">
              <Apply />
            </div>
          </div>
          <div data-a="left" className="fd-shoji left-0" aria-hidden />
          <div data-a="right" className="fd-shoji right-0" aria-hidden />
        </div>
      </div>

      <a ref={bar} href={applyHref} data-form-link className="fd-bar">
        Apply now, it&rsquo;s free <span aria-hidden>→</span>
      </a>
    </>
  );
}

/** The room, drawn like a storybook page. Each piece is animated by Story. */
function Room() {
  const ink = "#1e3a5c";
  return (
    <svg viewBox="0 0 400 420" className="h-full max-h-[62svh] w-full max-w-[30rem]" role="img" aria-label="A room being furnished step by step">
      <defs>
        <clipPath id="fd-clip">
          <rect id="fd-reveal" x="-15" y="0" width="30" height="420" />
        </clipPath>
        <radialGradient id="fd-glow">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g clipPath="url(#fd-clip)" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* wall, window, bare floor */}
        <path d="M22 24 Q200 18 378 24 L380 282 L20 282 Z" fill="#f3ece1" />
        <path d="M20 282 L380 282 L398 404 L2 404 Z" fill="#efe6d6" />
        <g fill="#dff1f4">
          <rect x="48" y="62" width="112" height="128" rx="4" />
          <path d="M104 62 V190 M48 104 H160 M48 148 H160" fill="none" strokeWidth="2" />
          <circle cx="132" cy="86" r="10" fill="#ffd98a" strokeWidth="2" />
        </g>
        <path d="M44 196 H164" strokeWidth="4" />

        {/* light */}
        <g data-a="glow" style={{ transformBox: "fill-box", transformOrigin: "center", opacity: 0 }}>
          <circle cx="200" cy="120" r="95" fill="url(#fd-glow)" stroke="none" />
        </g>
        <g data-a="lamp" style={{ transformBox: "fill-box", transformOrigin: "50% 0%", opacity: 0 }}>
          <path d="M200 22 V92" strokeWidth="2" />
          <path d="M166 120 Q168 88 200 88 Q232 88 234 120 Z" fill="#e8553b" />
          <circle cx="200" cy="124" r="6" fill="#fff4d6" strokeWidth="2" />
        </g>

        {/* art: a little NAMI wave */}
        <g data-a="art" style={{ transformBox: "fill-box", transformOrigin: "50% 0%", opacity: 0 }}>
          <path d="M290 52 L270 74 M290 52 L310 74" strokeWidth="2" fill="none" />
          <rect x="250" y="74" width="96" height="76" rx="3" fill="#fcfbf8" />
          <path d="M262 132 C272 104 292 104 296 118 C299 128 288 130 286 122 C300 126 312 112 334 128" fill="none" stroke="#2a8bc0" strokeWidth="3.5" />
        </g>

        {/* timber floor */}
        <g data-a="floor" style={{ opacity: 0 }}>
          <path d="M20 282 L380 282 L398 404 L2 404 Z" fill="#d9ae7e" />
          <path d="M80 282 L66 404 M140 282 L132 404 M200 282 V404 M260 282 L268 404 M320 282 L334 404" strokeWidth="2" opacity="0.55" />
        </g>
        {/* linen rug */}
        <g data-a="rug" style={{ transformBox: "fill-box", transformOrigin: "center", opacity: 0 }}>
          <ellipse cx="200" cy="364" rx="150" ry="26" fill="#ebe6de" />
          <ellipse cx="200" cy="364" rx="118" ry="16" fill="none" strokeWidth="2" opacity="0.5" />
        </g>

        {/* sofa */}
        <g data-a="sofa" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", opacity: 0 }}>
          <path d="M120 352 V366 M280 352 V366" strokeWidth="4" />
          <rect x="112" y="250" width="176" height="62" rx="20" fill="#8fb3c4" />
          <rect x="96" y="296" width="208" height="58" rx="18" fill="#a9c6d3" />
          <rect x="84" y="276" width="36" height="78" rx="16" fill="#8fb3c4" />
          <rect x="280" y="276" width="36" height="78" rx="16" fill="#8fb3c4" />
          <rect x="134" y="262" width="54" height="40" rx="12" fill="#f3ece1" transform="rotate(-6 161 282)" />
          <rect x="214" y="262" width="54" height="40" rx="12" fill="#e8553b" transform="rotate(5 241 282)" />
        </g>

        {/* plant */}
        <g data-a="plant" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", opacity: 0 }}>
          <path d="M344 300 C330 262 318 250 304 246 C320 266 330 280 340 302" fill="#7a9a6a" />
          <path d="M348 300 C352 258 362 236 376 226 C372 254 362 278 354 302" fill="#8fae7c" />
          <path d="M346 300 C344 262 340 238 346 214 C356 240 354 270 350 302" fill="#6d8f5e" />
          <path d="M326 300 H370 L362 350 H334 Z" fill="#c9734f" />
        </g>

        {/* "designed by NAMI" stamp */}
        <g data-a="stamp" style={{ transformBox: "fill-box", transformOrigin: "center", opacity: 0 }}>
          <rect x="30" y="298" width="64" height="64" rx="6" fill="#e8553b" stroke="#b63f2a" />
          <text x="62" y="327" textAnchor="middle" fill="#fcfbf8" stroke="none" fontSize="17" fontWeight="700" fontFamily="serif">NAMI</text>
          <text x="62" y="347" textAnchor="middle" fill="#fcfbf8" stroke="none" fontSize="9" letterSpacing="1.5">DESIGNED</text>
        </g>
        <g data-a="sparkle" style={{ transformBox: "fill-box", transformOrigin: "center", opacity: 0 }} fill="#ffd98a" strokeWidth="2">
          <path d="M240 210 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z" />
          <path d="M70 230 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
          <path d="M360 180 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3z" />
        </g>
      </g>
      {/* the room frame stays sharp on top */}
      <path d="M22 24 Q200 18 378 24 L380 282 L398 404 L2 404 L20 282 Z" fill="none" stroke={ink} strokeWidth="3" strokeLinejoin="round" clipPath="url(#fd-clip)" />
    </svg>
  );
}

/** Nami, a small wave with a face, rides along the bottom of the story. */
function Mascot() {
  return (
    <div className="fd-mascot">
      <svg viewBox="0 0 64 48" className="h-11 w-14 -translate-x-1/2">
        <path
          d="M4 44 C2 22 18 6 36 6 C54 6 62 20 56 30 C51 38 40 36 40 28 C40 22 46 22 46 26 C50 18 42 14 36 15 C24 16 18 30 20 44 Z"
          fill="#2a8bc0" stroke="#1e3a5c" strokeWidth="2.5" strokeLinejoin="round"
        />
        <circle cx="22" cy="30" r="2.6" fill="#1e3a5c" />
        <circle cx="31" cy="27" r="2.6" fill="#1e3a5c" />
        <path d="M24 36 Q28 39 32 35" fill="none" stroke="#1e3a5c" strokeWidth="2" strokeLinecap="round" />
        <circle cx="17" cy="34" r="3" fill="#f3a597" opacity="0.8" />
        <circle cx="37" cy="31" r="3" fill="#f3a597" opacity="0.8" />
      </svg>
    </div>
  );
}
