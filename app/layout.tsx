import type { Metadata } from "next";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { Footer, Nav, Wordmark } from "./components/chrome";
import { SiteMotion } from "./components/site-motion";
import { CONTACT } from "./lib/data";
import "./globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const mono = JetBrains_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://autospakelowna.ca"),
  title: {
    default: "Ceramic Coating & Auto Detailing Kelowna | Auto Spa Kelowna",
    template: "%s | Auto Spa Kelowna",
  },
  description:
    "Ceramic coating, paint correction, detailing and window tint in Kelowna. Measured before it's polished, quoted before it's booked. 715 Evans Ct.",
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "AutoDetailing",
  name: "Auto Spa Kelowna",
  url: "https://autospakelowna.ca",
  telephone: "+1-236-660-7227",
  email: CONTACT.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "715 Evans Ct",
    addressLocality: "Kelowna",
    addressRegion: "BC",
    postalCode: "V1X 6G4",
    addressCountry: "CA",
  },
  geo: { "@type": "GeoCoordinates", latitude: 49.8879, longitude: -119.544 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "20:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "16:00" },
  ],
  areaServed: ["Kelowna", "West Kelowna", "Lake Country", "Peachland", "Vernon"],
  sameAs: [CONTACT.instagram, CONTACT.maps],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <SiteMotion />
        <div className="veil" aria-hidden>
          <p className="veil-mark"><Wordmark /></p>
          <p className="mono">CORRECT · PROTECT · PERFECT</p>
        </div>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
