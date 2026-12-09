"use client";

import { useEffect, useRef } from "react";
import { applyHref } from "./Apply";

/** Reveal-on-view for `.fd-up`, and a slim Apply bar shown between the first screen and the final call to action. */
export function Effects() {
  const bar = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".fd-up").forEach((e) => io.observe(e));

    const end = document.getElementById("apply");
    const onScroll = () => {
      const r = end?.getBoundingClientRect();
      const nearEnd = r ? r.top < window.innerHeight : false;
      bar.current?.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.85 && !nearEnd);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a ref={bar} href={applyHref} data-form-link className="fd-bar">
      Apply for free design <span aria-hidden>→</span>
    </a>
  );
}
