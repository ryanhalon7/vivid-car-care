# Vivid Car Care: Website Rebuild

The single project doc: status, architecture, sitemap, client feedback and open items.
Two companion files stay separate because the Impeccable design tool reads them by name:
- [DESIGN.md](DESIGN.md): the design system (colors, type, components, do's and don'ts)
- [PRODUCT.md](PRODUCT.md): users, positioning, brand commitments, evidence rules

Session rules for Claude are in [CLAUDE.md](CLAUDE.md).

---

## 1. Overview

| | |
|---|---|
| Client | Vivid Car Care, current site https://vividcarcare.com/ (already on Shopify) |
| Reference | https://blacklinecarcare.com/, a competitor the client admires. Borrow its structure, not its copy, imagery or code |
| Goals | More conversions, sales and traffic. A more premium look. Performance kept or improved |
| Scope | Full redesign. Only the logo carries over |
| Started | 2026-12-05 |
| Direction | **B2 Monotone**, chosen 2026-12-05: black, white and graphite, with color only from product photos. B1 Electric Lime and B3 Carbon & Emerald stay swappable as Shopify color schemes. Explorations: [design-options.html](design-options.html), [design-options-b.html](design-options-b.html) |

### Repos and where things deploy

| Folder | What | Deploys to |
|---|---|---|
| `vivid-theme/` | The real Shopify OS 2.0 theme, its own git repo (github.com/ryanhalon7/vivid-theme) | `main` syncs through Shopify's GitHub integration to the **draft** theme "vivid-theme/main" on `y0efk5-av.myshopify.com`. It is not published yet; the public site still runs the old theme |
| `mockups/` (this repo, github.com/ryanhalon7/vivid-car-care) | Static HTML comps, 1:1 with the Liquid sections | Netlify client preview |
| `vivid-storefront/` | Reference only: the old theme and a product export CSV | nothing |

### Status (2026-12-13)

