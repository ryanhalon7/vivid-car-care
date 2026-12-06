# Shopify Architecture

The site will ship as a **custom-coded Shopify Online Store 2.0 theme**. Every design and mockup decision is made so it maps straight onto Liquid sections, blocks and theme settings, with nothing to re-think at build time.

---

## 1. Theme foundation

- **Custom OS 2.0 theme, built from scratch** with Shopify CLI (`shopify theme init` / `shopify theme dev`). Dawn is used as a reference for patterns, not as a base.
- **JSON templates + sections everywhere**, so every page (not just the homepage) can be rearranged in the theme editor.
- **No framework, no jQuery.** Vanilla JS as small custom elements (`<cart-drawer>`, `<product-card>`, `<predictive-search>`), loaded with `defer` and only on sections that need them.
- **Version control:** GitHub repo connected through the Shopify GitHub integration. `main` maps to the live theme, and feature branches go to development themes.
- **Quality gates:** Theme Check (`shopify theme check`) and Lighthouse budgets on every PR.

### Directory layout

```
theme/
  assets/          base.css, section-*.css, component-*.js, fonts (if self-hosted)
  config/          settings_schema.json (colors, type, cart, social), settings_data.json
  layout/          theme.liquid
  locales/         en.default.json (all UI strings, nothing hardcoded)
  sections/        one file per homepage section (see §3), header-group.json, footer-group.json
  snippets/        product-card, price, rating-stars, icon-*, button, image (responsive)
  templates/       index.json, product.json, collection.json, cart.json, page.*.json
  blocks/          theme blocks (reusable: text, button, image) for flexible sections
```

---

## 2. Design tokens → theme settings

- **Color schemes:** B1, B2 and B3 become **Shopify color schemes** (`color_scheme_group` in `settings_schema.json`). B2 Monotone is the default. Switching to Electric Lime or Carbon & Emerald later is a theme-editor change, not a rebuild. Each section also gets a `color_scheme` setting (for example, one lighter band).
- **CSS variables** are generated from settings in `theme.liquid`: `--color-bg`, `--color-surface`, `--color-border`, `--color-ink`, `--color-body`, `--color-muted`, `--color-accent`, `--color-on-accent`. Components only ever use variables, never raw hex values.
- **Fonts:** Barlow Condensed and Barlow. If Barlow is in Shopify's font library, we use `font_picker` settings; if not, we self-host subset WOFF2 files in `assets/` with `font-display: swap` and preload the heading weight. We confirm which at build start.
- **Theme settings** also hold the free-shipping threshold ($85), announcement text, social links and cart behavior. The client edits these, no code.

---

## 3. Homepage: section → Shopify mapping

Each mockup section becomes one Liquid section. Merchant-editable content becomes settings or blocks; product data comes from Shopify, never hardcoded.

| Mockup section | Liquid file | Settings / blocks | Data source |
|---|---|---|---|
| Announcement bar | `announcement-bar.liquid` (header group) | blocks: message (text, link); autoplay speed | Theme editor |
| Header + mega menu | `header.liquid` (header group) | menu picker, featured product (or image) per mega menu, price chips for Gift Finder | **Navigation menus** (`linklists`) + product picker |
| Hero slideshow (v2) | `hero-slideshow.liquid` | blocks: slide (image desktop + mobile, heading, text, 2 buttons, note); autoplay seconds | Theme editor |
| Brand statement (v2) | `brand-statement.liquid` | heading (two tones), text; blocks: stat (value, label) | Theme editor |
| Shop by category | `collection-tiles.liquid` | blocks: collection picker + optional image override | **Collections** |
| Product tabs (v2) | `product-tabs.liquid` | blocks: tab (label, collection picker, product count) | **Collections** (Best Sellers auto-sorted by sales; Kits; Aerosols) |
| Gift feature (v2) | `gift-feature.liquid` | product picker, badge text, gallery images | **Product** (variants drive the swatches) + metafield `custom.kit_contents` |
| Featured kit (v1) | `featured-product.liquid` | product picker | **Product** + metafield `custom.kit_contents` (list of product references) and savings computed in Liquid from compare-at price |
| The routine | `routine-steps.liquid` | blocks: step (heading, text, image, product picker) | Theme editor + products |
| Gallery (v2) | `gallery.liquid` | heading, link; blocks: image + link (or an Instagram feed app block) | Theme editor |
| Reviews (later) | `reviews.liquid` | app block, or metaobject list | **Reviews app** (Judge.me / Okendo; to pick) via app blocks |
| Trust row | `trust-row.liquid` | blocks: icon, title, text | Theme editor |
| Email signup | `newsletter.liquid` | heading, offer text | Shopify customer form, or **Klaviyo** if they use it |
| Footer | `footer.liquid` (footer group) | menu pickers, social links, payment icons | Menus + theme settings |

