---
name: Vivid Car Care
description: Monotone, photo-led storefront for a home car-detailing system. Black ground, white type, colour only from the product.
colors:
  ground: "#0A0A0A"
  surface: "#141414"
  surface-raised: "#1C1C1C"
  hairline: "#2B2B2B"
  hairline-strong: "#3D3D3D"
  ink: "#FFFFFF"
  body: "#D4D4D4"
  muted: "#9E9E9E"
  accent: "#FFFFFF"
  on-accent: "#0A0A0A"
  well: "#ECECEC"
  error: "#FF8A8A"
  scheme-b1-accent: "#C6FF3D"
  scheme-b1-ground: "#0B0C0E"
  scheme-b3-accent: "#2BE49A"
  scheme-b3-ground: "#0E1110"
typography:
  display:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(56px, 6vw, 96px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(44px, 5.4vw, 80px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  headline-sm:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(36px, 4vw, 56px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "clamp(22px, 1.9vw, 27px)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "0.01em"
  card-title:
    fontFamily: "Barlow Condensed, Arial Narrow, sans-serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1
  lede:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.45vw, 20px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    letterSpacing: "0.08em"
  button:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "0.06em"
  badge:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.08em"
rounded:
  badge: "2px"
  base: "4px"
  pill: "999px"
  circle: "50%"
spacing:
  gutter: "clamp(20px, 4vw, 48px)"
  section: "clamp(72px, 8vw, 120px)"
  page-width: "1360px"
  header: "72px"
  grid-tight: "12px"
  grid: "16px"
  grid-row: "24px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    padding: "0 28px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.base}"
    padding: "0 28px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-accent}"
  button-small:
    padding: "0 18px"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  chip-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.pill}"
  badge:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-accent}"
    typography: "{typography.badge}"
    rounded: "{rounded.badge}"
    padding: "6px 9px"
  badge-outline:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.badge}"
    rounded: "{rounded.badge}"
    padding: "6px 9px"
  sample-tag:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.badge}"
    rounded: "{rounded.badge}"
    padding: "0 7px"
    height: "20px"
  product-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    rounded: "{rounded.base}"
    padding: "16px"
  image-well:
    backgroundColor: "{colors.well}"
  option-tile:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "12px 14px 13px"
  option-tile-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.base}"
    padding: "0 18px"
    height: "52px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "44px"
---

# Design System: Vivid Car Care

## Overview

**Creative North Star: "The Detailing Bay After Dark"**

A black, quiet room where the only colour in sight is the product under the light. The interface is strictly grayscale: near-black ground, charcoal surfaces, hairline borders, white type and white solid calls to action. Colour arrives only through photography, packshots and the products' own infographics, so the bottles, the foam and the finished paint carry all the saturation on the page. Display type is condensed, heavy and uppercase, like stencilled shop signage. Body copy is plain, open and sentence case.

