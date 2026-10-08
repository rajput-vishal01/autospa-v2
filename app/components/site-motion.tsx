"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

const INTERACTIVE = "a, button, input, [role='radio'], .addon";
const CURSOR_LERP = 0.2;

/**
 * Motion that lives for the whole visit (mounted once in the layout):
 * smooth scroll, the red proofing-dot cursor, the load veil and hero entrance,
 * and the footer wordmark whose weight follows the pointer.
 */
export function SiteMotion() {
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const cleanups: Array<() => void> = [];
    const has = (s: string) => document.querySelector(s) !== null;

    if (reduce) {
      document.querySelector(".veil")?.remove();
      return;
    }

    const lenis = new Lenis({ duration: 1.1, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    cleanups.push(() => { gsap.ticker.remove(raf); lenis.destroy(); });

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({ delay: 0.3 })
        .to(".veil", { yPercent: -100, duration: 0.95, ease: "power3.inOut" })
        .set(".veil", { display: "none" });
      if (has(".hero")) {
        intro
          .from(".reg-v", { scaleY: 0, duration: 1.1, ease: "expo.out" }, "-=0.5")
          .from(".reg-h", { scaleX: 0, duration: 1.1, ease: "expo.out" }, "<")
          .to(".reg-cross", { autoAlpha: 1, duration: 0.6 }, "<0.3")
          .from(".hero-line > span", { yPercent: 115, duration: 1.15, ease: "expo.out", stagger: 0.1 }, "-=0.8")
          .from(".hero-fade", { autoAlpha: 0, y: 20, duration: 0.9, ease: "expo.out", stagger: 0.08 }, "-=0.6")
          .from(".hero-photo", { autoAlpha: 0, duration: 1.4, ease: "power2.out" }, "-=0.9");
      }
      gsap.fromTo(".footer-ghost", { yPercent: 18 }, {
        yPercent: -8, ease: "none",
        scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true },
      });
    });
    cleanups.push(() => ctx.revert());

    const refresh = () => ScrollTrigger.refresh();
    addEventListener("load", refresh);
    cleanups.push(() => removeEventListener("load", refresh));

    if (coarse) return () => cleanups.forEach((c) => c());

    const cursor = document.querySelector<HTMLElement>(".cursor");
    const pos = { x: innerWidth / 2, y: innerHeight / 2 };
    const target = { ...pos };
    const marks = [...document.querySelectorAll<HTMLElement>(".footer-word .fch")];
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      cursor?.classList.add("on");
      const t = e.clientX / innerWidth;
      marks.forEach((ch, i) => {
        const d = Math.abs(i / (marks.length - 1) - t);
        const w = 140 + 760 * Math.pow(Math.max(0, 1 - d * 2.3), 1.4);
        ch.style.fontVariationSettings = `'wght' ${Math.round(w)}, 'wdth' 100`;
      });
    };
    const onOver = (e: PointerEvent) => {
      cursor?.classList.toggle("ring", !!(e.target as Element | null)?.closest?.(INTERACTIVE));
    };
    const follow = () => {
      pos.x += (target.x - pos.x) * CURSOR_LERP;
      pos.y += (target.y - pos.y) * CURSOR_LERP;
      if (cursor) cursor.style.transform = `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)`;
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    gsap.ticker.add(follow);
    cleanups.push(() => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      gsap.ticker.remove(follow);
    });

    return () => cleanups.forEach((c) => c());
  }, []);

  return <div className="cursor" aria-hidden />;
}

/** Once-only fade-rise for [data-reveal]; mount one per page so client navigation re-observes. */
export function Reveals() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.in)");
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      }),
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
