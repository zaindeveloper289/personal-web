# Aurelia Clinic — Stitch Redesign

Static, mobile-first website rebuilt to match the Google Stitch export while preserving all existing content, routes, and functionality. No framework or build step — open `index.html` directly or upload this folder to Netlify, Vercel, or any static host. Hash routes (`#/`, `#/treatments`, `#/doctors`, `#/results`, `#/contact`) work on refresh and deep links without server rewrites.

A backup of the previous version is in `../aurelia-clinic-backup-pre-stitch/`.

## Run locally

```powershell
cd "aurelia-clinic"
py -m http.server 8000
```

Then open `http://localhost:8000`. You can also double-click `index.html` directly.

## Files
- `index.html` — sticky glass header, five `.page` views, reusable cards/sections, inline SVG icon sprite, 4-column footer, floating WhatsApp button
- `styles.css` — Stitch design tokens in `:root`, reusable components, scroll fade-in, responsive breakpoints
- `script.js` — `CLINIC` config, hash router, mobile drawer, treatment filters, FAQ accordion, before/after comparison sliders, WhatsApp booking, image fallbacks
- `favicon.svg` — dark-teal/gold "A" monogram favicon
- `images/` — 17 locally bundled Unsplash WebP photographs plus `images/stitch/` with the 14 optimized WebP conversions of the Stitch export photos

## Design system (tokens in `styles.css`)
- **Palette:** Warm Ivory `#FAF7F2`, White `#FFFFFF`, Deep/Emerald `#059669`, Dark Teal `#064E3B`, Soft Sand `#F5EFE6`, Warm Gold `#C8A24A`, WhatsApp Green `#25D366`
- **Typography:** Plus Jakarta Sans (display/headings), Inter (body/labels), Source Code Pro (phone/hours); 16px minimum body text
- **Layout:** 1200px max container, 8px spacing scale, 104–120px section spacing, 8/12/16/24px radii, 48px minimum tap targets
- **Elevation:** `0 8px 24px -4px rgba(15, 118, 110, 0.06)` cards, `0 12px 28px -4px rgba(8, 41, 20, 0.22)` floating button
- **Motion:** 0.45s ease-out hover transitions and subtle scroll fade-in; `prefers-reduced-motion` respected

## Pages
1. **Home (`#/`)** — full-bleed hero, asymmetric bento trust strip, 3 signature treatment cards, 2 before/after sliders, 3 specialist portraits, "Why Choose Us", featured testimonial + reviews, FAQ accordion, final booking banner
2. **Treatments (`#/treatments`)** — category filter tabs (All / Dental Care / Skin & Laser), 6 photo-led detailed cards with duration, starting price range, and WhatsApp booking
3. **Doctors & Clinic (`#/doctors`)** — 3 specialist profiles, "Our Approach", clinic standards, and a 2-image reception / consultation room gallery
4. **Results & FAQs (`#/results`)** — 3 interactive before/after comparison sliders and FAQ accordion
5. **Contact & Booking (`#/contact`)** — direct WhatsApp card, consultation request form, clinic photo, hours, phone, address/directions, and map placeholder

All "Book on WhatsApp" buttons link to `https://wa.me/[PHONE_NUMBER]` with the pre-filled message `Hello, I'd like to book an appointment.`

## Images
All photographs are local WebP files with `loading="lazy"` (hero uses `eager` + `fetchpriority="high"`), proper `alt` text, and rounded soft-sand frames. If an image ever fails to load, `script.js` inserts a clean clinic line-art placeholder — no broken-image icons. Replace any file in `images/` (keeping the filename) or update the `src` in `index.html`.

Note: doctor portraits and before/after comparisons are illustrative stock/Stitch photography, not actual Aurelia Clinic staff or patients — replace with real, consented photography before launch.

## Rename / update the clinic
Edit the `CLINIC` object at the top of `script.js`:

```js
const CLINIC = {
  name: "Aurelia Clinic",
  whatsappNumber: "923000000000", // digits only, country code included
  phoneDisplay: "+92 300 000 0000",
  location: "Gulberg, Lahore", // city/area shown in hero (editable)
  hours: "Mon–Sat, 11:00 AM – 9:00 PM",
  address: "123 Main Boulevard, Gulberg, Lahore",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=..."
};
```

The clinic name, phone, hours, address, directions link, page titles, and all WhatsApp deep links update automatically from this config. Static fallback links in `index.html` still use the default number if JavaScript is disabled.

## Content placeholders to replace
- **Phone & address**: update `CLINIC.whatsappNumber`, `phoneDisplay`, `address`, and `mapsUrl`; replace `.map-card` in `index.html` with an embedded Google Maps `<iframe>` if desired.
- **Doctor names, credentials & portraits**: edit the doctor card blocks, and replace `images/stitch/dr-*.webp`.
- **Before & after photos**: replace `images/stitch/smile-*.webp`, `images/stitch/skin-*.webp`, `images/aligners-after.webp`, and `images/whitening-consult.webp` with consented patient photographs.
- **Prices & durations**: sample PKR ranges and timings in `.detail-card` are placeholders — replace before launch.
- **Reviews**: sample Google review quotes on Home are placeholders — replace with verified reviews.
