# Homepage Mockup Plan

**Kind:** product (physical car-care products sold online, Shopify).
**Direction:** B2 Monotone (see [design-options-b.html](design-options-b.html)). B1 Electric Lime and B3 Carbon & Emerald are kept as alternate themes for later.
**Main action:** Add to cart / Shop the kits.
**Reference:** Blackline Car Care homepage. We borrow its structure and conversion patterns, not its copy, imagery or code.

---

## 1. Design tokens (B2)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0A0A` | Page background |
| `--surface` | `#141414` | Cards, panels, mega menu |
| `--surface-2` | `#1C1C1C` | Image wells, hover states |
| `--border` | `#2B2B2B` | Dividers, card edges |
| `--ink` | `#FFFFFF` | Headings, primary CTA fill |
| `--body` | `#D4D4D4` | Body text |
| `--muted` | `#999999` | Secondary text, strikethrough prices |
| `--on-accent` | `#0A0A0A` | Text on white CTAs and badges |

- **Type:** Barlow Condensed 600/700 uppercase for headings. Barlow 400/500/600 for body and UI.
- **Radius:** 4px buttons and cards, 2px badges.
- **Buttons:** primary is solid white with black text; secondary is a 1.5px white outline. One pair across the site.
- **Color rule:** the only color on the page comes from product photography. Hierarchy comes from size, weight and contrast, never hue.

---

## 2. Section plan (top to bottom)

How each section maps to Blackline, and why it's there for conversion.

| # | Section | Content | Blackline equivalent | Conversion job |
|---|---|---|---|---|
| 0 | **Announcement bar** | "Free shipping on orders $85+ · US only". Static, not rotating. | Two announcement bars | Removes the #1 cart objection up front |
| 1 | **Header (sticky)** | Logo · Shop All · Exterior · Interior · Microfiber · Kits · (Gift Guide, seasonal) · Search · Account · Cart with count | Mega-menu nav + "Trunk" | Lets shoppers jump straight to a category. Replaces today's 4-link nav |
| 1a | **Mega menu** | Exterior and Interior open a panel: sub-category links on the left, one featured product card on the right | Mega menus | Deep links + a featured upsell in the menu itself |
| 2 | **Hero** (1 screen) | Full-bleed photo of a black car mid-wash, foam or water beading. H1 names what's sold and who it's for. One hard fact (free shipping $85+). Primary CTA "Shop the Detail Kit", secondary "Shop all products". Enters once on load. | Holiday hero slider | One clear message and action. **No slider**: sliders hurt conversion and LCP |
| 3 | **Shop by category** | 4 photo tiles: Exterior · Interior · Microfiber · Kits. Photo zooms 1.02 on hover. | 5-tile category grid | Fast path for shoppers who know what they need |
| 4 | **Best sellers** | 4-up product grid: photo, name, rating stars, price (sale + strikethrough), "Add to cart" right on the card. "View all" link. | Best-seller carousels | Social proof by popularity + one-tap add to cart |
| 5 | **Featured kit** (1 screen) | Full Vivid Detail Kit: big product shot, what's in the box (5 items listed), "Save X% vs. buying separately", Add to cart | "Gift-Ready Detailing Kits" | Raises average order value: kits are the highest-ticket item |
| 6 | **The routine** (dealt moment) | Wash → Dry → Finish. Three steps, each a product (Super Suds, Twisted Loop Towel, Showtime). Photo-led moment: each step's photo develops in as you reach it | Detailing guide / product lines | Teaches beginners what to buy, in order. Cross-sells 3 products |
| 7 | **Reviews** | Real customer reviews (3-6) with star ratings and the product reviewed. Review count + average rating if we have them | "Why others choose Blackline" + "1M customers" | Trust. **Only real reviews and real numbers**: nothing invented |
| 8 | **Trust row** | Free shipping $85+ · Secure checkout · Satisfaction guarantee · (Made in USA, if true) | USP row | Removes final purchase hesitations |
| 9 | **Email signup** | Offer line (e.g. "10% off your first order", to confirm) + email field + button | Email offer signup | Captures visitors who aren't ready to buy yet |
| 10 | **Footer** | Columns: Shop · Support (Contact, Shipping, Returns, Safety Data Sheets) · Company (About, Privacy, Terms) · Socials (FB, IG, TikTok) · payment icons | Footer columns | Keeps Safety Data Sheets (current site has them in the main nav) |

