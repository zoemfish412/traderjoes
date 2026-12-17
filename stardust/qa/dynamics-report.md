# Dynamics parity check — https://main--6accc8a9--aemcoder.aem.live — 2026-12-16T22:52:44.776Z

Replayed 15 checks over 13 features · pass 15 · fail 0. Flows, not presence.

| feature | class | status | check | result | detail | third-party requests |
|---|---|---|---|---|---|---|
| main filled client-side (React/Next hydration of AEM model) | CR | done | dom-count | PASS | 8 × main [data-block-status="loaded"] (min 8) |  |
| main filled client-side (React/Next hydration of AEM model) | CR | done | no-page-errors | PASS | none on 1 page(s) |  |
| AEM content model JSON (/home.model.json, /content/trjo/us/en.model.json) | D | done | dom-count | PASS | 23 × main h2 (min 20) |  |
| product data API (POST /api/graphql) feeding product cards | A | interim | dom-count | PASS | 6 × .product-carousel .carousel-slide:not(.carousel-slide-clone) (min 6) |  |
| "What's New" / "Featured" carousels | L | interim | dom-count | PASS | 11 × .whats-new .carousel-slide (min 11) |  |
| "What's New" / "Featured" carousels | L | interim | dom-count | PASS | 15 × .product-carousel .carousel-slide (min 15) |  |
| recipe cards (3) | L | interim | dom-count | PASS | 3 × .recipes article.recipe (min 3) |  |
| analytics data layers (dataLayer, adobeDataLayer) + AEM CQ globals | A | done | consent-gate | PASS | no request to 4 gated host pattern(s) before consent |  |
| Adobe Launch + Adobe Analytics / ECID (demdex) + everesttech | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 4 gated host pattern(s) before consent |  |
| GTM GTM-PK37XV6 + GA (UA-15671700, G-2HMPBJHQ41) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 3 gated host pattern(s) before consent |  |
| Klaviyo (static, static-tracking, static-forms, fast.a) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 1 gated host pattern(s) before consent |  |
| Inside Trader Joe's podcast feed (rss.libsyn.com, insidetjs.libsynpro.com) | A | interim | dom-count | PASS | 1 × .podcast .podcast-episode (min 1) |  |
| store locator (alphaapi.brandify.com) behind the header store control | A | interim | click-dialog | PASS | dialog 674px · heading "Suggested Stores" · 0 fields · Escape closes: true |  |
| prices on product cards (no cart) | X | done | dom-count | PASS | 15 × .product-carousel .product-price (min 15) |  |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |  |

## Features without checks
