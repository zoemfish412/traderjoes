# Rollout report — www.traderjoes.com/home → aem-eds (2026-12-16)

Source `https://www.traderjoes.com/home` is delivered at the root `/` of
https://main--6accc8a9--aemcoder.aem.live/ (preview `.aem.page`; DA `/index`; `/home` 301 → `/`).

```
rollout — www.traderjoes.com/home → aem-eds
Pages       1 total · 1 verified · 0 deployed · 0 pending · 0 content-pending · 0 stale
Templates   1 (home 1/1 delivered)
Blocks      8 total · 8 converted · 0 pending
Quality     health 98/100 · open P1 0 / P2 1 / P3 0
Pixel table prototypes 1/1 PASS · deployed 1/1 PASS (pixel-only 1/1) — gates/{prototypes,all}-1440/summary.md
Design      drift — not recorded this run (same-design replica; advisory, delivery-gates.md § Design drift)
To deliver  none
Content     0 pages awaiting content track
```

Sources: `rollout.json.lastRun` (2026-12-16T21:06:10Z, verifyFailures 0),
`optimize/scorecard.json` (run-2), `replica/gates/{prototypes,all}-{1440,360}/summary.json`,
`rollout/progress.json`, `qa/dynamics-report.md`.

## What's missing

Nothing pending, stale or failed. Every deployed page is in `all-1440/summary.json` (1/1).

## Gates

| gate | 1440 | 360 |
|---|---|---|
| prototype (`prototypes-*`) | PASS 0.13%, Δh 1 | PASS 0.11%, Δh 1 |
| published, all pages (`all-*`, aem.page + aem.live) | PASS 0.06%, text 0.27%, Δh 1, clipped 0 | PASS 0.50% aligned (0.99% raw), text 0.85%, Δh 1, clipped 0 |
| foundation (chrome crops) | header 0.12%, footer 0.03% | header 0.55%, footer 0.01% |
| wide 2560 | PASS 1.5%, Δh 1 | — |

Coverage gated 1/1 (update-coverage `--gate`, 0 flips). Motion: 6 matched.

## Quality (optimize run-2)

Health 98/100 (design-ux 100, accessibility 100, seo 90, ai-search 100). Open scored: P1 0 / P2 1 / P3 0.
The open P2 is the header search submit target (`/home/search?q=` on the build vs `/home` on the source).
Accepted with notes (`optimize/findings.json`): aem.live `noindex` (platform default before go-live),
AI-readability 58%, header store panel (owner), "Read it!"/mega-nav (accept-residual). Recorded as source parity,
not scored: recipe-link label mismatch, og:type, JSON-LD, transfer weight (2075 KB vs source ~4657 KB),
image-redundant-alt.

## Dynamic parity (`stardust/qa/dynamics-report.md`, aem.live, 2026-12-16T21:17Z)

Replayed 15 checks over 13 features · pass 14 · fail 1.

| feature | class | status | check | result | detail |
|---|---|---|---|---|---|
| main filled client-side (React/Next hydration of AEM model) | CR | done | dom-count | PASS | 8 × main [data-block-status="loaded"] (min 8) |
| main filled client-side (React/Next hydration of AEM model) | CR | done | no-page-errors | PASS | none on 1 page(s) |
| AEM content model JSON (/home.model.json, /content/trjo/us/en.model.json) | D | done | dom-count | PASS | 23 × main h2 (min 20) |
| product data API (POST /api/graphql) feeding product cards | A | interim | dom-count | PASS | 6 × .product-carousel .carousel-slide:not(.carousel-slide-clone) (min 6) |
| "What's New" / "Featured" carousels | L | interim | dom-count | PASS | 11 × .whats-new .carousel-slide (min 11) |
| "What's New" / "Featured" carousels | L | interim | dom-count | PASS | 15 × .product-carousel .carousel-slide (min 15) |
| recipe cards (3) | L | interim | dom-count | PASS | 3 × .recipes article.recipe (min 3) |
| analytics data layers (dataLayer, adobeDataLayer) + AEM CQ globals | A | done | consent-gate | PASS | no request to 4 gated host pattern(s) before consent |
| Adobe Launch + Adobe Analytics / ECID (demdex) + everesttech | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 4 gated host pattern(s) before consent |
| GTM GTM-PK37XV6 + GA (UA-15671700, G-2HMPBJHQ41) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 3 gated host pattern(s) before consent |
| Klaviyo (static, static-tracking, static-forms, fast.a) | T | scaffolded-awaiting-owner | consent-gate | PASS | no request to 1 gated host pattern(s) before consent |
| Inside Trader Joe's podcast feed (rss.libsyn.com, insidetjs.libsynpro.com) | A | interim | dom-count | PASS | 1 × .podcast .podcast-episode (min 1) |
| store locator (alphaapi.brandify.com) behind the header store control | A | interim | click-dialog | FAIL | dialog 674px · heading "Suggested Stores" · 0 fields · Escape closes: false |
| prices on product cards (no cart) | X | done | dom-count | PASS | 15 × .product-carousel .product-price (min 15) |
| martech: consent + tag routing | T | scaffolded-off | martech | PASS | no tag host requested (2 gated · 0 cross-site host(s) blocked) |

**The one FAIL is fixed in code and is waiting on the CDN.** Commit `a486426` adds the Escape handler to
`blocks/header/header.js`, and the preview run passes 15/15. On 2026-12-16 aem.live still served the
pre-push `header.js` (`Last-Modified 20:25:42 GMT`, `max-age=7200`, `Age` growing), while `.aem.page`
served the new file (`Last-Modified 20:49:19 GMT`). Re-run `dynamics-check.mjs` on aem.live after the
CDN refreshes and read the pass count, not the exit code.

## Owner actions

- Turn on the martech contract parts: set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json` (Adobe Launch, GTM; Klaviyo needs a route if kept). Everything is scaffolded off; see `stardust/martech-handoff.md`.
- Decide the owner dynamics batch in `stardust/dynamic-features.md`: live product data (/api/graphql), index-driven vs curated carousels, podcast feed, and keeping the AEM model feed.
- Store locator API: wire the first-party store-locator API (alphaapi.brandify.com) into the header "My Store" panel. Today the panel ships as captured, with no search field (`stardust/chrome/header-decisions.json`, owner rows).
- Production domain: configure the production domain/CDN. Until then the `*.aem.live` and `*.aem.page` hosts send `x-robots-tag: noindex, nofollow`, which is the platform default.
- Proprietary font licensing: confirm the Cerebri Sans web licence covers this host and re-serve freight-text-pro via the owner's Adobe Fonts kit, or remove them as described in `fonts/LICENSING.md`.
- Scope debt: 39 internal nav/footer `/home/…` targets redirect (301) to the source site through the redirects sheet, and body links point at the source as absolute URLs. Migrate those pages or keep the redirects (`stardust/direction.md` § Decision — scope debt).
- Open P2, header search target: the build submits to `/home/search?q={q}`, the source to `/home`. Confirm the search target (frozen header, design-pass).
- AI-readability 58% (advisory): the gap is the client-loaded nav/footer fragments plus carousel clones and controls, which repeat text the same way the live source does. Kept for replica fidelity.
