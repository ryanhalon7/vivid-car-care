# Vivid: Client Feedback Round (received 2026-12-06)

Source: client email, pasted by Ryan. Instructions for the coding agent to follow later.

## Client email (verbatim)
> Looking good so far just had a couple thoughts.
>
> Would it be possible to put our actual logo on the header and on the free shipping carousel header.
>
> I also attached a video of a preview I saw on our Shopify admin account. I'm a big fan of these different graphics, so not sure if it's possible to implement some of those as well. Maybe not all of them because that may be too much, but a couple I think would be cool. What do you think?
>
> And would it be possible to go ahead and list all of our items from our Wix site to our new site as well. It'd be quite a bit more items so if it's too much I can do it after the fact.
>
> Lastly, how difficult is it to have a backend bulk buy/wholesale portal. I was thinking about having larger qtys not listed for sale on the front end, but having a link of some sort on the backend to apply for our wholesale portal to where we will have bigger qtys.

## Requests, assessment, and proposed handling

| # | Request | Feasible? | Effort | Needs from client / Ryan |
|---|---|---|---|---|
| 1 | Real logo in header and announcement bar | Yes | Under 1 hr | Logo as SVG or transparent PNG (light and dark versions if the header changes color). Announcement bar usually takes a small mark, not the full wordmark. |
| 2 | Add a few animated and graphic effects from the Shopify admin preview video | Yes, pick 2-4 | 2-6 hrs | The video was not readable by Claude. Need a list or screenshots of the effects the client liked. Candidates: scroll reveal, marquee text band, hover image swap, animated product cards. |
| 3 | Import all products from the Wix site | Yes | Moderate, scales with item count | Wix product export (CSV) or Wix API access. Item count, variants, image quality. Note scope: the plan assumed ~10 SKUs in 16 oz only, so this is a scope increase and may change the estimate. |
| 4 | Wholesale / bulk portal with larger quantities hidden from the public storefront | Yes, already in the plan | 10-15 hrs (already in the estimate) | B2B pricing structure, approval rules, tax-exempt / resale certificate handling, net terms. |

## Notes per item

1. Logo: replace the text or placeholder in the header and announcement bar. Check the mobile header height and contrast on the announcement bar.
2. Effects: keep to 2-4 so the site stays fast and mobile-first. Prefer theme-native animation settings over custom JS. Check mobile performance after.
3. Import: export from Wix, map to the Shopify CSV format, and import as **draft** first. Then review titles, handles, images, SEO meta and variants before publishing. Larger sizes (anything not for public sale) go into the wholesale set (item 4), not onto the storefront. Add 301s for any old Wix product URLs that matter for SEO. The first-launch SKU list can stay at ~10 if the rest is held as drafts.
4. Wholesale: native Shopify B2B needs Plus, so use a wholesale app. Pattern: hide bulk products or variants from the storefront, add an Apply for Wholesale form (already in the sitemap at `/pages/wholesale-application`), approve applicants by tagging the customer, and show wholesale-only products and pricing to tagged accounts after login. A footer and nav link to Wholesale is already in the sitemap. Open question: whether bulk pricing is tiered by quantity or by account level.

## Open decisions for Ryan
- Confirm with the client whether the Wix import belongs in launch scope or a phase 2.
- Get the video's effect list or screenshots.
- Get the final logo files.
- Decide whether the extra products and effects change the quote.