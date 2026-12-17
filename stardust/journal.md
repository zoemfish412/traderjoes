# Journal — traderjoes.com replica (bounded single: /home)

## Extract

- Bounded entry: `crawl.mjs --url https://www.traderjoes.com/home --pages /home --max 1 --dynamics`, technique chrome (headless), HTTP 200, 1/1 captured, provenance 1/1 live.
- Vision check: ok (home thumbnail matches record; cookie notice renders inline below hero).
- Dynamic reach: 3 same-site data endpoints, hydrated page, no search form on the page.
- No favicon captured (no link[rel~=icon], /favicon.ico unreachable).
- Bounded branch: no page typing / module detection / descriptive synthesis; `state.json` page type set to `landing` for the one archetype. Flow stamped `replica`, handsOff true.

## Preserve-direction

- Bounded-single branch: no `current/design/` to promote; `design/` is synthesized from home.json + the Phase-3 CSS lift at recreate (direction.md records it).
- Inconsistency register: empty (pure replica).
- Dynamics Phases 1–3: 23 findings → 12 curated rows in `stardust/dynamic-features.md`; all have a disposition. Static-first; owner batch: tags, live product/listing data, podcast feed, store locator.
- Martech: spec-martech on /home (Launch 3 rules / 3 data elements, GTM GTM-PK37XV6 saved; no CMP; Google Consent Mode calls in GTM). Contract with 2 routes, all disabled; GTM tagNotes read by the model; Klaviyo noted (app-bundle injected).
- Publish decision recorded in eds-conversion-log.md.

## Recreate

