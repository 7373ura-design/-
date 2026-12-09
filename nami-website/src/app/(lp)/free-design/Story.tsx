"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { Apply, applyHref } from "./Apply";
import "./story.css";

/*
 * The scroll story, in illustrations: Nami (a little wave) runs in with a chair
 * and the empty room appears behind her; then the room is furnished one piece
 * at a time (lantern, sofa, table, plant), stamped "designed by NAMI", and two
 * shoji panels slide open on the FREE offer. Scroll position drives everything;
 * with reduced motion the finished room shows.
 */

const img = (n: string) => `/images/free-design/${n}.webp`;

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
  { at: 0, label: "Here comes Nami…", title: "An empty room. Just walls and a window." },
  { at: 0.17, label: "Step 1", title: "We start with soft light." },
  { at: 0.36, label: "Step 2", title: "Somewhere to sit and slow down." },
  { at: 0.53, label: "Step 3", title: "Natural timber, a cup of tea." },
  { at: 0.68, label: "Step 4", title: "A little green, a little life." },
  { at: 0.84, label: "Done!", title: "Calm, natural, yours. Designed for free." },
];

export function Story() {
  const story = useRef<HTMLDivElement>(null);
  const shoji = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const s = story.current, j = shoji.current;
    if (!s || !j) return;
    const q = (name: string) => document.querySelector<HTMLElement>(`[data-a="${name}"]`);
    const el = {
      runner: q("runner"), room: q("room"), lamp: q("lamp"), glow: q("glow"), sofa: q("sofa"), table: q("table"),
      plant: q("plant"), stamp: q("stamp"), jump: q("jump"), coast: q("coast"), hero: q("hero"),
      caps: s.querySelectorAll<HTMLElement>("[data-cap]"), dots: s.querySelectorAll<HTMLElement>("[data-dot]"),
    };
    const jl = q("left"), jr = q("right"), peek = q("peek");
    const letters = j.querySelectorAll<HTMLElement>("[data-letter]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const set = (e: HTMLElement | null, t: string, o?: number) => {
      if (!e) return;
      e.style.transform = t;
      if (o !== undefined) e.style.opacity = String(o);
    };

    function draw() {
      // First screen: the coast drifts up slower than the page.
      const y = window.scrollY;
      if (!reduce && y < window.innerHeight * 1.2) set(el.coast, `translateY(${y * -0.12}px) scale(1.04)`);

      const p = reduce ? 1 : progress(s!);

      // Nami runs across with the chair, bobbing with each step; the room opens behind her.
      const r = seg(p, 0, 0.16);
      const stepBob = Math.abs(Math.sin(r * Math.PI * 7));
      set(el.runner, `translateX(${-60 + 200 * r}%) translateY(${-14 * stepBob}%) scale(${1 + 0.06 * (1 - stepBob)}, ${1 - 0.06 * (1 - stepBob)}) rotate(${4 - 8 * stepBob}deg)`, r > 0 && r < 1 ? 1 : 0);
      if (el.room) el.room.style.clipPath = `inset(0 ${100 - 100 * easeInOut(seg(p, 0.01, 0.15))}% 0 0 round 1.25rem)`;

      // Lantern drops on its cord, stretches, bounces, then glows.
      const l = seg(p, 0.17, 0.3);
      const lsq = bump(l, 0.45, 0.75);
      set(el.lamp, `translateY(${(1 - easeOutBounce(l)) * -120}%) scale(${1 + 0.18 * lsq}, ${1 + 0.3 * bump(l, 0, 0.42) - 0.18 * lsq})`, l > 0 ? 1 : 0);
      const g = seg(p, 0.28, 0.34);
      set(el.glow, `scale(${0.3 + 0.7 * easeOutBack(g)})`, g);

      // Sofa falls, squashes flat on landing, springs back.
      const so = seg(p, 0.36, 0.5);
      const ssq = bump(so, 0.45, 0.8);
      set(el.sofa, `translateY(${(1 - easeOutBounce(so)) * -260}%) scale(${1 + 0.16 * ssq}, ${1 + 0.22 * bump(so, 0, 0.42) - 0.25 * ssq})`, so > 0 ? 1 : 0);

      // Table slides in from the side with a wobble.
      const t = seg(p, 0.53, 0.65);
      set(el.table, `translateX(${(1 - easeOutBack(t)) * 160}%) rotate(${(1 - easeOutElastic(t)) * 12}deg)`, t > 0 ? 1 : 0);

      // Plant grows up with a springy wobble.
      const pl = seg(p, 0.68, 0.8);
      set(el.plant, `scale(${0.7 + 0.3 * easeOutElastic(pl)}, ${easeOutElastic(pl)})`, pl > 0 ? 1 : 0);

      // The NAMI stamp thumps down and Nami jumps for joy.
      const st = seg(p, 0.84, 0.92);
      set(el.stamp, `scale(${2.6 - 1.6 * easeOutBounce(st)}) rotate(-10deg)`, st > 0 ? Math.min(1, st * 3) : 0);
      const jp = seg(p, 0.88, 1);
      set(el.jump, `translateY(${(1 - easeOutBack(jp)) * 80}%) scale(${0.6 + 0.4 * easeOutBack(jp)})`, jp > 0 ? 1 : 0);

      const i = steps.reduce((n, st2, k) => (p >= st2.at ? k : n), 0);
      el.caps.forEach((c, k) => c.classList.toggle("is-on", k === i));
      el.dots.forEach((d, k) => d.classList.toggle("is-on", k <= i));

      // Shoji: the panels slide apart, FREE pops up, Nami peeks in.
      const sp = reduce ? 1 : progress(j!);
      const open = easeInOut(seg(sp, 0.08, 0.55));
      set(jl, `translateX(${-102 * open}%)`);
      set(jr, `translateX(${102 * open}%)`);
      letters.forEach((e, k) => {
        const tt = seg(sp, 0.3 + k * 0.06, 0.5 + k * 0.06);
        set(e, `translateY(${(1 - easeOutBack(tt)) * 40}px) scale(${1 + 0.15 * bump(tt, 0.5, 1)}, ${easeOutBack(tt)})`, tt > 0 ? 1 : 0);
      });
      const pk = seg(sp, 0.55, 0.75);
      set(peek, `translateX(${(1 - easeOutBack(pk)) * 110}%) rotate(${(1 - pk) * 20}deg)`);

      // A slim Apply bar once the first screen has gone, hidden where the big button is.
      const jr2 = j!.getBoundingClientRect();
      const nearCta = jr2.top < window.innerHeight && jr2.bottom > 0;
      bar.current?.classList.toggle("is-on", y > window.innerHeight * 0.8 && !nearCta);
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
      <div ref={story} className="relative h-[560vh]">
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

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6">
            <div className="fd-room" role="img" aria-label="An empty room furnished step by step: a paper lantern, a linen sofa, a timber table and a plant">
              <div data-a="room" className="absolute inset-0 overflow-hidden rounded-[1.25rem] shadow-[0_10px_30px_rgba(30,58,92,0.15)]" style={{ clipPath: "inset(0 100% 0 0)" }}>
                <img src={img("room")} alt="" className="h-full w-full object-cover" />
                <div data-a="glow" className="fd-glow" style={{ opacity: 0 }} />
                <img data-a="lamp" src={img("lamp")} alt="" className="fd-piece left-[44%] top-0 w-[20%] origin-top" style={{ opacity: 0 }} />
                <img data-a="sofa" src={img("sofa")} alt="" className="fd-piece bottom-[14%] left-[22%] w-[62%] origin-bottom" style={{ opacity: 0 }} />
                <img data-a="table" src={img("table")} alt="" className="fd-piece bottom-[4%] left-[32%] w-[42%] origin-bottom" style={{ opacity: 0 }} />
                <img data-a="plant" src={img("plant")} alt="" className="fd-piece bottom-[15%] right-[2%] w-[17%] origin-bottom" style={{ opacity: 0 }} />
                <div data-a="stamp" className="fd-stamp" style={{ opacity: 0 }}>
                  <span className="block text-[1.05em] font-bold tracking-wide">NAMI</span>
                  <span className="block text-[0.5em] tracking-[0.18em]">DESIGNED</span>
                </div>
              </div>
              <img data-a="jump" src={img("nami-jump")} alt="" className="fd-piece -bottom-[6%] -left-[6%] z-10 w-[34%] origin-bottom" style={{ opacity: 0 }} />
              <img data-a="runner" src={img("nami-run")} alt="" className="fd-piece bottom-[2%] left-0 z-10 w-[30%] origin-bottom" style={{ opacity: 0 }} />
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
          <img data-a="peek" src={img("nami-wave")} alt="" className="pointer-events-none absolute bottom-[4%] right-[-2%] z-[1] w-[34%] max-w-[180px]" style={{ transform: "translateX(110%)" }} />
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
