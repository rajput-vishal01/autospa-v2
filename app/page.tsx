import Image from "next/image";
import Link from "next/link";
import { Reveals } from "./components/site-motion";
import {
  AddonGrid, Configurator, HeroWords, Portal, Ribbons, StageScrub, Standard, WorkTrack,
} from "./components/sections";
import { ADDONS, PACKAGES, PHOTOS, READINGS, VEHICLE_CLASSES } from "./lib/data";

const STANDARD =
  "Most of the valley sells shine. We sell a reading. Every car is inspected under correction lighting and measured before a pad touches it, one vehicle in the bay at a time, then coated in a climate-controlled room and handed back with the warranty in writing. The quote is the price. The gloss is a number.";

const RIBBONS = [
  "Ceramic coating · Paint correction · Detailing · Window tint · PPF · Marine · ",
  "9H+ · 3–10 yr · Evans Ct · 500+ vehicles · 5.0 Google · One car at a time · ",
];

export default function Home() {
  return (
    <main>
      <Reveals />

      {/* 01 — HERO */}
      <section className="hero dark">
        <div className="hero-photo">
          <Image src={PHOTOS.hero} alt="" fill priority sizes="70vw" />
        </div>
        <span className="reg-v" aria-hidden />
        <span className="reg-h" aria-hidden />
        <span className="reg-cross" aria-hidden />
        <div className="hero-inner">
          <div className="rule-line eyebrow hero-fade">
            <span className="mono"><i className="tick" />01 / KELOWNA CERAMIC COATING &amp; DETAILING STUDIO</span>
          </div>
          <div className="hero-grid">
            <HeroWords />
            <dl className="stats mono hero-fade">
              {READINGS.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd className="red">{v}</dd></div>
              ))}
            </dl>
          </div>
          <div className="hero-foot hero-fade">
            <p className="hero-intro">
              Correction, coating and tint, measured before it&apos;s polished and quoted before it&apos;s booked.
              Move across the letters. That&apos;s the finish changing.
            </p>
            <div className="hero-cta">
              <Link href="/book" className="btn-outline btn-red mono">BOOK THE BAY →</Link>
              <Link href="#shield" className="mono link-quiet">BUILD YOUR SHIELD ↓</Link>
            </div>
          </div>
        </div>
        <Ribbons lines={RIBBONS} />
      </section>

      {/* 02 — UNDER THE CLEAR COAT */}
      <Portal />

      {/* 03 — THE STANDARD */}
      <Standard text={STANDARD} />

      {/* 04 — THE PROCESS */}
      <StageScrub />

      {/* 05 — BUILD YOUR SHIELD */}
      <Configurator />

      {/* 06 — THE LEDGER */}
      <section className="ledger dark" id="services">
        <div className="rule-line"><span className="mono">06 / THE LEDGER</span></div>
        <div className="ledger-grid">
          <div>
            <h2 className="section-title" data-reveal>Three details, three prices.</h2>
            <table className="ledger-table">
              <thead>
                <tr>
                  <th className="mono">PACKAGE</th>
                  {VEHICLE_CLASSES.map((c) => <th key={c} className="mono num">{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((p) => (
                  <tr key={p.name} data-reveal>
                    <th>
                      <span className="pkg-name">{p.name}</span>
                      <span className="mono pkg-kind">{p.kind}{p.popular ? <span className="red"> · MOST BOOKED</span> : null}</span>
                    </th>
                    {p.prices.map((n, i) => <td key={i} className="num">${n}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            <Link href="/services" className="mono link-quiet">EVERY LINE ITEM, EVERY TIER →</Link>
          </div>
          <div>
            <h2 className="section-title" data-reveal>Add to any detail.</h2>
            <AddonGrid items={ADDONS} />
          </div>
        </div>
      </section>

      {/* 07 — IN THE BAY */}
      <section className="gallery paper" id="work">
        <header className="gallery-head" data-reveal>
          <div className="rule-line"><span className="mono">07 / IN THE BAY</span></div>
          <h2 className="section-title">Shot under shop light, not retouched.</h2>
        </header>
        <div className="gallery-sub" data-reveal>
          <p className="gallery-caption">recent work, Evans Ct.</p>
          <p className="mono">SCROLL · {PHOTOS.work.length} VEHICLES</p>
        </div>
        <WorkTrack>
          {PHOTOS.work.map((g, i) => (
            <figure key={g.src} className="card">
              <div className="card-img" style={{ height: g.h }}>
                <div className="card-par">
                  <Image src={g.src} alt={g.alt} fill sizes="580px" draggable={false} />
                </div>
                <span className="mono card-num">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <figcaption className="mono">{g.caption}</figcaption>
            </figure>
          ))}
        </WorkTrack>
      </section>
    </main>
  );
}
