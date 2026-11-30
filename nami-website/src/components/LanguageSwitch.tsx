"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { langOfPath, localHref, stripLang } from "@/lib/lang";

const KEY = "nami-lang-spot";

/** The section at the top of the screen now, and how far down the screen its top is. */
function saveSpot() {
  try {
    // The first section visible near the top of the screen; if none, the one we are inside.
    let best: Element | null = null;
    let bestTop = 0;
    let above: Element | null = null;
    let aboveTop = -Infinity;
    document.querySelectorAll("#main [id]").forEach((el) => {
      const t = el.getBoundingClientRect().top;
      if (t >= 0 && t < window.innerHeight * 0.6 && (best === null || t < bestTop)) {
        best = el;
        bestTop = t;
      }
      if (t < 0 && t > aboveTop) {
        above = el;
        aboveTop = t;
      }
    });
    if (!best && above) {
      best = above;
      bestTop = aboveTop;
    }
    const spot = best ? { id: (best as Element).id, off: Math.round(bestTop) } : { id: "", off: 0 };
    sessionStorage.setItem(KEY, JSON.stringify({ ...spot, y: window.scrollY, t: Date.now() }));
  } catch {}
}

/** After switching language, bring the same section back to the same place on screen. */
function restoreSpot() {
  let s: { id: string; off: number; y: number; t: number } | null = null;
  try {
    s = JSON.parse(sessionStorage.getItem(KEY) || "null");
    sessionStorage.removeItem(KEY);
  } catch {}
  if (!s || Date.now() - s.t > 15000) return;
  const go = () => {
    const el = s!.id ? document.getElementById(s!.id) : null;
    const y = el ? el.getBoundingClientRect().top + window.scrollY - s!.off : s!.y;
    window.scrollTo({ top: Math.max(0, y), behavior: "instant" as ScrollBehavior });
  };
  requestAnimationFrame(go);
  [120, 400, 900].forEach((ms) => setTimeout(go, ms));
}

/** EN / 日本語 / 中文: links to the same page in the other language (English at "/", Japanese at "/ja"). Keeps your place on the page. */
export function LanguageSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname() || "/";
  const lang = langOfPath(pathname);
  const path = stripLang(pathname);
  useEffect(() => {
    restoreSpot();
  }, [pathname]);
  const btn =
    "label whitespace-nowrap px-0.5 py-1 !tracking-[0.04em] sm:px-1 sm:!tracking-[0.12em] text-navy/45 transition-colors hover:text-navy aria-[current=page]:text-navy aria-[current=page]:underline aria-[current=page]:decoration-vermilion aria-[current=page]:underline-offset-[6px]";
  return (
    <nav aria-label="Language / 言語" className={`inline-flex items-center gap-1 sm:gap-1.5 ${className}`}>
      <Link href={path} scroll={false} onClick={saveSpot} hrefLang="en-AU" lang="en" className={btn} aria-current={lang === "en" ? "page" : undefined}>
        EN
      </Link>
      <span aria-hidden className="text-navy/25">/</span>
      <Link href={localHref("ja", path)} scroll={false} onClick={saveSpot} hrefLang="ja" lang="ja" className={btn} aria-current={lang === "ja" ? "page" : undefined}>
        日本語
      </Link>
      <span aria-hidden className="text-navy/25">/</span>
      <Link href={localHref("zh", path)} scroll={false} onClick={saveSpot} hrefLang="zh-Hans" lang="zh-Hans" className={btn} aria-current={lang === "zh" ? "page" : undefined}>
        中文
      </Link>
    </nav>
  );
}