- Archetype home (landing): `stardust/prototypes/home-proposed.{html,css,js}`, assets self-hosted under `stardust/prototypes/assets/` (harvested from the page's own responses in the live browser session; direct curl to the CDN returned 403).
- source-spec compare exit 0 at 1440 and 360 before the first gate round.
- Fonts: Cerebri Sans, freight-text-pro, Kalam self-hosted as captured; register R-01 (deferred) for proprietary font licensing; alert in `stardust/replica/fonts-licensing.md`.
- Cookie notice kept as captured; gates use `--consent 'button:has-text("Got It")'` on both sides.
- design/ synthesized (bounded-single) from home.json + lifted CSS; design-validate exit 0.

## Source-fidelity-gate

- 1440: content-diff 0🔴/0🟡, pixel 0.13 %, |Δh| 1 px, clipped 0, no overflow, chrome-parity quiet, cap-probe PASS (2560); 4 counted rounds (1 extension recorded via rounds.mjs decide — header contract had not been recorded) + confirmation.
- 360: content-diff 0🔴/0🟡, pixel 0.11 %, |Δh| 1 px, clipped 0, no overflow; 2 counted rounds + confirmation.
- Header contract: 14 classed residuals in `stardust/chrome/header-decisions.json` (9 owner: My Store locator panel API-fed; 5 accept-residual: "Read it!" flyer viewer, burger-open layout approximated).
- Motion: 7 parity / 0 missing (sticky header, carousel slides, recipe-card hover lift); dead on live: button/post/product/article hovers.
- gate-all prototype table: PASS at 1440 and 360. Approved hands-off.

## A-inventory — one page (home, landing) inventoried (2026-12-16)
migrate.mjs render home (canon = prototype CSS, bounded-single) → stardust/migrated/home/index.html; modules recorded; inventory.mjs → 1 page, 1 template. DA coords aemcoder/6accc8a9 ref main. Source root is bot-walled (403 to curl); per coordinator the page is delivered as `/index` (root) with `/home` → `/` in the redirects sheet (D-site).

## B-block — 8 distinct blocks, plan representative-first (2026-12-16)
blocks.mjs: 8 module blocks, 1 instance each (hero, whats-new, podcast, recipes, more-articles, read-it-eat, announcements, product-carousel); plan.mjs: home is representative, converts all 8.

## B2-dynamic — inventory verified against fresh evidence, no new rows (2026-12-16)
dynamics-detect (fresh, /home): 23 findings, same set as the Phase-1 capture (ordering only); every finding maps to one of the 12 curated rows of stardust/dynamic-features.md (grouped ids). dynamics-plan --target-origin preview: 3/3 first-party APIs host-bound (expected; static-snapshot dispositions). Martech routes stay disabled.

## Handoff — home delivered at the site root, rollout complete (2026-12-16)

- Rollout A-inventory, B-block, B2-dynamic done; C-deliver started. Delivery path: `/index` (site root), `/home` redirected via the redirects sheet.
- Foundation built: header/footer blocks (template-slotted), nav/footer documents published live, fonts self-hosted, tokens.css generated, martech scaffold (`scripts/martech.js`, all parts disabled). Header contract vs local build: 13 errors all classed (9 owner, 4 accept-residual).
- Foundation unit still `running`: its published-origin gate needs the code pushed (checkpoint push), then gate on the preview URL and freeze.

## C-deliver — foundation, home archetype and published gates done (2026-12-16)

- Foundation gated on the preview after one fix pass (header roles, fixed header, consent button, footer names/illustrations): pub3 pixel 1440 7.67% (one-off hero decode artifact) / 360 0.50%, header crop 0.12/0.55%, footer 0.03/0.01%; frozen (24 files), no requests queued.
- Home archetype at `/` (`/home` 301 → `/`): gate-all 1440 0.06%, 360 0.50% aligned, |Δh| 1, content 0/0, clipped 0 on aem.page and aem.live; wide 2560 1.5%. AI-readability 58% kept (carousel clones mirror the live page).

## D-site — served sitemap 1 url (root), redirects sheet live, DA library published (2026-12-16)

- Coverage path corrected to `/` (DA `/index`); served sitemap matches the assembled set (1). `/home` 301 → `/` via the published redirects sheet; nav/footer `noindex` and live; root 200; DA library: 8 blocks + home template.

## D2-dynamic — self rows already shipped, parity 14/15, martech all off (2026-12-16)

- 12 curated rows: 4 self done with no new code (server-rendered main, model output as content, data-layer names in the disabled martech scaffold, prices as text); 5 interim (product cards, carousels, recipes, podcast, store locator as captured); 3 tag rows scaffolded-awaiting-owner. One owner batch (unchanged, in `dynamic-features.md`).
- `stardust/dynamics/parity.json` replayed on aem.live: 14/15 pass; authored counts equal the source at 1440 and 360 (5/6/3 cards, 15 prices). Learning: the header store panel does not close on Escape (frozen header → foundation request). Learning: `dynamics-check.mjs` exited 0 with a FAIL (unref'd exit timer). `/home/store-search`, `/home/podcast` 404 → Phase E2.

## E-full-site — home verified after a link repoint (2026-12-16)

- First `verify.mjs` run on aem.live failed home. The body had 30 source-relative `/home/…` links, and they 404 on the EDS host because the redirects sheet maps only `/home` to `/`. With the page scope fixed, those targets are out of the migration set. The honest boundary is an absolute source link, so `content/index.html` now points to `https://www.traderjoes.com/home/…`. `/index` was republished with deploy-batch and verify then passed: 1/1 verified, gate pass 0.06% / 0.50%.
- Headless render on the live root at 1440 and 360: `body.appear`, 8 sections, 8 blocks loaded, no page errors, no broken images, no 4xx. The cookie notice (restoreAtDelivery) appears and Got It dismisses it. The live CDN now serves the header.js that has the Escape handler.
- Learning: verify checks the body only. The chrome docs `/nav` and `/footer` still carry about 68 unique 404ing `/home/…` links. They are filed as a foundation request because footer.js treats cross-origin links as new-tab links.

## E2-link-audit — chrome targets redirected to source, 0 × 404 (2026-12-16)

- Added 39 redirect rows to DA `/redirects`, one per internal `/home/…` nav/footer target, each going to `https://www.traderjoes.com/home/…` (scope debt, named decision in `direction.md`). `/home` → `/` is kept, giving 40 rows; the sheet was previewed and published. Query-string hrefs redirect on their path with the query passed through.
- `localize-links --check` exited 2 because the logo `/home` hrefs in nav and footer resolve to `/`. Those two hrefs were normalized, `/nav` and `/footer` were republished with deploy-batch, and the re-check exited 0. No code changed and the freeze check exits 0.
- Rendered audit of live `/` at 1440 and 360 covered header, main and footer: 80 unique hrefs fetched with redirects followed, 0 × 404. All 46 internal hrefs are root-relative and extensionless: `/` returns 200 and 45 return 301 then 200. The only non-2xx was Instagram returning 429 to the bot. Results are in `stardust/qa/e2-link-audit.json`.

## F-optimize — multi-source audit, gate pass, no edits (2026-12-16)

- Sources: `rollout:baseline` (`optimize.mjs --base https://main--6accc8a9--aemcoder.aem.live`) found 1 issue: JSON-LD (P2). The source has no JSON-LD either, so it is tagged source parity. The `stardust:qa` sweep on live `/` ran metadata, browse/axe, perf, ai-readability and chrome; output is in `stardust/qa/f-optimize/report.json`. Its findings were recorded with `findings.mjs`. Skipped: impeccable critique (this is a same-design replica, so there are no design changes to audit), the marketing:* skills (not installed), and PSI/CrUX (no API key).
- Ledger `stardust/rollout/optimize/findings.json` holds 10 findings: P0 0, P1 5, P2 4, P3 1.
  - Source parity: recipe-link `label-content-name-mismatch` (P1, same aria-label over the same content on the source), og:type, JSON-LD, transfer weight and `image-redundant-alt`.
  - Accepted with notes: the aem.live `noindex` header (platform default before go-live), the ai-readability gap (client-loaded nav/footer fragments) and the header chrome residuals already classed in `stardust/chrome/header-decisions.json` (store panel = owner; Read it!/mega-nav = accept-residual).
  - Still open: P2 header search submit target (design-pass, frozen header).
- Gate run-2: health 98/100, open P1 0, PASS.
- Perf: LCP 180 ms, CLS 0.002, transfer 2075 KB. The source's own transfer is about 4657 KB, so delivery is about 55% lighter. An optional follow-up is 750w card renditions.
- Learning: the qa `chrome` check re-raises header residuals that were already classed. Reference `header-decisions.json` when recording them so they are not triaged twice.
- No code or content edits. The freeze check exits 0.

## G-aem — autofix: no candidates (2026-12-16)

- `autofix-aem.mjs --dry-run`: 0 candidates (no open finding with a registered fixer); nothing applied, no redeploy.

## H-report — one page delivered, 8 owner actions, 7 learnings (2026-12-16)

- `stardust/rollout/report.md`: 1 page verified at `/`, 1 template, 8/8 blocks. Health 98/100 with open P1 0 / P2 1 / P3 0. The open P2 is the header search target. Pixel table: prototypes 1/1 PASS and deployed 1/1 PASS (1440 0.06%, 360 0.50% aligned). Nothing left to deliver and no content-pending pages.
- Dynamic parity on aem.live is 14/15. The one FAIL (header store panel "Escape closes: false") is fixed in `a486426` and passes 15/15 on preview. It is waiting for the aem.live CDN to refresh `blocks/header/header.js`, which still had `Last-Modified 20:25:42 GMT` and `max-age=7200`.
- Owner actions: martech parts, the dynamics owner batch, the store locator API, the production domain (`noindex` until then), proprietary font licensing, the 39 scope-debt redirects, the P2 search target, and AI-readability 58%.
- `site-index.mjs` exited 0 and refreshed `stardust/README.md`, `stardust/site-index.json` and the marker blocks in AGENTS.md and README.md.
- `stardust/learnings.md` has 7 pending entries: stale preview CDN after a push, stale aem.live block JS (admin `/code` 401), hero mid-decode capture, chrome defects only the published gate caught, the dynamics-check exit code, the coverage path at root delivery, and out-of-scope links returning 404.

## I-dashboard — dashboard built; 1/1 verified with repeated units gated (2026-12-16)

- Declared 5 repeated-unit families; the units check failed the published gate until whats-new, announcements, more-articles, product-carousel and recipes were fixed (preview, then aem.live after its CDN refreshed ~2 h after push): 1440 0.06%, 360 0.41% aligned, units 0 failures; verify 1/1; dynamics parity 15/15 on aem.live.
- Header parity recorded on the live host: 14 errors, all classed (9 owner — store locator panel; 5 accept-residual — Read it!/mega-nav); they await the site owner's sign-off (report.md § Owner actions). rollout done-check: header_parity is the only gap besides this phase.
- Rollout A–I complete: home live at `/` (`/home` 301 → `/`), verified; published gate 1440 0.06% / 360 0.41% (units included), wide 2560 1.5%; parity 15/15; health 98, 0 open P1; martech carried over with every part disabled. Runner done-check: complete.
