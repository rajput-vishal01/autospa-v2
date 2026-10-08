import type { Metadata } from "next";
import { SheetHeader } from "../components/chrome";
import { Reveals } from "../components/site-motion";
import { CONTACT, HOURS } from "../lib/data";

export const metadata: Metadata = {
  title: "Book Online",
  description: "Book a detail, coating, correction or tint at Auto Spa Kelowna, 715 Evans Ct. Or call (236) 660-7227.",
};

export default function Book() {
  return (
    <main>
      <Reveals />
      <SheetHeader
        index="01"
        label="BOOK THE BAY"
        title="Pick a time. We'll read the paint."
        lede="Choose a slot below. We confirm by phone or email, and the fixed quote comes after inspection."
      />
      <section className="book-grid paper">
        <div className="book-frame" data-reveal>
          <iframe
            src={CONTACT.booking}
            title="Auto Spa Kelowna booking calendar"
            loading="lazy"
          />
          <p className="mono book-fallback">CALENDAR NOT LOADING? CALL <a href={CONTACT.tel} className="red">{CONTACT.phone}</a> · WE PICK UP 7AM–8PM</p>
        </div>
        <aside className="book-readings" data-reveal>
          <div className="rule-line"><span className="mono">02 / OR CALL</span></div>
          <a href={CONTACT.tel} className="book-phone">{CONTACT.phone}</a>
          <dl className="book-hours">
            {HOURS.map(([d, h]) => (
              <div key={d}><dt className="mono">{d}</dt><dd className="mono">{h}</dd></div>
            ))}
          </dl>
          <div className="rule-line"><span className="mono">03 / THE SHOP</span></div>
          <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer" className="book-address">{CONTACT.address}</a>
          <a href={`mailto:${CONTACT.email}`} className="mono link-quiet">{CONTACT.email}</a>
        </aside>
      </section>
    </main>
  );
}
