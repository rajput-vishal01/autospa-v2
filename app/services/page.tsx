import type { Metadata } from "next";
import Link from "next/link";
import { SheetHeader } from "../components/chrome";
import { AddonGrid } from "../components/sections";
import { Reveals } from "../components/site-motion";
import { ADDONS, COATINGS, CORRECTION, PACKAGES, SPECIALTY, TINT, VEHICLE_CLASSES } from "../lib/data";

export const metadata: Metadata = {
  title: "Detailing, Ceramic Coating & Tint Prices",
  description:
    "Detailing packages from $280, 9H+ ceramic coating from $999, paint correction, ceramic and nano-ceramic tint, truck and marine. Auto Spa Kelowna, Evans Ct.",
};

export default function Services() {
  return (
    <main>
      <Reveals />
      <SheetHeader
        index="01"
        label="SERVICES & PRICES"
        title="Every line item, priced."
        lede="Prices in CAD, by vehicle class. The fixed quote comes after we've seen the paint."
      />

      {/* packages */}
      <section className="sheet-section paper">
        <div className="rule-line"><span className="mono">02 / DETAILING</span></div>
        {PACKAGES.map((p, i) => (
          <article key={p.name} className="pkg-row" data-reveal>
            <div className="pkg-head">
              <p className="mono">{String(i + 1).padStart(2, "0")} / 03{p.popular ? <span className="red"> · MOST BOOKED</span> : null}</p>
              <h2 className="pkg-title">{p.name}</h2>
              <p className="pkg-blurb">{p.blurb}</p>
              <dl className="pkg-prices">
                {p.prices.map((n, j) => (
                  <div key={j}><dt className="mono">{VEHICLE_CLASSES[j]}</dt><dd>${n}</dd></div>
                ))}
              </dl>
            </div>
            <div className="pkg-lists">
              {(["interior", "exterior"] as const).map((side) => (
                <ul key={side}>
                  <li className="mono">{side.toUpperCase()}</li>
                  {p[side].map((item) => <li key={item}>{item}</li>)}
                </ul>
              ))}
            </div>
          </article>
        ))}
      </section>

      {/* coatings + correction */}
      <section className="sheet-section dark">
        <div className="rule-line"><span className="mono">03 / CERAMIC COATING · 9H+</span></div>
        <h2 className="section-title" data-reveal>Longer terms mean more layers, not a bigger sticker.</h2>
        <table className="ledger-table ledger-wide">
          <tbody>
            {COATINGS.map((c) => (
              <tr key={c.years} data-reveal>
                <th className="mono">{c.years} YEARS · {c.name.toUpperCase()}{c.popular ? <span className="red"> · MOST BOOKED</span> : null}</th>
                <td className="row-note">{c.note}</td>
                <td className="num">${c.from.toLocaleString("en-CA")}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mono foot-note">SEDAN / COUPE PRICE WITH 1-STEP POLISH INCLUDED. <Link href="/#shield" className="red">BUILD YOUR SHIELD →</Link></p>

        <div className="rule-line spaced"><span className="mono">04 / PAINT CORRECTION</span></div>
        <table className="ledger-table ledger-wide">
          <tbody>
            {CORRECTION.map((c) => (
              <tr key={c.step} data-reveal>
                <th className="mono">{c.step} · {c.name.toUpperCase()}</th>
                <td className="row-note">{c.note}</td>
                <td className="num small">{c.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* tint + specialty */}
      <section className="sheet-section paper">
        <div className="rule-line"><span className="mono">05 / WINDOW TINT</span></div>
        <div className="two-col">
          {TINT.map((t) => (
            <div key={t.name} className="spec-block" data-reveal>
              <p className="mono red">{t.tier}</p>
              <h3 className="spec-title">{t.name}</h3>
              <ul className="spec-list">{t.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mono foot-note">BC: FRONT SIDE GLASS MUST PASS 35% LIGHT. INSTALL 2–4 HOURS. WINDOWS UP FOR 3–4 DAYS.</p>

        <div className="rule-line spaced"><span className="mono">06 / TRUCK, MARINE, RV</span></div>
        <div className="three-col">
          {SPECIALTY.map((s) => (
            <div key={s.name} className="spec-block" data-reveal>
              <h3 className="spec-title">{s.name}</h3>
              <ul className="spec-list">{s.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* add-ons */}
      <section className="sheet-section dark">
        <div className="rule-line"><span className="mono">07 / ADD-ONS</span></div>
        <h2 className="section-title" data-reveal>Bolt on, or book alone.</h2>
        <AddonGrid items={ADDONS} />
      </section>
    </main>
  );
}
