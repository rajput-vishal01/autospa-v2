"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SHIELD } from "../lib/data";

gsap.registerPlugin(ScrollTrigger);

const fvs = (wght: number, wdth = 100) => `'wght' ${Math.round(wght)}, 'wdth' ${wdth}`;
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
/** progress of `p` through [start, start + span], clamped to 0..1 */
const band = (p: number, start: number, span: number) => clamp01((p - start) / span);

/* ── Hero: the three verbs, each letter pulled toward the other end of the wght axis by the pointer ── */
const HERO_LINES = [
  { text: "CORRECT.", base: 900 },
  { text: "PROTECT.", base: 500 },
  { text: "PERFECT.", base: 100 },
];
const HERO_RADIUS = 320;
const HERO_LERP = 0.15;

export function HeroWords() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    const hero = root?.closest<HTMLElement>(".hero");
    if (!root || !hero || reducedMotion() || matchMedia("(pointer: coarse)").matches) return;
    const letters = [...root.querySelectorAll<HTMLSpanElement>("[data-base]")].map((el) => {
      const base = Number(el.dataset.base);
      return { el, base, far: base > 500 ? 100 : 900, cur: base };
    });
    const pointer = { x: 0, y: 0, inside: false };
    const onMove = (e: PointerEvent) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.inside = true; };
    const onLeave = () => { pointer.inside = false; };
    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    const tick = () => {
      for (const l of letters) {
        let target = l.base;
        if (pointer.inside) {
          const r = l.el.getBoundingClientRect();
          const d = Math.hypot(pointer.x - (r.left + r.width / 2), pointer.y - (r.top + r.height / 2));
          target = l.base + (l.far - l.base) * clamp01(1 - d / HERO_RADIUS);
        }
        l.cur += (target - l.cur) * HERO_LERP;
        l.el.style.fontVariationSettings = fvs(l.cur);
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <h1 ref={ref} className="hero-words" aria-label="Correct. Protect. Perfect.">
      {HERO_LINES.map((line) => (
        <span key={line.text} className={`hero-line${line.base === 500 ? " accent" : ""}`} aria-hidden>
          <span>
            {[...line.text].map((ch, i) => (
              <span key={i} className="ch" data-base={line.base} style={{ fontVariationSettings: fvs(line.base) }}>{ch}</span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}

/* ── Ribbons: service names drift in opposite directions, faster when the page scrolls faster ── */
const RIBBON_SPEED = 0.0022; // % of track per ms at rest
const MAX_BOOST = 3;

export function Ribbons({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    const rows = [...root.querySelectorAll<HTMLElement>(".marquee")];
    const offsets = rows.map((_, i) => (i % 2 ? -50 : 0));
    let velocity = 0;
    const st = ScrollTrigger.create({ onUpdate: (self) => { velocity = self.getVelocity(); } });
    const drift = (_t: number, dt: number) => {
      velocity *= 0.92;
      const boost = 1 + Math.min(Math.abs(velocity) / 1500, MAX_BOOST);
      rows.forEach((el, i) => {
        const dir = i % 2 ? 1 : -1;
        offsets[i] += dir * dt * RIBBON_SPEED * boost;
        if (offsets[i] <= -50) offsets[i] += 50;
        if (offsets[i] >= 0 && dir > 0) offsets[i] -= 50;
        el.style.transform = `translate3d(${offsets[i]}%,0,0)`;
      });
    };
    gsap.ticker.add(drift);
    return () => { gsap.ticker.remove(drift); st.kill(); };
  }, []);

  return (
    <div ref={ref} className="marquees" aria-hidden>
      {lines.map((line, i) => (
        <div key={i} className={`marquee${i % 2 ? " reverse" : ""}`}>
          <span>{line.repeat(4)}</span>
          <span>{line.repeat(4)}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Portal: the O of PROTECT swells until its stroke owns the screen; the paper develops to the bay ── */
const SHARDS = [
  { ch: "A", depth: "near", x: 8, y: 70 },
  { ch: "9H", depth: "mid", x: 70, y: 84 },
  { ch: "S", depth: "deep", x: 40, y: 96 },
  { ch: "U", depth: "mid", x: 20, y: 120 },
  { ch: "P", depth: "near", x: 80, y: 130 },
  { ch: "T", depth: "deep", x: 58, y: 110 },
  { ch: "K", depth: "deep", x: 88, y: 60 },
];
const SHARD_RISE = { near: 190, mid: 130, deep: 85 } as const;
const PORTAL_MAX_SCALE = 46;

export function Portal() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const glyph = root.querySelector<HTMLElement>(".portal-glyph")!;
    const hint = root.querySelector<HTMLElement>(".portal-hint")!;
    const inside = root.querySelector<HTMLElement>(".portal-inside")!;
    const shards = [...root.querySelectorAll<HTMLElement>(".shard")];

    if (reducedMotion()) {
      glyph.style.opacity = "0";
      inside.style.opacity = "1";
      return;
    }

    const drift = gsap.parseEase("power2.inOut");
    const state = { p: 0 };
    const render = () => {
      const p = state.p;
      const travel = band(p, 0.12, 0.6);
      const x = 30 * drift(band(travel, 0.1, 0.7));
      // exponential scale reads as constant speed toward the letter
      glyph.style.transform = `translate3d(${x}%,0,0) scale(${Math.pow(PORTAL_MAX_SCALE, travel)})`;
      // once the red stroke owns the screen, it fades down into the black bay
      glyph.style.opacity = String(1 - band(p, 0.62, 0.08));
      hint.style.opacity = String(1 - band(p, 0.35, 0.15));
      const settle = band(p, 0.66, 0.1);
      inside.style.opacity = String(settle);
      inside.style.transform = `translateY(${(1 - settle) * 22}px)`;
      const rise = band(p, 0.38, 0.62);
      shards.forEach((s, i) => {
        const depth = SHARD_RISE[s.dataset.depth as keyof typeof SHARD_RISE];
        s.style.transform = `translate3d(${(i % 2 ? 1 : -1) * rise * 7}vw,${-rise * depth}vh,0)`;
      });
    };
    const tween = gsap.to(state, {
      p: 1, ease: "none", onUpdate: render,
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: 0.6 },
    });
    render();
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  return (
    <section ref={ref} className="portal" aria-label="Under the clear coat">
      <div className="portal-stage">
        {/* ponytail: origin hand-tuned onto the inner edge of the O stroke so the bowl edge sweeps past; retune if glyph or weight changes */}
        <div className="portal-glyph" aria-hidden>O</div>
        <div className="shards" aria-hidden>
          {SHARDS.map((s) => (
            <span key={s.ch} className={`shard s-${s.depth}`} data-depth={s.depth} style={{ left: `${s.x}%`, top: `${s.y}%` }}>{s.ch}</span>
          ))}
        </div>
        <p className="mono portal-hint">SCROLL · GO UNDER THE CLEAR COAT</p>
        <div className="portal-inside">
          <span className="red-dot" />
          <p className="mono">YOU ARE NOW UNDER THE CLEAR COAT.</p>
          <p className="mono portal-depth">CLEAR COAT · 38–50 µm · WHAT WE POLISH, WE MEASURE FIRST</p>
        </div>
        <span className="portal-ghost" aria-hidden>O</span>
        <span className="mono portal-label">02 / UNDER THE CLEAR COAT</span>
      </div>
    </section>
  );
}

/* ── The standard: the manifesto lights one word at a time ── */
export function Standard({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null);
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const spans = [...root.querySelectorAll<HTMLSpanElement>(".w")];
    if (reducedMotion()) {
      spans.forEach((s) => s.classList.add("on"));
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root, start: "top 80%", end: "bottom 75%", scrub: 0.4,
        onUpdate: (self) => {
          const lit = Math.floor(band(self.progress, 0.05, 0.8) * spans.length);
          spans.forEach((s, i) => s.classList.toggle("on", i < lit));
        },
      });
      root.querySelectorAll(".arg-ghost").forEach((g, i) => {
        gsap.fromTo(g, { yPercent: i ? -60 : 80 }, {
          yPercent: i ? 80 : -90, ease: "none",
          scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="argument dark">
      <span className="arg-ghost g1" aria-hidden>9H</span>
      <span className="arg-ghost g2" aria-hidden>&amp;</span>
      <div className="rule-line"><span className="mono">03 / THE STANDARD</span></div>
      <p className="argument-text">
        {words.map((w, i) => <span key={i} className="w">{w} </span>)}
      </p>
    </section>
  );
}

/* ── Stage scrub: GLOSS walks the wght axis through the eight shop stages ── */
const STAGES = ["RAW", "WASH", "DECON", "CLAY", "1-STEP", "2-STEP", "3-STEP", "COAT"];
const REST_STAGE = 4;
const stageWeight = (i: number) => 100 + (i * 800) / (STAGES.length - 1);

export function StageScrub() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(REST_STAGE);

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    const word = root.querySelector<HTMLElement>(".scrub-word")!;
    const hud = root.querySelector<HTMLElement>(".scrub-readout")!;
    const tick = root.querySelector<HTMLElement>(".ruler b")!;
    const rise = gsap.parseEase("expo.out");
    const state = { p: 0 };
    const render = () => {
      const p = state.p;
      word.style.transform = `translateY(${(1 - rise(band(p, 0.06, 0.34))) * 115}%)`;
      hud.style.opacity = String(band(p, 0.3, 0.12));
      const walk = band(p, 0.44, 0.52);
      tick.style.left = `${walk * 100}%`;
      setStage(Math.round(walk * (STAGES.length - 1)));
    };
    hud.style.opacity = "0";
    const tween = gsap.to(state, {
      p: 1, ease: "none", onUpdate: render,
      scrollTrigger: { trigger: root, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
    });
    render();
    return () => { tween.scrollTrigger?.kill(); tween.kill(); };
  }, []);

  const wght = stageWeight(stage);

  return (
    <section ref={ref} className="scrub dark" aria-label="Correction stages">
      <div className="scrub-sticky">
        <span className="mono corner tl">04 / THE PROCESS</span>
        <span className="mono corner tr">THIN = RAW PAINT · BLACK = COATED</span>
        <div className="scrub-rules">
          <div className="rule-line"><span className="mono">BEFORE</span></div>
          <div className="scrub-mask">
            <div className="scrub-word" style={{ fontVariationSettings: fvs(wght) }}>GLOSS</div>
          </div>
          <div className="rule-line"><span className="mono">AFTER</span></div>
        </div>
        <div className="scrub-readout">
          <div className="ruler">
            {STAGES.map((n, i) => <i key={n} style={{ left: `${(i / (STAGES.length - 1)) * 100}%` }} />)}
            <b style={{ left: `${(REST_STAGE / (STAGES.length - 1)) * 100}%` }} />
          </div>
          <p className="mono readout">
            <span>STAGE {String(stage + 1).padStart(2, "0")} / {String(STAGES.length).padStart(2, "0")}</span>
            <span key={stage} className="red stamp">{STAGES[stage]}</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ── Shield configurator: the estimate tweens, and its weight tracks the protection term ── */
type Choice = { vehicle: number; term: number; correction: number };
const priceOf = (c: Choice) =>
  SHIELD.vehicles[c.vehicle].base + SHIELD.terms[c.term].add + SHIELD.correction[c.correction].add;
const termWeight = (term: number) => 300 + term * 200;
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-CA");

export function Configurator() {
  const [choice, setChoice] = useState<Choice>({ vehicle: 1, term: 1, correction: 0 });
  const priceRef = useRef<HTMLParagraphElement>(null);
  const shown = useRef({ n: priceOf({ vehicle: 1, term: 1, correction: 0 }), w: termWeight(1) });

  const pick = (key: keyof Choice, index: number) => {
    const next = { ...choice, [key]: index };
    setChoice(next);
    const el = priceRef.current;
    if (!el) return;
    gsap.to(shown.current, {
      n: priceOf(next), w: termWeight(next.term), duration: reducedMotion() ? 0 : 0.7, ease: "expo.out", overwrite: true,
      onUpdate: () => {
        el.textContent = money(shown.current.n);
        el.style.fontVariationSettings = fvs(shown.current.w);
      },
    });
  };

  const groups: Array<{ key: keyof Choice; label: string; options: string[] }> = [
    { key: "vehicle", label: "01 · VEHICLE", options: SHIELD.vehicles.map((v) => v.label) },
    { key: "term", label: "02 · COATING TERM", options: SHIELD.terms.map((t) => `${t.label} · ${t.name.toUpperCase()}`) },
    { key: "correction", label: "03 · CORRECTION", options: SHIELD.correction.map((c) => c.label) },
  ];
  const total = priceOf(choice);

  return (
    <section className="shield paper" id="shield">
      <header className="shield-head" data-reveal>
        <div className="rule-line"><span className="mono">05 / BUILD YOUR SHIELD</span></div>
        <h2 className="section-title">The quote is the price.</h2>
        <p className="section-lede">Choose a vehicle, a term and a correction stage. The number moves with you, and the one we quote after inspection is the one you pay.</p>
      </header>
      <div className="shield-grid">
        <div className="shield-controls" data-reveal>
          {groups.map((g) => (
            <div key={g.key} className="chip-group" role="radiogroup" aria-label={g.label}>
              <p className="mono chip-label">{g.label}</p>
              <div className="chips">
                {g.options.map((o, i) => (
                  <button
                    key={o}
                    role="radio"
                    aria-checked={choice[g.key] === i}
                    className={`chip mono${choice[g.key] === i ? " active" : ""}`}
                    onClick={() => pick(g.key, i)}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="shield-readout" data-reveal>
          <p className="mono">ESTIMATE · CAD · BEFORE TAX</p>
          <p ref={priceRef} className="shield-price" aria-live="polite" style={{ fontVariationSettings: fvs(termWeight(1)) }}>
            {money(total)}
          </p>
          <p className="mono shield-line">
            {SHIELD.vehicles[choice.vehicle].label} · {SHIELD.terms[choice.term].label} {SHIELD.terms[choice.term].name.toUpperCase()} · {SHIELD.correction[choice.correction].label}
          </p>
          <a href="/book" className="btn-outline btn-red mono">BOOK THE INSPECTION →</a>
        </div>
      </div>
    </section>
  );
}

/* ── Add-on grid: cells pop in, invert on hover and read out their price ── */
export function AddonGrid({ items }: { items: Array<{ name: string; price: string }> }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || reducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from(".addon", {
        autoAlpha: 0, scale: 0.7, duration: 0.5, ease: "back.out(1.6)",
        stagger: { each: 0.03, from: "random" },
        scrollTrigger: { trigger: root, start: "top 80%" },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="addon-grid">
      {items.map((a) => (
        <div key={a.name} className="addon" tabIndex={0}>
          <span className="addon-name">{a.name}</span>
          <span className="mono addon-price">{a.price}</span>
        </div>
      ))}
    </div>
  );
}

/* ── Work track: vertical scroll drives a pinned horizontal row; frames wipe in and parallax ── */
export function WorkTrack({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const pin = ref.current;
    const track = pin?.querySelector<HTMLElement>(".track");
    if (!pin || !track || reducedMotion()) return;
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - innerWidth);
      const slide = gsap.to(track, {
        x: () => -distance(), ease: "none",
        scrollTrigger: { trigger: pin, start: "top 14%", end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true },
      });
      pin.querySelectorAll<HTMLElement>(".card").forEach((card) => {
        gsap.fromTo(card.querySelector(".card-img"), { clipPath: "inset(0 0 0 30%)" }, {
          clipPath: "inset(0 0 0 0%)", duration: 1.1, ease: "expo.out",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 92%" },
        });
        gsap.fromTo(card.querySelector(".card-par"), { xPercent: -7 }, {
          xPercent: 0, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: slide, start: "left right", end: "right left", scrub: true },
        });
      });
    }, pin);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="h-pin">
      <div className="track">{children}</div>
    </div>
  );
}
