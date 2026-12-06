# Sitemap and Navigation

**Status:** Draft v2 (2026-12-06). Merges a crawl of the current site with the project requirements: D2C plus a B2B wholesale portal, an affiliate program as the growth engine, and TikTok Shop. The header follows the homepage mockup ([mockups/homepage.html](mockups/homepage.html)). Every other page lives in the footer. Templates are in [ARCHITECTURE.md](ARCHITECTURE.md).

The platform is Shopify, so URL prefixes are fixed: `/collections`, `/products`, `/pages`, `/blogs`, `/policies`.

---

## 1. Sitemap

```
/                                        Home
│
├── SHOP (header)
│   ├── /collections/all                 Shop All
│   ├── /collections/best-sellers        Best Sellers        (auto-sorted by sales)
│   ├── /collections/exterior            Exterior
│   │   └── /collections/wheels-tires    Wheels & Tires      (linked from the Exterior mega menu)
│   ├── /collections/interior            Interior
│   ├── /collections/microfiber-tools    Microfiber          (nav label; collection title "Microfiber & Tools")
│   ├── /collections/kits                Kits & Bundles
│   ├── /collections/gifts               Gift Finder         (price filters: under $25 / $50 / $100)
│   ├── /collections/aerosols            Aerosols            (homepage product tab only, not in nav)
│   └── /products/{handle}               Product pages
│
├── LEARN (footer)
│   ├── /blogs/guides                    How-To Guides       (wash order, interior reset, maintenance)
│   ├── /blogs/guides/tagged/video       Videos              (TikTok and Reels embeds)
│   ├── /pages/faq                       FAQ
│   └── /pages/safety-data-sheets        Safety Data Sheets  (existing URL)
│
├── BUSINESS (footer)
│   ├── /pages/wholesale                 Wholesale (overview)
│   │   ├── /pages/dealerships           Dealerships
│   │   ├── /pages/retail                Retail & Distributors
│   │   ├── /pages/detailers             Detailers
│   │   └── /pages/wholesale-application Apply for Wholesale
│   ├── Wholesale Login                  B2B app portal (also in the account area)
│   ├── /pages/affiliates                Affiliates: how it works + apply (affiliate app sign-up)
│   └── /pages/creator-resources         Creator Resources   (assets, brand rules)
│
├── SUPPORT (footer)
│   ├── /pages/contact                   Contact             (existing URL)
│   ├── Track Order                      order-status app or /account
│   ├── /policies/shipping-policy        Shipping            (missing today)
│   └── /policies/refund-policy          Returns             (missing today)
│
├── COMPANY (footer)
│   ├── /pages/about                     About Vivid
│   ├── /policies/privacy-policy         Privacy             (existing URL)
│   ├── /policies/terms-of-service       Terms               (existing URL)
│   └── /pages/data-sharing-opt-out      Data sharing opt-out (existing URL, footer legal row)
│
└── Utility: /search · /cart (drawer + page) · /account · 404
```

---

## 2. Header navigation (as built in the mockup)

**Best Sellers · Exterior ▾ · Interior ▾ · Microfiber · Kits · Gift Finder ▾**, plus Search, Account and Cart.

| Item | Type | Contents |
|------|------|----------|
| Best Sellers | Link | `/collections/best-sellers` |
| Exterior | Mega menu | **Wash:** Foam Cannon Soap, Wash Mitts, Exterior Cleaner · **Wheels & Tires:** Tire Dressing, Utility Brush, Non-Acid Cleaner (title links to `/collections/wheels-tires`) · **Protect & Dry:** Spray Wax & Detailers, Drying Towels, Clay Mitt · feature tile |
| Interior | Mega menu | **Clean:** All-Purpose Cleaner, Foam Cleaner, Carpet Spotter · **Refresh:** Odor Bomb, Air Freshener Wafers, Matte Detailer · **Glass & Tools:** Glass Cleaner, Microfiber, Utility Brush · feature tile |
| Microfiber | Link | `/collections/microfiber-tools` |
| Kits | Link | `/collections/kits` |
| Gift Finder | Mega menu | **Shop by price:** Under $25 / $50 / $100 chips · **Gift sets:** Holiday Box + the 3 kits · **Stocking stuffers** · feature tile. Seasonal: swap it for "Shop All" or "Learn" after the holidays |

Mega-menu links go to product pages or filtered collection URLs, so no extra collections are needed for each sub-item.

**Mobile drawer:** the same six links, then a secondary list: Account (with Wholesale Login), Wholesale, Affiliates, Contact, Safety Data Sheets. This is built in the mockup.

**Announcement bar:** rotate free-shipping messaging with an affiliate CTA ("Earn with Vivid: join the affiliate program").

---

## 3. Footer

| Brand | Shop | Learn | Business | Support | Company |
|-------|------|-------|----------|---------|---------|
| Logo, tagline, socials (TikTok, IG, FB) | Best Sellers · Exterior · Interior · Wheels & Tires · Microfiber · Kits · Shop All | How-To Guides · Videos · FAQ · Safety Data Sheets | Wholesale · Apply for Wholesale · Wholesale Login · Affiliates · Creator Resources | Contact · Track Order · Shipping · Returns | About Vivid · Privacy · Terms |

