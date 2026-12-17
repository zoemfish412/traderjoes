---
_provenance:
  writtenBy: stardust:replica
  writtenAt: 2026-12-16T18:18:32Z
  againstInput: https://www.traderjoes.com/home
  readArtifacts:
    - stardust/current/pages/home.json
---

# Direction — preserve mode (same-design migration)

Mode: PRESERVE. The target spec is the captured current state of https://www.traderjoes.com/home,
promoted mechanically (no direct invocation, no creative decisions).

Synthesized (bounded-single): current/pages/home.json + Phase-3 CSS lift (stardust/prototypes/home-proposed.css) → design/ (at 2026-12-16T19:34:15Z).

Permitted deltas: ONLY the entries of stardust/replica/inconsistency-register.md (empty — pure replica).

Fidelity: ia verbatim · design verbatim · content verbatim.

Hands-off: activated 2026-12-16T18:18:32Z (`--hands-off`); approvals recorded as `approvedBy: hands-off` only after all gates pass. Roster: 1 page (scope fixed by the run's site plan). Publish decision: publish (owner, recorded in stardust/eds-conversion-log.md).

## Decision — scope debt: internal targets redirected to source (E2, 2026-12-16)

The page scope is fixed to `/home` (delivered at `/`). The `/nav` and `/footer` docs link to 39 internal `/home/…` targets that are outside the declared caps (scope extension, not a capture gap; `stardust/state.json` holds one page and no `captureGaps`). The chrome hrefs are not rewritten: `footer.js` opens cross-origin links in a new tab, so absolute hrefs would change chrome behaviour, and root-relative hrefs stay identical to the source. Instead the published redirects sheet (DA `/redirects`, mirrored in `stardust/redirects.tsv`) has one 301 row per target: Source `/home/<path>` → Destination `https://www.traderjoes.com/home/<path>`. Query strings are kept out of Source. EDS matches on the path and passes the query through to the destination (checked on aem.live for `/home/recipes?page=1&categories=lunch` and the `?filters=…` links). Paths match case-sensitively, so `/home/FAQ` redirects and `/home/faq` returns 404. The `/home` → `/` row stays. Logo links in nav and footer were normalized from `/home` to `/` by localize-links. The header picks out the logo by section role, and footer.js treats `/` and `/home` the same, so this is a content-only change. Body links stay absolute, as decided in Phase E.

Scope-debt list (39): `/home/FAQ`, `/home/about-us`, `/home/accessibility`, `/home/announcements`, `/home/careers`, `/home/contact-us`, `/home/discover`, `/home/discover/entertaining`, `/home/discover/guides`, `/home/discover/stories`, `/home/ff`, `/home/gift-card-balance-inquiry`, `/home/neighborhood-shares`, `/home/podcast`, `/home/privacy-policy`, `/home/products`, `/home/products/category`, `/home/products/category/bakery-11`, `/home/products/category/beverages-182`, `/home/products/category/cheese-29`, `/home/products/category/dairy-and-eggs-44`, `/home/products/category/dips-sauces-and-dressings-59`, `/home/products/category/everything-else-215`, `/home/products/category/flowers-and-plants-203`, `/home/products/category/food-8`, `/home/products/category/for-the-pantry-137`, `/home/products/category/fresh-fruits-and-veggies-113`, `/home/products/category/fresh-prepared-foods-80`, `/home/products/category/from-the-freezer-95`, `/home/products/category/meat-seafood-and-plant-based-122`, `/home/products/category/products-2`, `/home/products/category/snacks-and-sweets-167`, `/home/recipes`, `/home/search`, `/home/shopping-list`, `/home/store-search`, `/home/subscribe`, `/home/terms-of-use`, `/home/transparency-in-supply-chains-act`.