The system is built as a Shopify Online Store 2.0 theme, and that shapes it. Every colour is a variable fed by a Shopify colour scheme, so B2 Monotone (the client's chosen default) can be swapped for B1 Electric Lime or B3 Carbon & Emerald in the theme editor without touching component CSS. Every block of CSS maps 1:1 to a Liquid section or snippet. Density is retail-medium: generous section rhythm (72 to 120px), tight 12 to 16px grid gaps, and product cards that land above the fold on collection pages.

Proof is honest by construction. Anything the client has not yet supplied (ratings, reviews, counts, creator videos, before/after shots, marketplace figures, subscription terms) is shown as a visibly dashed slot labelled "Sample", never as a claim.

**Key Characteristics:**
- Grayscale UI; colour comes only from photography and infographics.
- White-background packshots sit in light #ECECEC wells with a multiply blend, never directly on black.
- Barlow Condensed 700 uppercase display over Barlow sentence-case body.
- Flat, hairline-bordered surfaces; depth comes from tone steps, not shadows.
- Pill chips and swatches, 4px cards and buttons, 2px badges.
- Custom easing curves, hover only on real pointers, reduced motion that keeps fades and drops movement.
- Dashed "Sample" tags and slots for every piece of unsupplied proof.

## Colors

A monotone ladder from near-black to white, with one light grey reserved for product image wells.

### Primary
- **Floodlight White** (accent / ink): solid call-to-action fill, headings, prices, active chips, focus rings, selected states. In B2 the accent and the ink are the same white; that sameness is the identity. Text on it is Bay Black (on-accent).

### Neutral
- **Bay Black** (ground): page background, header, announcement bar, toolbar, drawers' menu ground.
- **Charcoal Panel** (surface): product cards, cart drawer panel, mega menu, proof bands, inputs, banded sections (`section--surface`, with hairlines above and below).
- **Raised Charcoal** (surface-raised): image placeholders behind photography, hover fill for chips and toolbar buttons, avatar discs, progress tracks.
- **Hairline** (hairline): the default 1px border on cards, rows, dividers and section bands.
- **Strong Hairline** (hairline-strong): borders on interactive outlines (secondary buttons, chips, toolbar buttons, option tiles, facet boxes) and dashed sample slots.
- **Off-White Body** (body): running text.
- **Steel Grey** (muted): secondary text, counts, meta lines, sample tags, breadcrumbs.
- **Light Well** (well): the background behind white-background packshots. Packshots multiply onto it, so their white box disappears.

### Status
- **Soft Signal Red** (error, `#FF8A8A`): form, newsletter and cart-drawer error borders and messages only. It is the one non-grey UI colour in B2. It is a per-scheme setting (`--color-error`); `scheme-light` uses `#C62828` to keep 4.5:1 contrast on white.

### Alternate schemes (kept swappable)
The same token set is defined three times in `base.css` as `.color-scheme-b2` (default, also on `:root`), `.color-scheme-b1` and `.color-scheme-b3`, and ports to Shopify's `color_scheme_group`. B1 **Electric Lime** swaps the accent to the lime (scheme-b1-accent) over a cool near-black (scheme-b1-ground). B3 **Carbon & Emerald** swaps it to emerald (scheme-b3-accent) over a green-tinted carbon (scheme-b3-ground) with a faintly green well. In both, ink stays near-white, so headings and prices stay white and only accent-filled elements (primary buttons) change hue.

### Named Rules
**The Product Carries the Colour Rule.** UI chrome is grayscale. The only saturated pixels on a B2 page come from photography, packshots and infographics. If a new component needs colour to be understood, it is wrong.

**The Scheme Variables Only Rule.** Components reference `--color-*` variables, never raw hex, so a scheme swap restyles everything. The one sanctioned exception is the Shop Pay button, which wears Shop Pay's own purple because it is a third-party mark.

**The Light Well Rule.** A packshot shot on white always sits in the light well with `mix-blend-mode: multiply`. Never put a white-box packshot on the dark ground, and never put a transform on the well's image container (a transform isolates the blend and brings the white box back).

## Typography

**Display Font:** Barlow Condensed 700 (with Arial Narrow, sans-serif)
**Body Font:** Barlow 400/500/600 (with system-ui, sans-serif)

**Character:** Condensed, heavy, uppercase display reads like workshop signage and fits long product names into narrow cards. Barlow body is the same family opened up, so the pairing is one voice at two widths.

### Hierarchy
- **Display** (700, clamp(56px, 6vw, 96px), 0.95, uppercase): homepage hero only. A second line may drop to Steel Grey.
- **Headline** (700, clamp(44px, 5.4vw, 80px), 0.95, uppercase): page H1s. Collection and PDP H1s cap at 64px.
- **Headline Small** (700, clamp(36px, 4vw, 56px), 0.95, uppercase): section headings.
- **Title** (700, clamp(22px, 1.9vw, 27px), 1.05, uppercase): card, tile and step headings. Smaller condensed titles (17 to 24px) carry option tiles, facet legends, how-to and feature headings, the sticky bar product name.
- **Card Title** (700, 23px, 1, uppercase): product card names; 22px in the collection grid, 19px on phones.
- **Lede** (400, clamp(18px, 1.45vw, 20px), max 34em): section intros.
- **Body** (400, 17px desktop / 16px below 750px, 1.55): running copy, 60 to 66ch measure in long text.
- **Label** (600, 13 to 14px, 0.08em, uppercase): navigation, announcement ticker, text links, collection count, buy-box sub-line.
- **Button** (600, 15px, 0.06em, uppercase; 13px on small buttons).
- **Badge** (700, 11px, 0.08em, uppercase, line-height 1): badges, sample tags, image captions.

### Named Rules
**The Two Widths Rule.** Headings and product names are Barlow Condensed 700 uppercase with line-height at or below 1.05. Body, descriptions, meta and quotes in sentence case are Barlow. Uppercase in Barlow is reserved for buttons, nav, badges, labels and counts; it is never used for descriptive copy.

**The Tabular Figures Rule.** Prices, ratings, counts, step numbers and stats use `font-variant-numeric: tabular-nums` so they never jitter when they change.

## Layout

A centred 1360px page width with a fluid gutter (clamp(20px, 4vw, 48px)) and fluid section padding (clamp(72px, 8vw, 120px)). The chrome is a 40px pinned announcement ticker, then a 72px header that hides on scroll down and returns on scroll up; sticky elements below it (collection toolbar, PDP gallery) offset from 40px and drop under the header when it shows. `scroll-padding-top` is 56px.

Grids are explicit column counts that step down at four max-width breakpoints: 1180px, 989px, 749px and 599px. Product grids run 4 / 3 / 2 columns with 24px row and 16px column gaps (20px and 10px on phones). Card rails scroll horizontally with native snap, show a fractional next card (4.25 per view on desktop down to 72% width on phones), and bleed to the viewport edge with gutter padding. Tile strips (homepage collection tiles, collection subcategory tiles) become the same edge-bleeding snap rows on narrow screens. Two-column feature sections (PDP buy box, FAQ, gift feature, newsletter, proof bands) collapse to one column at 989px.

The collection grid is broken every two rows by full-width proof bands that re-flow after every filter change. Hairline-divided rows (stats, trust row, kit steps, surface cards) switch their vertical dividers to horizontal ones as columns drop.

## Elevation & Depth

Flat by default. Depth is tonal: Bay Black ground, Charcoal Panel surfaces, Raised Charcoal for placeholders and hover fills, all separated by 1px hairlines. Inset 1px and 2px rings (`box-shadow: inset`) stand in for borders on badges, thumbnails and selected tiles so state changes never shift layout. Real drop shadows exist only on the few controls that float over photography or the light well.

### Shadow Vocabulary
- **Float over image** (`box-shadow: 0 6px 20px rgb(0 0 0 / 0.45)`): the before/after drag knob.
- **Hotspot pin** (`box-shadow: 0 4px 14px rgb(0 0 0 / 0.28)`): hotspot buttons on the light well.
- **Hotspot card** (`box-shadow: 0 12px 32px rgb(0 0 0 / 0.3)`): the info card that opens from a hotspot.

Image overlays use Bay Black gradients (bottom-up on tiles and reels, left-to-right on the hero and banners) to keep white type legible over photography. The cart drawer dims the page with a 60% black overlay. Hero arrows use an 8px backdrop blur over a translucent black disc.

### Named Rules
**The Hairline Not Shadow Rule.** Cards, panels and drawers are separated by a 1px hairline and a tone step. A drop shadow is allowed only on a control that floats over an image.

## Shapes

Three radii and a circle. Cards, buttons, inputs, tiles, image media, toolbar buttons and option tiles take a gentle 4px corner. Badges, sample tags, step numbers, image captions and small thumbnails in cart lines take a tight 2px corner. Chips, swatches, tab groups and count pills are full pills (999px). Icon buttons, rail arrows, hero arrows, FAQ toggles, feature icons and the before/after knob are circles.

Dashed borders mean "not real yet": sample tags, sample media slots and the collection empty state use a dashed Strong Hairline. Icons are drawn line icons, 1.5 to 2px stroke at 18 to 26px, with heavier 2.4px strokes on small check marks and chevrons. The brand chevron mark (from the kept logo) doubles as the announcement ticker separator.

## Components

### Buttons
Solid, square-shouldered and confident; hover inverts rather than glows.
- **Shape:** gentle 4px corner, 1.5px border, 52px tall (44px small, 56px in the PDP buy box).
- **Primary:** Floodlight White fill, Bay Black uppercase label, 28px side padding.
- **Hover / Focus:** on real pointers the primary empties to transparent with a white border and white label; a trailing arrow nudges 3px right. Press scales to 0.97 (160ms, ease-out). Focus is a 2px white outline at 3px offset.
- **Secondary:** transparent with a Strong Hairline border and white label; hover fills white with a black label.
- **Text link:** uppercase label with a drawn 1.5px underline that retracts left-to-right on hover (280ms).
- **Add to cart morph:** the label crossfades to a check and "Added" with a 2px blur and 6px vertical shift (200ms), so it reads as one control changing state.

### Chips
- **Style:** pill, 44px tall (38px on phones), 1px Strong Hairline border, white 14px 600 label.
- **State:** filter chips are toggles (`aria-pressed`). Active chips fill white with a black label and a 60% count. Inactive chips hover to Raised Charcoal. Navigation chips (mega menu) hover to white. Press scales to 0.97.
- **Swatches** share the pill shape with a leading 18px colour disc; selected adds a 1px inset white ring to the white border.

### Badges and Sample Tags
- **Badge:** solid white block, black 11px uppercase label, 2px corner. The outline variant is black with an inset Strong Hairline ring. In the collection grid the pair inverts (black badge, white outline variant) so it reads against the light well.
- **Sample tag:** 20px tall, 2px corner, dashed Strong Hairline border, Steel Grey 11px uppercase "Sample" label. Over photography it gets a 60% black fill and a 40% white dashed border. It sits beside every rating, review, marketplace badge, UGC reel, before/after and subscription slot. Larger unsupplied media use a dashed slot box; unsupplied stats use a Steel Grey number with a dashed underline and a "(to confirm)" label.

### Cards / Containers
- **Product card:** Charcoal Panel, 1px Hairline, 4px corner, square light-well media with the packshot multiplied in, badge top-left, info block (16px padding), footer with price and a small add-to-cart button. The whole card is clickable through the title link. Hover lifts 2px and strengthens the border; press scales to 0.98 unless the add-to-cart button is the thing pressed.
- **Collection grid variant:** a 22px title, a sentence-case Steel Grey descriptor below it ("Foam cannon soap"), then a star rating with count, then price and add to cart. The second image is the product's own infographic: it crossfades in on hover (320ms) while the packshot scales to 1.03; on touch the media becomes a two-slide snap track with a two-dash indicator.
- **Known drift (not a rule):** homepage rails, the mega-menu feature card and PDP related products still print an uppercase type label above the card title (`product-card__type`), an eyebrow the collection grid has already dropped. The collection grid's sentence-case descriptor below the title is the pattern to converge on.
- **Proof band:** full-width Charcoal Panel with a Hairline and 4px corner. Three kinds: before/after review with a condensed uppercase pull quote, a four-up creator reel row, and the kit pitch with hairline-divided steps.
- **Option tile:** 4px tile with a Strong Hairline; the selected tile gets a white border, a 1px inset white ring and a Charcoal Panel fill. A Save badge can perch on its top edge.
- **Internal padding:** 14 to 16px in cards and tiles, clamp(28px, 4vw, 64px) in proof bodies, 24px in drawers.

### Tiles
- **Collection tile (homepage):** 3:4 photo tile with a bottom-up black gradient, condensed title and a white circular arrow that slides in on hover (always visible on touch). Packshot tiles use the light well with a solid black label bar instead of a gradient.
- **Subcategory tile (collection):** 16:9 image (square on phones) above a condensed 20px label and a Steel Grey line. Hover zooms the image to 1.05; press scales to 0.97.

### Reel
A 9:16 (4:5 in proof bands) creator video slot: dimmed image (brightness 0.7), bottom gradient, condensed name with a body line, a white play disc, and a Sample tag top-left until real videos exist. Hover brightens to 0.85 and scales the play disc to 1.08.

### Inputs / Fields
- **Style:** Charcoal Panel fill, 1.5px Hairline border, 4px corner, 52px tall, white text and caret, Steel Grey placeholder.
- **Focus:** the border turns white; no glow.
- **Error:** Soft Signal Red border and message, plus a short 280ms shake (removed under reduced motion).
- **Selects and facets:** selects are Bay Black or Charcoal with a Strong Hairline and a drawn chevron. Facet checkboxes are 20px boxes with a 2px corner that fill white with a black check.

### Navigation
- **Announcement ticker:** 40px, uppercase 13px label, a seamless linear marquee that pauses on hover or focus and becomes one still, centred message under reduced motion.
- **Header:** logo left, uppercase 14px nav links (Off-White Body, white on hover or open) with a 2px white underline that scales in from the centre, circular 44px icon buttons right. The cart count is a white pill that bumps to 1.25.
- **Mega menu:** Charcoal Panel drop from the header edge, condensed column titles, a feature card and navigation chips. Enters in 200 to 220ms, exits in 150ms, and swaps instantly when moving between triggers.
- **Mobile:** below 990px the nav becomes a full-screen drawer from the left with 32px condensed uppercase links on hairline rows.

### Drawers
Cart drawer, filter (facets) drawer and mobile menu share one shell: a Charcoal Panel (Bay Black for the menu) sliding in on the drawer curve in 420ms and out in 280ms, over a 60% black overlay. The cart drawer holds a free-shipping progress bar, cart lines with light-well thumbnails, an upsell row and a subtotal footer. Under reduced motion the panels fade instead of slide.

### Sticky add-to-cart bar
A Charcoal Panel bar fixed to the bottom with a top Hairline that rises in (380ms in, 260ms out, drawer curve) once the main PDP button scrolls out of view.

## Do's and Don'ts

### Do:
- **Do** keep every UI colour on a `--color-*` variable so B2, B1 and B3 stay one theme-editor switch apart.
- **Do** put every white-background packshot in the light well (#ECECEC) with `mix-blend-mode: multiply`.
- **Do** label every unsupplied rating, review, count, video, before/after, marketplace figure or subscription term with a dashed "Sample" tag or a dashed slot.
- **Do** set headings and product names in Barlow Condensed 700 uppercase, and descriptions in Barlow sentence case below the title.
- **Do** use the custom curves: ease-out `cubic-bezier(0.23, 1, 0.32, 1)` for entering and responding, ease-in-out `cubic-bezier(0.77, 0, 0.175, 1)` for on-screen movement, the drawer curve `cubic-bezier(0.32, 0.72, 0, 1)` for drawers and sheets. Constant motion (ticker, progress) stays linear.
- **Do** make exits faster than entrances (drawers 420ms in / 280ms out, mega menu 220ms in / 150ms out).
- **Do** gate hover effects behind `(hover: hover) and (pointer: fine)` and give touch a press state (scale 0.94 to 0.98) instead.
- **Do** keep fades and remove movement under `prefers-reduced-motion`: fewer and gentler, not zero.
- **Do** use tabular figures for prices, ratings and counts.

### Don't:
- **Don't** introduce a UI accent colour in B2; colour belongs to the photography.
- **Don't** place a white-box packshot on the dark ground, or transform the element that holds a multiplied packshot.
- **Don't** show a rating, review count, customer number or testimonial as fact before the client supplies it.
- **Don't** use drop shadows on cards, panels or drawers; separate them with a hairline and a tone step.
- **Don't** use the browser's built-in `ease` curves for movement, or animate anything on hover for touch input.
- **Don't** stagger per-card entrances in a filtered grid; the grid fades and settles as one.
- **Don't** add uppercase labels above product titles or section headings.