Plus an email signup row, and a bottom row with copyright, payment icons and Data sharing opt-out.

This is built in the mockup (2026-12-06). The grid has 5 link columns at desktop and tablet widths. The email signup sits in its own homepage section just above the footer.

---

## 4. Key pages, ranked by impact

| # | Page | Template | Why it matters |
|---|------|----------|----------------|
| 1 | Home | `index.json` | Mockup in progress |
| 2 | Product | `product.json` + `product.kit.json` | This is where people buy. Kits show "what's in the kit" (`custom.kit_contents`) and the savings |
| 3 | Collection | `collection.json` | One template for every category, with Search & Discovery filters |
| 4 | Cart drawer | section | Add to cart from anywhere, with a free-shipping progress bar |
| 5 | Affiliates | `page.affiliates.json` | The growth engine: how it works, commission, apply CTA |
| 6 | Wholesale + 3 audience pages | `page.wholesale.json` (one template, content per audience) | B2B lead generation that feeds the application form |
| 7 | Shipping / Returns | Shopify policies | Missing today. They build trust and Merchant Center needs them |
| 8 | Guides + FAQ | `blog.json`, `article.json`, `page.faq.json` | SEO and pre-purchase questions. FAQ uses the `faq` metaobject |
| 9 | About | `page.about.json` | The brand story behind the premium look |
| 10 | Safety Data Sheets, Contact | `page.sds.json`, `page.contact.json` | Compliance and support |

---

## 5. Product → collection map (proposed)

The crawl found **21 live products**: 16 oz bottles, aerosols, accessories, air fresheners and kits. The client has added products since the original 10-SKU list, so these 21 are the current catalog.

| Product (current handle) | Price | Ext | Wheels | Int | Micro/Tools | Kits | Aerosol |
|------------------|-------|:-:|:-:|:-:|:-:|:-:|:-:|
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

Build these as **automated collections driven by tags** (`cat:exterior`, `cat:wheels-tires` and so on) so new products sort themselves. Gift Finder and Best Sellers are rule-based (price, sales). At the same time, clean up product types (today "16 ounce bottles" is used as a type) and strip the `migrated` and `TikTok Shop` tags.

---

## 6. Current site (crawled 2026-12-06)

Source: `vividcarcare.com/sitemap.xml`, `/products.json` and the homepage links. The store is already on Shopify, so handles carry over to the new theme. The site rate-limited the crawl partway through, so I couldn't read which products each collection holds.

| Type | URLs |
|------|------|
| Products (21) | listed in §5 |
| Collections (5) | `shop-all`, `frontpage`, `full-vivid-detail-kit-5-piece-complete-car-care-bundle`, `essentials-kit-3-piece-exterior-car-care-bundle`, `stocking-stuffer-mix-match` |
| Pages (3) | `contact`, `safety-data-sheets`, `data-sharing-opt-out` |
| Blog | `/blogs/news` (0 posts) |
| Policies | privacy and terms are live. **Shipping and refund return 404** |

The current nav has 4 links: Home · Shop All · Contact · Safety Data Sheets.

---

## 7. Redirects (301)

| From | To |
|------|----|
| `/collections/shop-all` | `/collections/all` |
| `/collections/full-vivid-detail-kit-5-piece-complete-car-care-bundle` | `/products/full-vivid-detail-kit-5-piece-complete-car-care-bundle-16oz` |
| `/collections/essentials-kit-3-piece-exterior-car-care-bundle` | `/products/essentials-kit-3-piece-exterior-car-care-bundle-16oz` |
| `/collections/stocking-stuffer-mix-match` | `/collections/gifts` |
| `/blogs/news` | `/blogs/guides` |
| Any renamed SKU (for example Overhaul, which currently shows two names) | its new handle |
| Any discontinued SKU | the closest replacement or its category |

Keep product handles wherever the name carries over. Check Shopify's existing redirect export before launch ([ARCHITECTURE.md §7](ARCHITECTURE.md)).

---

## 8. Open questions for the client

1. **Collection fit:** confirm the Exterior / Interior / Wheels & Tires split in §5.
2. **Free shipping:** the Full Detail Kit ($83.95) is just under the $85 threshold. Should we reprice the kit or drop the threshold to $75?
3. **Wholesale:** which B2B app (Shopify B2B on Plus, or a third-party app)? This decides how Wholesale Login and the application form work.
4. **Affiliates:** which affiliate app? Also, what commission and what perks go on the landing page?
5. **Gift Finder:** after the holidays, swap it for Shop All, or keep a year-round Gifts collection?
6. **Guides and videos:** who creates the content, and does TikTok content get reposted?
7. **SDS:** is there a PDF for every chemical product? (They could live in a product metafield and show on product pages too.)
