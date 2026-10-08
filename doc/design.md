# Auto Spa Kelowna — Design

How the site looks and moves. Content lives in `brand.md`; this file is the contract every page and component is built against. Nothing is ported from the live site or the previous rebuild — both are reference for *what* to say, never for *how* it looks.

---

## 1. Concept: the inspection sheet

A detailer's inspection report, printed in reverse: white type on a black bay, hairline rules with tiny mono labels parked at their ends, readings written in the margins, and brand red for every mark of intent. Where the old sites *claim* gloss, this one *reads* it.

The one moving idea is **the variable axis as the process**. Archivo's weight axis stands in for the job itself: thin is raw paint, heavy is corrected and coated. The cursor, the scroll and the configurator all push the same axis. No other motion vocabulary is added — the previous rebuild was rejected for "no coherent animation", and this is the answer to that.

The narrative runs the way a car moves through the shop:

**arrive** (hero) → **go under the clear coat** (portal) → **hear the standard** (argument) → **watch the correction** (stage scrub) → **build the shield** (configurator) → **choose the service** (ledger) → **see it in the bay** (gallery) → **book the bay** (footer).

---

## 2. Tokens

The site is **black, white and red**. The sheet is printed in reverse: white ink on a black bay.

```css
--bg:       #0a0a0a;   /* the bay — default surface */
--bg-2:     #141414;   /* raised band — alternating sections */
--fg:       #f5f5f5;   /* all text */
--muted:    rgba(245,245,245,.62);
--red:      #c8102e;   /* brand red, kept from the live site — fills, glyphs, marks */
--red-text: #e8243c;   /* the same red lifted for small text on black */
--hair:     rgba(255,255,255,.14);   /* every rule */
--ease: cubic-bezier(0.16, 1, 0.3, 1);
--gutter: clamp(16px, 3vw, 40px);
```

- Two blacks only: `--bg` and `--bg-2`, alternating full-bleed. No third surface, no gradients except photo scrims and the nav fade, no shadows.
- **White carries the words, red carries the intent.** Red is allowed for: the primary CTA fill (`BOOK THE BAY`), the active configurator chip, the add-on hover fill, the middle hero line `PROTECT.`, the portal glyph, section index labels, readings, the cursor and ticks. Everything else is white or muted white.
- One red fill per viewport at most. Secondary actions are white outlines that fill white on hover.
- Photography is grayscale with slight contrast under a black scrim, always placeholder-credited until the shop supplies its own.
- Film grain overlay at 6% on everything.

## 3. Type

| Role | Face | Setting |
|---|---|---|
| Display, headings, prices, wordmark | **Archivo** variable (`wght` 100–900, `wdth` 62–125) | always via `font-variation-settings`, never `font-weight` steps |
| Chrome: labels, readings, captions, nav | **JetBrains Mono** | 11px, uppercase, `letter-spacing: .12em` |
| Body | Archivo | 16–18px, `wght` 450, max 34–40ch |
| Argument paragraph | Archivo | `clamp(24px, 3vw, 44px)`, `wght` 600, white on black |

- Weight contrast carries hierarchy: `AUTO SPA` at 900 next to `KELOWNA` at 300; `CORRECT.` heavy over `PERFECT.` light.
- Figures that compare (prices, readings) use `font-variant-numeric: tabular-nums`.
- Headings are sentence case. Mono chrome is uppercase. Nothing else is uppercase.

## 4. Structural language

- **Hairline rule + end label.** Every section opens on a 1px rule with a mono label at its right end (`02 / UNDER THE CLEAR COAT`).
- **Readings.** Stat pairs are written like instrument readings: `9H+ HARDNESS · 3–10 YR WARRANTY`. Numbers are decoration and proof at once.
- **Ledger rows.** Lists of services, prices and facts are hairline tables — mono label left, Archivo value right. No cards, no icons.
- **Registration marks.** A crosshair and a half-page hairline cross in the hero, drawn in on load, like a print sheet.
- **Self-aware footnotes.** Four mono footnotes in the footer state what is placeholder (photography, estimate formula) and that there's no tracking.
- Radius is 0 everywhere. Buttons are rectangles with a 1px border.

## 5. Signature interactions

Each drives a real font axis. Nothing is faked with scale.

1. **Cursor weight — hero.** `CORRECT.` sits at 900, `PERFECT.` at 100. Letters near the pointer swing toward the opposite extreme (radius ~320px, lerped). The copy invites it.
2. **Under the clear coat — portal.** A pinned scroll zooms into a red `O` until its stroke fills the screen red, then the red fades down into the black bay; fragments of the wordmark drift up already mid-flight; the line *YOU ARE NOW UNDER THE CLEAR COAT.* settles in with a red dot.
3. **Word lighting — argument.** The manifesto starts at 14% opacity and lights one word at a time with scroll.
4. **Stage scrub — process.** A giant `GLOSS` rises from a mask, then walks the weight axis in eight detents, each named for a shop stage (`RAW · WASH · DECON · CLAY · 1-STEP · 2-STEP · 3-STEP · COAT`). The name stamps in, a red tick slides along a ruler. Thin = raw paint, black = coated.
5. **Shield configurator.** Vehicle, term and correction are chips; the live estimate is set huge in tabular figures and its weight tracks the protection level. Changing a chip tweens the number and the axis together.
6. **In the bay — gallery.** Vertical scroll drives a pinned horizontal track; frames wipe in from the left and parallax inside their crops, each with a red index.
7. **Add-on grid.** Cells fill red on hover, the name swings heavy, a white corner tick appears, the price reads out.
8. **Footer wordmark.** Letter weight follows the pointer's x across `AUTO SPA`; a huge outlined `0` of the mileage drifts up behind.

Global: Lenis smooth scroll on the GSAP ticker; a red proofing-dot cursor that rings anything clickable; an ink veil lifts on load and the hero rows rise from a mask; service ribbons drift in opposite directions and speed up with scroll velocity.

## 6. Motion rules

- Axis first. If an effect doesn't move a font axis or reveal the sheet, it probably shouldn't exist.
- Outside the signature moments, reveals are one quiet fade-rise (14px, 0.9s, `--ease`), once.
- `prefers-reduced-motion`: no veil, no smooth scroll, no cursor; the portal is a cut to black; the scrub rests at `1-STEP`; every section shows its end state.
- Touch devices: no custom cursor and no proximity weight; everything else scrolls normally.

## 7. Pages

| Route | Sections |
|---|---|
| `/` | Hero · Under the clear coat · The standard · Stage scrub · Shield configurator · Service ledger (packages + add-on grid) · In the bay · Footer |
| `/services` | Sheet header · Packages ledger with vehicle-class columns and checklists · Coating terms · Correction stages · Tint films · Truck, marine, RV · Add-ons · Footer |
| `/book` | Sheet header · Booking calendar (LeadConnector embed) · Readings column: phone, hours, address, map link · Footer |

Nav: `AUTO SPA KELOWNA` wordmark left; `SERVICES · WORK · BOOK THE BAY` right; white on a blurred black bar with a hairline, `BOOK THE BAY` filled red.

## 8. Don'ts

- No rounded cards, pills, glows, gradient buttons, emoji, star rows, trust-badge marquees, "save $99 today" urgency.
- No colour outside black, white and brand red. No second red fill in the same viewport.
- No section that says two things. If a section needs a second idea, it's a second section or it's cut.
- No copy longer than the design can hold at the specified measure.