### Data model (metafields and metaobjects)

| Owner | Key | Type | Used for |
|---|---|---|---|
| Product | `custom.kit_contents` | list.product_reference | "What's in the kit" on kit cards and product pages |
| Product | `custom.size` | single_line_text | "16 oz" etc. on cards |
| Product | `custom.how_to_use` | rich_text | Product page directions |
| Product | `custom.badge` | single_line_text | "Best seller", "New" on cards |
| Product | `reviews.rating`, `reviews.rating_count` | rating / integer | Stars on cards (written by the reviews app) |
| Product | `custom.sds_file` | file_reference | Safety Data Sheet link per product |
| Metaobject | `faq` | question, answer | Product and support pages |

---

## 4. Conversion features (native Shopify)

- **Cart drawer:** Ajax Cart API (`/cart/add.js`, `/cart/change.js`), re-rendered with the **Section Rendering API**. There's no page reload, and add-to-cart works straight from product cards.
- **Free-shipping progress bar** in the cart drawer ("$12 away from free shipping"), driven by the theme setting. This is the main lever for order value.
- **Kit upsell** in the cart drawer, with Shopify **product recommendations** (`/recommendations/products`) as a fallback.
- **Predictive search** (`/search/suggest`) with product thumbnails and prices.
- **Collection filters** with the **Search & Discovery** app (by category, surface, product type).
- **Dynamic checkout buttons** (Shop Pay, Apple Pay) on product pages.

---

## 5. Performance rules

- **Images:** always `image_url` + `image_tag` with `widths` and `sizes`, so Shopify's CDN serves WebP/AVIF at the right size. Hero is `loading: 'eager'` + `fetchpriority: 'high'`, and everything else is lazy.
- **CSS:** small `base.css` plus per-section CSS loaded inside each section (`{{ 'section-hero.css' | asset_url | stylesheet_tag }}`), so the page only loads what it uses.
- **JS:** deferred, per component, no global bundle. No sliders or animation libraries; motion is CSS transitions plus a few lines of JS.
- **Apps:** as few as possible, and app blocks / app embeds only (no script injection into theme code). Each new app gets a performance check before it goes live.
- **Budgets:** LCP under 2.5s on mobile, CLS under 0.1, Lighthouse performance 90+ on the homepage.

---

## 6. How the mockup is built so it ports cleanly

The static mockup (`mockups/homepage.html`) follows these rules so turning it into Liquid is mostly a copy-and-replace job:

1. **One `<section>` per future Liquid file**, with the same name: `<section class="section-hero" data-section="hero">`.
2. **Class names = final theme class names.** Shared pieces (product card, price, stars, button) are written once as markup patterns that become `snippets/`.
3. **CSS uses only the color-scheme variables** from §2, in `base.css` plus one CSS block per section, mirroring `assets/`.
4. **Every editable piece is obvious:** headings, text, images and buttons sit where a section setting or block will go. Product data (names, prices, images) is clearly sample data that will come from Shopify objects.
5. **No markup Liquid can't produce.** No hardcoded product lists in places that will be collection-driven, and no layout that depends on a fixed number of items where merchants can add blocks.
6. **The taste and impeccable skills provide design guidance and the checks.** Their starter kit's CSS/JS is **not** shipped in the mockup, so the mockup code is our own theme-ready code from day one.

---

## 7. Open decisions

- [ ] Shopify plan and whether a development store or a dev theme on the live store is used
- [ ] Reviews app (Judge.me, Okendo, or another they already use)
- [ ] Email platform (Shopify Email vs. Klaviyo)
- [ ] Subscriptions? (Blackline offers them; would need a subscription app + selling plans in the product form)
- [ ] Export of current products, collections and redirects (keep existing URLs or add 301s for SEO)
