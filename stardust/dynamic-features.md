# Dynamic features — www.traderjoes.com (bounded single: /home)

<!-- stardust provenance: writtenBy stardust:replica (dynamics Phase 3, hands-off) · curated from stardust/dynamics/dynamic-features.generated-plan.md -->

## Listings contract

none — the home page's carousels ("What's New", "Featured", "Better Got On Recipes", "Fearless Flyer") ship as authored rows in the page document (static first). No query index is needed for a one-page rollout; index-backed feeding is an owner decision (below).

## Features

| # | id | feature | class | reach | disposition | target | reproducibility | status | pattern | decision / owner | evidence |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | cr-main-empty-at-load | main filled client-side (React/Next hydration of AEM model) | CR | 1/1 | static-snapshot | content | self | done | client-rendered-page | none — settled DOM captured live (16 207 chars), shipped as authored content | text at load 8 → settled 16207 |
| 2 | d-model-json (+ en.model.json) | AEM content model JSON feeding the page | D | 1/1 | static-snapshot | content | self | done | sheet-sync | none — the model's rendered output is the page content; unfreeze if the owner wants the feed kept | GET /home.model.json, /content/trjo/us/en.model.json → 200; 404 on target |
| 3 | a-first-party-api-graphql | product data API (POST /api/graphql) | A | 1/1 | static-snapshot | content | needs-business-decision | interim | off-origin-data | product cards ship as captured; live product data is an owner decision | POST /api/graphql → 200; 404 on target |
| 4 | l-slick-track-11 / l-slick-track-15 | "What's New" / "Featured" carousels | L | 1/1 | static-snapshot | block | needs-business-decision | interim | listing-index-backed | authored rows; index-driven vs curated is an owner decision | slick-track 11 + 15 cards |
| 5 | l-morerecipes-list | recipe cards (3) | L | 1/1 | static-snapshot | block | needs-business-decision | interim | listing-index-backed | authored rows; same decision as #4 | MoreRecipes_list (3 cards) |
| 6 | a-settings (dataLayer, adobeDataLayer, CQ) | analytics data layers + AEM client globals | A | 1/1 | embed-passthrough | runtime | self | done | read-settings | data-layer global names kept by scripts/martech.js; CQ is AEM-author only (no consumer) | window globals |
| 7 | t-adobe-launch | Adobe Launch (assets.adobedtm.com) + Adobe Analytics / ECID (demdex) + everesttech | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | martech route `adobe-launch`, disabled; owner enables | martech-contract.json |
| 8 | t-google-tag-manager | GTM GTM-PK37XV6 + GA (UA-15671700, G-2HMPBJHQ41) | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | martech route `google-tag-manager`, disabled; owner enables | martech-contract.json |
| 9 | t-klaviyo | Klaviyo (static, static-tracking, static-forms, fast.a) | T | 1/1 | embed-passthrough | embed | needs-business-decision | scaffolded-awaiting-owner | consent-gated-tags | not in the server HTML nor in the Launch / GTM libraries — injected by the source's React bundle (klaviyo.js?company_id=YyBHyr); recorded in the martech hand-off, not routed; owner adds a route if it is kept | klaviyo hosts |
| 10 | a-libsyn | Inside Trader Joe's podcast feed (rss.libsyn.com, insidetjs.libsynpro.com) | A | 1/1 | static-snapshot | content | needs-business-decision | interim | off-origin-data | podcast links ship as captured links; a live feed is an owner decision | libsyn hosts |
| 11 | a-brandify | store-locator API (alphaapi.brandify.com) | A | 1/1 | static-snapshot | content | needs-business-decision | interim | off-origin-data | the header "store" control links to the source locator; rebuilding the locator is an owner decision | brandify host |
| 12 | x-commerce-signals | prices on product cards (no cart) | X | 1/1 | static-snapshot | content | self | done | — | prices ship as captured text; there is no cart on the source | prices 15, cart false |

## Decision batch

One message to the owner (hands-off: each is a named assumption; interim tier ships):

1. **Tags and analytics** (#7, #8, #9): Adobe Launch and Google Tag Manager are carried over, switched off (`stardust/martech-handoff.md`). Assumption: off until the owner enables each route; no CMP was found on the source.
2. **Live product / listing data** (#3, #4, #5): assumption — the carousels and product cards are authored content, as captured on 2026-12-16; the owner decides whether they should be index- or API-fed.
3. **Podcast feed and store locator** (#10, #11): assumption — kept as links to the existing services.

## D2 implement + verify (rollout Phase D2, 2026-12-16)

- **Self rows (#1, #2, #6, #12): done, no new code** — static-first, already shipped by the delivered blocks (authored rows, server-rendered main, prices as text) and the disabled martech scaffold (data-layer names kept; created only when a route boots).
- **Interim tier shipped** for #3, #4, #5, #10, #11 (authored content / links as captured); #7, #8, #9 stay `scaffolded-awaiting-owner` (every martech part disabled). The owner batch above is the ONE decision batch — no new decisions.
- Parity: `stardust/dynamics/parity.json` (12 features, 14 checks + martech) → `stardust/qa/dynamics-report.md`: 14/15 pass. **FAIL (learning):** #11 header store panel ("Suggested Stores", role=dialog) does not close on Escape — frozen header, filed in `stardust/rollout/foundation-requests.md`.
- Link targets `/home/store-search` (#11) and `/home/podcast` (#10) are 404 on the target tree — Phase E2 (localize-links / redirect to the source), not a D2 page build.

## Register (decided-out)

| feature | reason | production statement |
|---|---|---|
| — | none (a hands-off assumption never writes decided-out) | — |
