---
version: 1
slug: "mockups-collection-html"
primary_target: "mockups/collection.html"
related_targets: []
---

# Collection page: Shop All (mockups/collection.html)

Scope: collection template (`templates/collection.json`), shown with Shop All (20 products with real media). Mode: Persuade, with Operate discipline in the toolbar (the visitor narrows, compares and adds to cart). Extends the B2 Monotone world from the homepage and PDP. DESIGN.md did not exist before this build; the finish step documents the B2 Monotone world from the shipped pages.

Audience/job: a phone-first home detailer arriving from TikTok, the nav or search, who needs to see what Vivid actually sells and pick by job (paint, wheels, interior, glass) rather than by product name. Action: tap a subcategory, filter with a chip, or quick-add from the grid. Proof: real packshots and the client's own infographics as second images, real prices and compare-at prices, before/after door photos. Ratings, review counts, Best seller/New badges, the testimonial quote and creator videos are labeled sample slots (user chose labeled samples, 2026-12-06).

Constraints: structure pinned by the user's CRO reference (Brandy Melville, Gap, Allbirds, The Body Shop, SKIMS, Bombas screenshots plus the 10/10 checklist). Header, announcement bar, drawers and footer identical to the PDP. Every section maps to a Liquid section; filters map to Search & Discovery facets. The client plans to import many more Wix SKUs, so the grid, chips and paging must hold at 100+ products.

## Direction contract

THESIS: A collection page that answers "what do you actually sell?" in one glance. Subcategory photo tiles and job-based chips sit above a grid whose first row lands above the fold, and every card's second image is the product's own infographic. Refuses the wall of identical packshots with a hidden filter link.

OWN-WORLD: B2 Monotone. #0A0A0A ground, #141414 cards, hairline #2B2B2B borders, white solid CTAs, Barlow Condensed uppercase display, Barlow body. Packshots sit in #ECECEC wells, and colour comes only from photography and the infographics. Pill chips (white fill when active), 2px solid badges, 4px radius, 1.6–2 stroke drawn icons, dashed "Sample" tags.

STORY: The visitor reads "Shop All · 20 products", sees seven photo tiles (Best Sellers, Exterior, Interior, Wheels & Tires, Microfiber, Kits, Gifts) and a chip row (Paint, Wheels & Tires, Interior, Glass, Microfiber, Aerosols, Kits, Under $25). Cards show badge, rating, price and Add to cart. Hovering (or swiping on a phone) reveals the infographic. Every two rows a proof band breaks the grid: a before/after testimonial, creator videos, then the Full Kit pitch.

FIRST VIEWPORT (revised 2026-12-06 at the user's request, "too loud/busy… structure similar to Bombas"): one quiet #141414 band holds the H1 "Shop All" and a carousel of square subcategory tiles. Each tile has an uppercase name and a one-line description; six are visible at 1440 with a round arrow, and the arrows appear only when there is more to scroll. Below the band, a 240px sticky filter sidebar (collapsible groups: Use on, Product type, Size, Price) sits beside a bar with the product count, the sample note and a text-style "Sort: Featured", then a 3-column grid. Below 1180px the sidebar becomes a right-hand drawer opened by a Filter button and the grid stays at 3 columns; at 390 the tiles swipe and the grid is 2 columns. The chip row and sticky toolbar were removed.

FORM: Reference-pinned structure. Signature interaction: the sidebar facets (a drawer on smaller screens) filter and re-sort the grid live, with a count, an empty state and row-aligned proof bands that re-flow after every change. Cards crossfade on hover and swipe with a two-dash indicator on touch. Paged state: the theme paginates by 24 with Load more and a progress line; the mockup pages by 12 so the state is visible. Motion grammar: tile and arrow press scale, card crossfade, a filtered grid that fades and settles (no per-card staggered entrances). The world is pinned by the project's chosen B2 Monotone direction (homepage and PDP); the structure is pinned by the user's words. seed: none (pinned) "Lets start a mockup for the collections page template" + the 10/10 checklist: "Subcategories at the very top with real images… Most used filters shown as chips… Product cards visible above the fold with star ratings and best seller and new arrival badges… Grid broken every couple of rows by social proof".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
