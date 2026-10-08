import Link from "next/link";
import { AREAS, CONTACT, HOURS } from "../lib/data";

export function Wordmark() {
  return (
    <>
      <b>AUTO SPA</b> KELOWNA
    </>
  );
}

export function Nav() {
  return (
    <nav className="nav" aria-label="Main">
      <Link href="/" className="nav-mark"><Wordmark /></Link>
      <div className="nav-links mono">
        <Link href="/services">SERVICES</Link>
        <Link href="/#work">WORK</Link>
        <a href={CONTACT.tel} className="nav-phone">{CONTACT.phone}</a>
        <Link href="/book" className="btn-outline btn-red">BOOK THE BAY</Link>
      </div>
    </nav>
  );
}

function FooterWordmark() {
  // each letter carries its own wght so the pointer can pull weight along the name
  return (
    <>
      {[..."AUTO SPA"].map((c, i) =>
        c === " " ? " " : (
          <span key={i} className="fch" style={{ fontVariationSettings: `'wght' ${i < 4 ? 900 : 300}, 'wdth' 100` }}>{c}</span>
        ),
      )}
    </>
  );
}

export function Footer() {
  return (
    <>
      <div className="license paper mono">
        OPEN <span className="red">MON–FRI</span> 7AM–8PM · <span className="red">SAT</span> 10AM–4PM · SUN CLOSED · 715 EVANS CT, KELOWNA
      </div>
      <footer className="footer dark">
        <div className="rule-line"><span className="mono">09 / BOOK THE BAY</span></div>
        <div className="footer-mark">
          <p className="footer-word"><FooterWordmark /></p>
          <span className="footer-ghost" aria-hidden>0</span>
        </div>
        <div className="footer-cta">
          <Link href="/book" className="btn-outline btn-red mono">BOOK THE BAY →</Link>
          <a href={CONTACT.tel} className="btn-outline mono">CALL {CONTACT.phone}</a>
        </div>
        <div className="footer-cols">
          <dl className="footer-col">
            <dt className="mono">HOURS</dt>
            {HOURS.map(([d, h]) => (
              <dd key={d} className="mono"><span>{d}</span><span>{h}</span></dd>
            ))}
          </dl>
          <div className="footer-col">
            <p className="mono">SHOP</p>
            <a href={CONTACT.maps} target="_blank" rel="noopener noreferrer">{CONTACT.address}</a>
            <a href={CONTACT.tel}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">{CONTACT.handle}</a>
          </div>
          <div className="footer-col">
            <p className="mono">SERVING</p>
            <p>{AREAS.join(" · ")}</p>
          </div>
        </div>
        <div className="footnotes mono">
          <p>AUTO SPA KELOWNA · CERAMIC COATING, CORRECTION &amp; DETAILING · © {new Date().getFullYear()}</p>
          <p>ESTIMATES ARE A GUIDE. THE FIXED QUOTE COMES AFTER INSPECTION.</p>
          <p>PHOTOGRAPHY: UNSPLASH, INTERIM — TO BE REPLACED WITH SHOTS FROM THE EVANS CT BAY.</p>
          <p>NO COOKIES. NO TRACKING. JUST PAINT.</p>
        </div>
      </footer>
    </>
  );
}

/** Inner-page header: rule, index label, title, one line. */
export function SheetHeader({ index, label, title, lede }: { index: string; label: string; title: string; lede: string }) {
  return (
    <header className="sheet-header paper">
      <div className="rule-line hero-fade"><span className="mono"><i className="tick" />{index} / {label}</span></div>
      <h1 className="sheet-title" data-reveal>{title}</h1>
      <p className="section-lede" data-reveal>{lede}</p>
    </header>
  );
}