| Page | Mockup | Theme |
|---|---|---|
| Home | `homepage.html` (v2; v1 kept as `homepage-v1.html`) | `index.json` |
| Product | `product.html` (shown with Overhaul) | `product.json` |
| Collection | `collection.html` (shown with Shop All) | `collection.json` |
| Cart, search, blog, article, 404 | none | built |
| Kits | none | `product.kit` (what's in the kit + savings from `custom.kit_contents`) |
| Affiliates, Wholesale Application, Safety Data Sheets | `affiliates.html`, `wholesale-application.html`, `safety-data-sheets.html` | `page.affiliates`, `page.wholesale-application`, `page.sds` |
| Wholesale + 3 audience pages, Contact, Creator Resources, FAQ, About | built on the shared layouts in §4, no separate mockups | `page.wholesale`, `page.wholesale-audience`, `page.contact`, `page.creator-resources`, `page.faq`, `page.about` |

Product listings (collection grid, search, homepage lineup, "You might also like") use a white `scheme-light` with unboxed cards. This follows the client's "less boxy" feedback, applied 2026-12-13. Every other section stays black, and each section can switch scheme in the theme editor.

---

## 2. Theme architecture

### Foundation
- Custom OS 2.0 theme built from scratch. Dawn is a pattern reference only.
- JSON templates and sections everywhere, so every page can be rearranged in the theme editor.
- Vanilla JS only: small deferred custom elements (`<cart-drawer>`, `<collection-filters>`, `<resource-filter>`), loaded only by the sections that need them.
- Quality gate: `shopify theme check` must show 0 errors before merging to `main`. As of 2026-12-14 the only warning is main-product's Liquid complexity (121 vs a limit of 120).

### Design tokens → theme settings
- B1, B2 and B3, plus `scheme-light`, are Shopify **color schemes**. `theme.liquid` turns each one into a `.color-<id>` class that sets the `--color-*` variables. `snippets/scheme-class.liquid` applies a section's scheme and adds `scheme-light` on light backgrounds. Components use only these variables, never raw hex values.
- Fonts: Barlow Condensed (headings, uppercase) and Barlow (body), self-hosted as latin-subset woff2 in `assets/` (`snippets/fonts.liquid`, SIL OFL 1.1). The two above-the-fold faces are preloaded.
- Theme settings hold the free-shipping threshold ($85), announcement text, socials and cart behavior. The client edits these without code.

### Sections → data sources

| Section | Content | Data source |
|---|---|---|
| `announcement-bar`, `header` (+ mega menus) | messages; menu, featured product per mega menu, Gift Finder price chips | Navigation menus + product picker |
| `hero-slideshow` | slides: images (desktop and mobile), heading, text, 2 buttons | Theme editor |
| `brand-statement` | two-tone heading, text, stat blocks | Theme editor |
| `collection-tiles` | collection picker + optional image | Collections |
| `product-tabs` | tabs: label, collection, count | Collections (Best Sellers, Kits, Aerosols) |
| `gift-feature` | product, badge, gallery | Product + `custom.kit_contents` |
| `routine-steps`, `numbered-features`, `trust-row`, `gallery`, `newsletter` | blocks | Theme editor |
| `page-hero`, `cta-band`, `main-form`, `resource-list`, `faq` | content pages, see §4 | Theme editor + page metafields + metaobjects |
| Reviews (later) | app block | Reviews app (to pick) |
| `footer` | menus, socials, payment icons | Menus + theme settings |

### Data model

| Owner | Key | Type | Used for |
|---|---|---|---|
| Product | `custom.kit_contents` | list.product_reference | "What's in the kit" |
| Product | `custom.size`, `custom.badge` | single line text | "16 oz", "Best seller" on cards |
| Product | `custom.how_to_use` | rich text | PDP directions |
| Product | `custom.faqs` | FAQ entries | PDP FAQ |
| Product | `custom.sds_file` | file (PDF) | Safety Data Sheets page and PDP link |
| Product | `custom.short_title`, `custom.card_label` | single line text | Download card title and descriptor |
| Product | `reviews.rating`, `reviews.rating_count` | rating / integer | Stars (written by the reviews app) |
| Page | `custom.hero_heading`, `custom.hero_text`, `custom.hero_image` | text / rich text / image | Page hero on shared templates (the 3 wholesale audience pages) |
| Metaobject | `faq` | question, answer | FAQ page (`all_faqs`) and product pages |
| Product | `custom.highlights`, `custom.how_to_use` | list of single line text / multi-line text | Buy box checklist; directions text (how-to fallback) |
| Product | `custom.description_heading` | single line text | Heading above the description |
| Product | `custom.features` → metaobject `product_feature` (icon, title, text) | list | "Why … earns a spot" (feature-compare) |
| Product | `custom.surfaces` → `surface_card` (image, title, text, method); `custom.surfaces_lede` | list / text | "Where … works" (surface-cards) |
| Product | `custom.hotspots` → `label_hotspot` (title, text, x, y, side, direction); `custom.label_image` | list / file | "Read the label" (hot-spots) |
| Product | `custom.how_to_steps` → `how_to_step` (image, title, text); `custom.how_to_lede` | list / text | How-to step cards |
| Product | `custom.banner_heading`, `banner_text`, `banner_image`, `banner_link` (product ref), `banner_button_label` | text / file / product | Product banner (image-banner); shows only when `banner_heading` is set |
| Product | `custom.before_image`, `custom.after_image` | file | Before/after images in feature-compare |
| Product | `custom.sds_files` | list of files | Several SDS PDFs on one card (Odor Bomb's 4 scents) |

The product and kit templates have one metafield-driven instance of each section, hidden on Overhaul (`except_products`) and on any product without data. Overhaul keeps its block-built sections. Metaobject definitions need Storefronts access on.

### Conversion features
Ajax cart drawer re-rendered with the Section Rendering API · free-shipping progress bar · kit upsell with product recommendations as a fallback · predictive search · Search & Discovery filters · dynamic checkout buttons (Shop Pay, Apple Pay).

### Performance rules
- Images use `image_url` + `image_tag` with `widths` and `sizes`. The LCP image is eager with `fetchpriority: high`; everything else is lazy.
- Small `base.css`, plus CSS loaded per section. JS is deferred and per component, with no slider or animation libraries.
- Apps are added as app blocks or embeds only, each with a performance check first.
- Budgets: LCP under 2.5s on mobile, CLS under 0.1, Lighthouse performance 90+.
- Motion stays restrained: one hero entrance, hover lift and zoom gated to pointer devices, a single "dealt" moment per page, and everything static under `prefers-reduced-motion`.

### Mockup → Liquid porting rules
1. One `<section data-section="name">` per Liquid section file, with the same name.
2. Class names are the final theme class names. Shared pieces (card, price, button) become snippets.
3. CSS uses only the color-scheme variables. Each section's CSS block becomes `assets/section-<name>.css`.
4. Every editable piece sits where a setting or block will go. Product data is visibly sample data.
5. No markup that Liquid can't produce, and no layout that depends on a fixed number of blocks.
6. The taste and impeccable skills supply design rules and checks. Their starter-kit CSS and JS are never shipped.

Deliberate deviations from those skills' defaults: a dark page (the client chose B2, and it suits the category), the client-approved palette instead of a generated one, and no starter-kit code.

---

## 3. Sitemap and navigation

Shopify fixes the URL prefixes: `/collections`, `/products`, `/pages`, `/blogs`, `/policies`.

```
/                                              Home
├── SHOP (header)
│   ├── /collections/all                       Shop All
│   ├── /collections/best-sellers              Best Sellers (auto-sorted by sales)
│   ├── /collections/exterior                  Exterior
│   │   └── /collections/wheels-tires          Wheels & Tires (from the Exterior mega menu)
│   ├── /collections/interior                  Interior
│   ├── /collections/microfiber-tools          Microfiber ("Microfiber & Tools")
│   ├── /collections/kits                      Kits & Bundles
│   ├── /collections/gifts                     Gift Finder (under $25 / $50 / $100)
│   ├── /collections/aerosols                  Aerosols (homepage tab only)
│   └── /products/{handle}
├── LEARN (footer)
│   ├── /blogs/news                            How-To Guides (rename to /blogs/guides later, then update the footer)
│   ├── /blogs/news/tagged/video               Videos
│   ├── /pages/faq                             FAQ
│   └── /pages/safety-data-sheets              Safety Data Sheets (live)
├── BUSINESS (footer)
│   ├── /pages/wholesale                       Wholesale overview
│   │   ├── /pages/dealerships, /retail, /detailers   audience pages
│   │   └── /pages/wholesale-account-application      Apply for Wholesale (live)
│   ├── Wholesale Login                        B2B app portal
│   ├── /pages/affiliates                      Affiliates (live)
│   └── /pages/creator-resources               Creator Resources
├── SUPPORT (footer)
│   ├── /pages/contact                         Contact (live)
│   ├── Track Order                            order-status app or /account
│   ├── /policies/shipping-policy              Shipping (404 today)
│   └── /policies/refund-policy                Returns (404 today)
├── COMPANY (footer)
│   ├── /pages/about                           About Vivid
│   ├── /policies/privacy-policy, /terms-of-service
│   └── /pages/data-sharing-opt-out            (footer legal row)
└── Utility: /search · /cart · /account · 404
```

**Header:** Best Sellers · Exterior ▾ · Interior ▾ · Microfiber · Kits · Gift Finder ▾, plus Search, Account and Cart.
- Exterior mega menu: Wash (Foam Cannon Soap, Wash Mitts, Exterior Cleaner) · Wheels & Tires (Tire Dressing, Utility Brush, Non-Acid Cleaner) · Protect & Dry (Spray Wax & Detailers, Drying Towels, Clay Mitt) · feature tile.
- Interior mega menu: Clean (All-Purpose, Foam Cleaner, Carpet Spotter) · Refresh (Odor Bomb, Wafers, Matte Detailer) · Glass & Tools · feature tile.
- Gift Finder: price chips, gift sets (Holiday Box + 3 kits), stocking stuffers. It's seasonal, so swap it out after the holidays.
- Mega-menu links go to product pages or filtered collection URLs, so no extra collections are needed.
- The mobile drawer has the same six links, then Account (with Wholesale Login), Wholesale, Affiliates, Contact and Safety Data Sheets.

**Footer:** Brand (logo, tagline, socials) · Shop · Learn · Business · Support · Company columns, then a bottom row with copyright, payment icons and Data sharing opt-out.

### Catalog: 21 live products → collections
Build collections as **automated, tag-driven** collections (`cat:exterior`, `cat:wheels-tires`, …). Gift Finder and Best Sellers are rule-based. At the same time, clean up product types ("16 ounce bottles" is used as a type today) and strip the `migrated` and `TikTok Shop` tags.

| Product (handle) | Price | Ext | Wheels | Int | Micro/Tools | Kits | Aerosol |
|---|---|:-:|:-:|:-:|:-:|:-:|:-:|
| 16-oz-vcc-super-suds | $19.95 | ● | | | | | |
| 16oz-vcc-grime-2-prime-non-acid-exterior-cleaner | $19.95 | ● | ● | | | | |
| vivid-car-care-showtime-quick-detailer-16oz | $19.95 | ● | | | | | |
| ultra-shine-tire-dressing-16oz | $24.95 | ● | ● | | | | |
| vivid-car-care-overhaul-all-purpose-car-cleaner-16oz | $19.95 | ● | | ● | | | |
| high-gloss-detailer-aerosol | $14.95 | ● | | | | | ● |
| glass-cleaner-aerosol | $8.95 | | | ● | | | ● |
| carpet-spotter-aerosol | $12.95 | | | ● | | | ● |
| foam-cleaner-aerosol | $12.95 | | | ● | | | ● |
| matte-detailer-aerosol | $14.95 | | | ● | | | ● |
| vivid-car-care-odor-bomb-air-freshener-aerosol-for-cars | $9.95 | | | ● | | | ● |
| vivid-car-care-air-freshener-wafers-for-cars-60-count | $25.88 | | | ● | | | |
| vcc-microfiber-wash-mitt | $17.95 | ● | | | ● | | |
| vcc-twisted-loop-drying-towel | $34.99 | ● | | | ● | | |
| vivid-precision-clay-mitt | $35.00 | ● | | | ● | | |
| vivid-utility-brush | $17.49 | ● | ● | ● | ● | | |
| vivid-nylon-detail-brush-set-5-piece | $20.00 | | | ● | ● | | |
| essentials-kit-3-piece-exterior-car-care-bundle-16oz | $54.95 | | | | | ● | |
| reset-kit-3-piece-car-cleaning-finishing-bundle-16oz | $54.95 | | | | | ● | |
| full-vivid-detail-kit-5-piece-complete-car-care-bundle-16oz | $83.95 | | | | | ● | |
| the-vivid-holiday-detail-box | $64.99 | | | | | ● | |

### Current store (crawled 2026-12-06, pages checked 2026-12-13)
- Collections: `shop-all`, `frontpage`, two kit collections, `stocking-stuffer-mix-match`.
- Pages and their templates: `contact` (contact), `data-sharing-opt-out` (default), `safety-data-sheets` (sds), `wholesale-account-application` (wholesale-application), `affiliates` (affiliates).
- The blog `/blogs/news` has 0 posts. Privacy and terms are live; shipping and refund return 404.

### Redirects (301) before launch

| From | To |
|---|---|
| `/collections/shop-all` | `/collections/all` |
| `/collections/full-vivid-detail-kit-5-piece-complete-car-care-bundle` | `/products/full-vivid-detail-kit-5-piece-complete-car-care-bundle-16oz` |
| `/collections/essentials-kit-3-piece-exterior-car-care-bundle` | `/products/essentials-kit-3-piece-exterior-car-care-bundle-16oz` |
| `/collections/stocking-stuffer-mix-match` | `/collections/gifts` |
| Renamed or discontinued SKUs | the new handle, or the closest replacement or category |

Keep product handles wherever the name carries over, and check Shopify's existing redirect export first.

---

## 4. Content page layouts

A JSON template stores section content per *template*, not per page. Pages that differ only in text share one template and pull their text from page metafields. Pages that need their own blocks get separate template files built from the same sections.

| Layout | Structure | Templates → pages |
|---|---|---|
| 1 Program | `page-hero` → `trust-row` → `numbered-features` → `faq` → `cta-band` | `page.affiliates`; `page.wholesale` (overview); `page.wholesale-audience` (dealerships, retail, detailers, text from page metafields) |
| 2 Form | `page-hero` → `main-form` (field blocks, posted as `contact[Label]`; an app block replaces the form) | `page.contact`; `page.wholesale-application` |
| 3 Downloads | `page-hero` → `resource-list` → `cta-band` | `page.sds` (from product `custom.sds_file`; until any product has a PDF, it shows the page's own content); `page.creator-resources` (manual blocks) |
| 4 Text / legal | `main-page` reading column | `page.json` + Shopify policy pages |
| 5 FAQ | `page-hero` → `faq` (`all_faqs` from the metaobject) → `cta-band` | `page.faq` |
| 6 About | `image-banner` (h1) → `brand-statement` → `numbered-features` → `gallery` → `cta-band` | `page.about` |

Affiliate hero stats marked "Not confirmed yet" appear only in the theme editor until the client confirms them.

---

## 5. Client feedback round (received 2026-12-06)

> Would it be possible to put our actual logo on the header and on the free shipping carousel header. … I attached a video of a preview I saw on our Shopify admin account. I'm a big fan of these different graphics … Maybe not all of them … And would it be possible to go ahead and list all of our items from our Wix site to our new site … Lastly, how difficult is it to have a backend bulk buy/wholesale portal … having larger qtys not listed for sale on the front end, but having a link … to apply for our wholesale portal.

| # | Request | Plan | Effort | Needs |
|---|---|---|---|---|
| 1 | Real logo in the header and announcement bar | Swap it in, then check mobile header height and contrast. The bar takes a small mark, not the full wordmark | < 1 hr | SVG or transparent PNG, light and dark versions |
| 2 | 2–4 effects from the admin preview video | Prefer theme-native motion over custom JS, then check mobile performance. Candidates: scroll reveal, marquee band, hover image swap, animated cards | 2–6 hrs | The video wasn't readable; get a list or screenshots |
| 3 | Import every product from the Wix site | Wix CSV → Shopify CSV, imported as **drafts**. Review titles, handles, images, SEO and variants, then publish. Bulk sizes go to wholesale (#4). Add 301s for old Wix URLs that matter for SEO | Scales with item count | Wix export, item count. This is a scope increase (the plan assumed ~10 SKUs) |
| 4 | Wholesale portal with bulk quantities hidden from the storefront | Native B2B needs Plus, so use a wholesale app: hide bulk items, approve applicants by customer tag, show wholesale pricing after login. The application page already exists | 10–15 hrs (already quoted) | Pricing structure (tiered by quantity or by account), approval rules, tax-exempt handling, net terms |

Open for Ryan: is the Wix import in launch scope or phase 2, and do the extra products and effects change the quote?

---

## 6. Launch checklist (Shopify admin)

- [x] Pages created with templates assigned: Contact, Safety Data Sheets (`sds`), Wholesale Account Application (`wholesale-application`), Affiliates (`affiliates`)
- [x] Created **hidden**, with templates assigned (2026-12-13): Wholesale (`wholesale`), Dealerships / Retail & Distributors / Detailers (`wholesale-audience`), Creator Resources (`creator-resources`), FAQ (`faq`), About Vivid (`about`)
- [x] Those 7 pages made visible (2026-12-13) so they work in the draft preview. They are also reachable on the live site, shown in the old theme's plain page layout, though nothing links to them there
- [ ] Write the page body text for the 3 audience pages
- [x] Metafield definitions created (2026-12-13). Product: `kit_contents`, `kit_upgrades`, `setup_caption`, `sds_file`, `faqs`, `short_title`, `subtitle`, `card_label`, `size`, `badge`. Page: `hero_heading`, `hero_text`, `hero_image`. Not defined yet because their types are unconfirmed: `highlights`, `amazon_rank`, `tiktok_sold`
- [x] Metaobject definition `faq` (question, answer; readable by the storefront)
- [ ] Fill the page hero fields on the 3 audience pages
- [x] SDS PDFs linked (2026-12-15): `custom.sds_file` on the 5 bottles and 5 aerosols; `custom.sds_files` (new list-of-files definition) on Odor Bomb with its 4 scent sheets
- [ ] **On publish day, not before:** replace the SDS page body with `vivid-admin/sds-page-body.publish-day.html` (keeps the intro, the 10 Concentrate sheets and the help line; the other 19 sheets show as product cards in the new theme). The live theme shows only the page body, so trimming earlier would hide 19 sheets on the live site. The original is saved as `vivid-admin/sds-page-body.before.html`. Still needs the client's PDFs for the gallon formulas, Metal Polish and Wipe Out
- [x] FAQ entries: 24 in the `faq` metaobject (checked 2026-12-15), loaded with the product section content. The copy still needs client approval
- [x] Product section content loaded for 20 core products (4 bottles on 2026-12-14, 16 more on 2026-12-15, `vivid-admin/load_sections.py`): features, surfaces, how-to steps, FAQs and banners, each traced to the product's own copy. Hot-spots only on the 4 bottles. Super Suds also has before/after images. Skipped for thin copy: Odor Bomb, Air Freshener Wafers. Overhaul keeps its block-built sections. All of it needs client approval
- [ ] Hot-spot positions: the 4 bottles reuse Overhaul's marker positions (37/12, 58/33, 41/56, 45/79), which don't line up with their labels. Set real x/y per product, or add `custom.label_image`
- [ ] Seasonal content: the wash mitt, drying towel and Utility Brush banners link to the Holiday Box, and the Holiday Box has its own features and FAQ. Clear them when the release ends
- [ ] Optional: create product metafield `custom.kit_quantity_map` (JSON, keyed by product handle) when a kit holds 2 or more of an item. It replaces the position-based `custom.kit_quantities`
- [ ] Shipping and Refund policies (Settings → Policies)
- [x] Redirects: `/collections/shop-all` and the two old kit collections (they take effect only once those collections are removed). Not added: `stocking-stuffer-mix-match` → `/collections/gifts`, because `gifts` doesn't exist
- [x] Theme menus, footer and tiles now use the existing collections (2026-12-13): `best-sellers`, `exterior`, `interior`, `wheels-tires-trim`, `microfiber-towels`, `kits-bundles`, plus sub-collections in the mega menus. Gift Finder and "Gifts" still use `/collections/all` price filters, because there is no gifts collection
- [ ] **Collection data to fix in admin:** `best-sellers` is hand-tagged (`best-seller`) with 11 products, different from the homepage "Best sellers" tab. Bulk 1/5/55-gallon items appear in consumer collections (`exterior`, `car-soaps`, `wheel-tire-cleaners`, `tire-dressings`, `drying-aids-detail-sprays`, `interior-cleaners-dressings`, `bug-tar-solvent`, `all-purpose-cleaners-degreasers`); add a "not tagged bulk" condition or similar. `drying-towels` has 1 active product; the twisted-loop towel may be missing from `microfiber-towels`; `kits-bundles` includes a vacuum hose; `aerosols` includes a tan dye
- [x] **Collections (background, decided: use the existing ones).** The store already has ~50 automated collections (title and tag rules), including `best-sellers` (tag `best-seller`), `exterior`, `interior`, `wheels-tires-trim`, `kits-bundles`, `aerosols`, `bulk-chemicals` and many subcategories, covering products beyond the 21 in §3. The §3 plan (tag-driven `cat:*` collections, `kits`, `microfiber-tools`, `gifts`) would duplicate them.
- [x] Product metafields imported by CSV for the 23 core products (2026-12-14): short title, subtitle, highlights, card label, size, how to use, kit upgrades (5 bottles), kit contents and setup captions (4 kits). Definitions `custom.highlights` (list, single line text) and `custom.how_to_use` (multi-line text) were created first. CSV formats: a text list is one value per line in the cell; product references are handles joined by "; ". Verified on all 23 draft pages
- [ ] Kits: set the template to `product.kit` on the 4 kits. The admin template picker only lists templates in the published theme, so do this right after publishing (or by API). `kit_contents` is already filled
- [ ] Logo files in the header and announcement bar
- [ ] Publish the "vivid-theme/main" theme after client approval

---

## 7. Open questions

**For the client**
- Collection split: confirm Exterior / Interior / Wheels & Tires.
- Free shipping: the Full Detail Kit ($83.95) sits just under the $85 threshold. Reprice the kit, or drop the threshold to $75?
- Wholesale app and affiliate app choices; affiliate commission, tracking window and starter kit.
- Gift Finder after the holidays: swap it for Shop All, or keep a year-round Gifts collection?
- Who creates guides and videos? Does TikTok content get reposted?
- Real reviews and real stats (customers, average rating); email signup offer; satisfaction guarantee terms; kit savings %; anything made in the USA?
- Hero and lifestyle photography or video.

**Technical**
- Reviews app (Judge.me, Okendo or the current one); email platform (Shopify Email or Klaviyo); subscriptions (would need selling plans).
- Review the product pages and search in a browser. Automated requests to those URLs get rate-limited (HTTP 429), so the 2026-12-13 render check didn't cover them.

**Pre-review audit findings (2026-12-13)**
- Done: "Your Privacy Choices" footer link on every page; pause/play buttons on the hero slideshow and looping reels; per-scheme error color (`--color-error`).
- Done (round 3): pause/play button on the announcement bar; collection promo video reels show one control (an arrow marks the link).
- Done (2026-12-14, theme `7971220`):
  - Add-to-cart accessible names start with the visible label (WCAG 2.5.3).
  - Storefront labels in `main-product` and `video-reels` moved to locale strings. A few theme-editor-only sample labels stay in English.
  - Search results h2; blog empty state (copy needs client sign-off).
  - Card CSS loads only in sections that render cards; add-to-cart styles moved to the global `component-atc.css`.
  - Kit savings follow the selected variant (the `variant:change` event from `product.js`). Optional `custom.kit_quantities` (list.number_integer, same order as `kit_contents`) adds "2×" and correct totals.
  - main-product complexity warning cleared (`snippets/product-json.liquid`); theme check now shows no offenses.
  - Overhaul's "Made for people who notice" banner limited to Overhaul.
  - Product and kit templates gained metafield-driven `how-to-product` and `faq-product` sections. They render `custom.how_to_use` / `custom.faqs` on any non-Overhaul product, and nothing when those are empty. `custom.how_to_use` (rich text) may still need a definition.
  - Safety Data Sheets page (theme `ffe28ca`): once products have `custom.sds_file`, the page body still shows below the cards as "Other safety data sheets", so sheets that fit no single product stay listed. Optional `custom.sds_files` (list of files) gives one card several PDFs (Odor Bomb's 4 scents). After filling the files, trim the page body to the unmatched sheets.
  - gift-feature price, compare-at and saving follow the selected swatch. The section is not on any template right now.
- Done (2026-12-15, theme `01d8765`–`38be6d2`): kit quantities match by product handle (`custom.kit_quantity_map`, `snippets/kit-quantity.liquid`); the search heading no longer shows `&quot;`; reviews marked as samples render only in the theme editor; reel titles are escaped in the pause/play labels; surface cards and how-to steps without images show a type panel (mixed rows) or a numbered text list (no images); open hot-spot cards stay clear of the title at 990px and up, so the bottle now sits right of centre on desktop. Browser check at 390 and 1440 on 8 pages: no theme errors, overflow or broken images

**Admin changeset (2026-12-14)**
- Drafted from a read-only storefront crawl and kept locally, outside the public repo: kits, collections, Shop All, Gifts, product types and card labels, SDS mapping, redirects, plus draft copy (audience pages, FAQs, how-to) awaiting client approval.
- Store data changes need `shopify store auth --store y0efk5-av.myshopify.com` (a browser login) or manual admin work.
- Blocking client decisions: whether the 17 one-gallon products are consumer or wholesale-only (the draft homepage "Best sellers" tab shows the `best-sellers` collection, which is 11 gallon jugs); 1-gallon variants on Super Suds and Ultra Shine; Gifts holiday-only or year-round; the brush kit in Kits & Bundles; copy approval; shipping and refund policy text.
- Don't change or redirect `stocking-stuffer-mix-match` before Dec 25 (active promo).
- No SDS exists yet for the gallon formulas, Metal Polish or Wipe Out, so PRODUCT.md's "SDS for every product" isn't true yet.

**Health check of the draft theme (2026-12-14)**
- Theme check: 0 errors, 1 warning (main-product Liquid complexity 121/120). All 24 JSON files parse. Branches `content-pages` and `page-handle-fixes` are fully merged.
- 22 key URLs return 200 on the draft (404 page returns 404), including product and search pages. At 390px and 1440px: no horizontal overflow, one h1 per page, no broken images, no theme JS errors. Add to cart → drawer → free-shipping bar → upsell all work.
- **Bug:** `templates/product.json` `image-banner` ("Made for people who notice", Overhaul copy, "See the Reset Kit") isn't limited to Overhaul, so it shows on every product page. The other Overhaul sections use `only_products`; `image-banner` has no such setting.
- **Product pages beyond Overhaul are thin:** the rich sections are Overhaul-only, so other products get the buy box, description, reels, related items and the trust row. Scaling means filling `custom.how_to_use` / `custom.faqs` per product, or alternate product templates.
- **Shop All (`/collections/all`) shows 103 products sorted A–Z**, led by bulk and accessory items (truck brush, spigot, air blow gun). The homepage says "20 products in the lineup". Decide what Shop All should contain and its default sort (a collection with the handle `all` would allow both).
- Card labels show the product type "16 ounce bottles"; product type cleanup (§3) is still open.
- Confirmed the add-to-cart accessible-name issue: visible "Add to cart · $19.95" vs aria-label "Add Overhaul All-Purpose Cleaner to cart, $19.95".