**Mockup v1 note (2026-12-05):** Built at [mockups/homepage.html](mockups/homepage.html). We have no real reviews yet, so sections 7 and 8 became one **spec band** ("What's in the bottle", with real product specs) plus the trust row. A `reviews.liquid` app block slots in once real reviews exist. The email offer is "new drops and restock alerts" until a discount is confirmed.

**Mockup v2 (2026-12-05):** [mockups/homepage.html](mockups/homepage.html) (v1 kept at `homepage-v1.html`). Restructured closer to Blackline: rotating announcement bar, Gift Finder mega menu, two-slide hero (seasonal + evergreen), brand statement with stats strip, 5 photo category tiles, tabbed product carousels (Best sellers / Kits & gifts / Aerosols), Holiday Detail Box feature, routine, "Seen in the driveway" gallery, 4-up trust row. Motion follows Emil Kowalski's rules (custom easing, press feedback, hover gated to pointer devices, faster exits, reduced-motion fades). New Liquid sections to add to ARCHITECTURE.md §3: `hero-slideshow`, `brand-statement`, `product-tabs`, `gift-feature`, `gallery`, `trust-row`.

**Mobile (390px):** single column, full-width buttons, full-screen menu. The best-seller grid becomes 2-up. Optional sticky "Shop kits" bar on scroll. All tap targets 44px or larger.

---

## 3. Motion (restrained, premium)

- Hero enters once on load (headline, then CTA).
- Hover: cards lift 2px, photos zoom 1.02–1.03 inside their frame, buttons step on hover and press on click, link underlines draw in.
- One dealt moment: the routine section (#6).
- No carousels, no fade-in on every section, no parallax. Everything rests under `prefers-reduced-motion`.

---

## 4. Performance guardrails (must not regress vs. current site)

- Hero image as AVIF/WebP with explicit dimensions, preloaded (LCP). Everything below the fold is lazy-loaded.
- Only 2 font families (Barlow Condensed and Barlow), subset, `font-display: swap`.
- No slider libraries, no heavy JS. Target layout shift (CLS) under 0.1.
- Run `perf.mjs` and the layout checker on the mockup before review.

---

## 5. Deliverable and process

1. Static HTML mockup at `mockups/homepage.html` with the B2 tokens above, written as theme-ready code: one `<section>` per future Liquid section, final class names, color-scheme CSS variables. Porting rules: [ARCHITECTURE.md §6](ARCHITECTURE.md).
2. Desktop 1440 and mobile 390 screenshots for client review.
3. Checks: copy-lint, consistency/layout checker, perf, and the impeccable design hook.
4. Then port into the custom Shopify OS 2.0 theme. Each section's Liquid file, settings and data source are mapped in [ARCHITECTURE.md §3](ARCHITECTURE.md).

### Where we deviate from the skill defaults (on purpose)
- **Dark page.** The taste skill reserves dark pages for tech brands. The client chose B2, and dark suits the automotive/detailing category, so we keep it.
- **Client palette.** We use the client-approved B2 colors instead of a dealt palette (the skill's `start.mjs brand` path).
- **No starter kit code.** The skill's own CSS/JS kit isn't used in the mockup, so the code stays portable to Shopify. The skill still drives design rules and checks.

---

## 6. What we need from Vivid

- [ ] Logo files (SVG preferred), including a white version for the dark background
- [ ] Product photography. Until then, mockup uses clearly listed stand-in photos
- [ ] Hero/lifestyle photography or video (car being washed, beading, interior)
- [ ] Real reviews (exportable from Shopify reviews app?) and any real stats (customers served, average rating)
- [ ] Confirmed offers: email signup discount, satisfaction guarantee terms, kit savings %
- [ ] Is anything made in the USA?
- [ ] Final category structure (is Exterior / Interior / Microfiber / Kits right?)
