# Site guide — www.traderjoes.com → main--6accc8a9--aemcoder.aem.live

> Generated 2026-12-16 by `stardust/scripts/rollout/site-index.mjs` from the run's records. Edits here are
> overwritten; re-run it after changing the site. Read this first, then the files it points to.

This site was produced by an automated, AI-driven stardust run — a same-design migration: the old site's design was kept and only the platform changed, 2026-12-16. No person reviewed every detail; the decisions and checks are recorded in this folder and summarised below.

- **Pages:** 1 page in `content/` (1 verified), plus 2 other documents (/footer, /nav).
- **Blocks:** 12 in `blocks/`. **Redirects:** 40 rows in `stardust/redirects.tsv`.

These lists hold what the run recorded. They are a starting point, not a full audit: for a go-live or quality question,
check the code and `content/` too (stray files, hard-coded hosts, scripts that call into `stardust/`).

## Ask your agent

Open this repository with a coding agent; it reads this guide first. For example:

- "What is left before we can go live?"
- "Which pages use the `announcements` block, and what do I re-check if I change it?"
- "Build a new `landing` page from `design/`, using only declared looks."
- "Where does this site deliberately differ from www.traderjoes.com, and why?"
- "Which features ship in an interim form, and what does each one need?"
- "Add a block for a customer quote, with its contract in `design/components/`."
- "What did `/` contain on the old site?"
- "Where do the old URLs that changed now go?"

## Open before go-live

- Turn on the martech contract parts: set `enabled: true` on `consent.cmp` and on each route in `stardust/martech-contract.json` (Adobe Launch, GTM; Klaviyo needs a route if kept). Everything is scaffolded off; see `stardust/martech-handoff.md`.
- Decide the owner dynamics batch in `stardust/dynamic-features.md`: live product data (/api/graphql), index-driven vs curated carousels, podcast feed, and keeping the AEM model feed.
- Store locator API: wire the first-party store-locator API (alphaapi.brandify.com) into the header "My Store" panel. Today the panel ships as captured, with no search field (`stardust/chrome/header-decisions.json`, owner rows).
- Production domain: configure the production domain/CDN. Until then the `*.aem.live` and `*.aem.page` hosts send `x-robots-tag: noindex, nofollow`, which is the platform default.
- Proprietary font licensing: confirm the Cerebri Sans web licence covers this host and re-serve freight-text-pro via the owner's Adobe Fonts kit, or remove them as described in `fonts/LICENSING.md`.
- Scope debt: 39 internal nav/footer `/home/…` targets redirect (301) to the source site through the redirects sheet, and body links point at the source as absolute URLs. Migrate those pages or keep the redirects (`stardust/direction.md` § Decision — scope debt).
- Open P2, header search target: the build submits to `/home/search?q={q}`, the source to `/home`. Confirm the search target (frozen header, design-pass).
- AI-readability 58% (advisory): the gap is the client-loaded nav/footer fragments plus carousel clones and controls, which repeat text the same way the live source does. Kept for replica fidelity.
- R-01 — Proprietary webfonts self-hosted as captured (licensing alert) (deferred; `stardust/replica/inconsistency-register.md`).

Dynamic features shipped in an interim form or waiting on the owner (`stardust/dynamic-features.md`):

| Feature | Status | Decision |
|---|---|---|
| product data API (POST /api/graphql) | interim | product cards ship as captured; live product data is an owner decision |
| "What's New" / "Featured" carousels | interim | authored rows; index-driven vs curated is an owner decision |
| recipe cards (3) | interim | authored rows; same decision as #4 |
| Adobe Launch (assets.adobedtm.com) + Adobe Analytics / ECID (demdex) + everesttech | scaffolded-awaiting-owner | martech route `adobe-launch`, disabled; owner enables |
| GTM GTM-PK37XV6 + GA (UA-15671700, G-2HMPBJHQ41) | scaffolded-awaiting-owner | martech route `google-tag-manager`, disabled; owner enables |
| Klaviyo (static, static-tracking, static-forms, fast.a) | scaffolded-awaiting-owner | not in the server HTML nor in the Launch / GTM libraries — injected by the source's React bundle (klaviyo.js?company_id=YyBHyr); recorded in the martech hand-off, not routed; owner adds a route if it… |
| Inside Trader Joe's podcast feed (rss.libsyn.com, insidetjs.libsynpro.com) | interim | podcast links ship as captured links; a live feed is an owner decision |
| store-locator API (alphaapi.brandify.com) | interim | the header "store" control links to the source locator; rebuilding the locator is an owner decision |

## Deliberate differences from the old site

Anything not listed here was meant to match the old site; a difference that is not listed is a defect.

- **R-01** Proprietary webfonts self-hosted as captured (licensing alert) — deferred (`stardust/replica/inconsistency-register.md`)
- **Decision:** Decision — scope debt: internal targets redirected to source (E2, 2026-12-16) (`stardust/direction.md`)

## Blocks as delivered

Counted from the delivered `content/` documents. Each block's contract is `design/components/<name>.json`
(parts, author fields, looks). A variant marked `*` is used in content but not declared there; one marked `†` is
migration debt: a one-off look reproduced from the old site on the pages `stardust/replica/design-debt.json` lists.
Which page uses what: `stardust/site-index.json`, or
`node stardust/scripts/rollout/site-index.mjs --pages-using <block>`.

| Block | What it is | Pages | Variants used |
|---|---|---|---|
| announcements | "In Case You Missed It!" | 1 | — |
| hero | full-bleed banner | 1 | — |
| more-articles | "And There's More..." | 1 | — |
| podcast | podcast showcase card | 1 | — |
| product-carousel | "So, What Else Is New?" | 1 | — |
| read-it-eat | "Read It & Eat" | 1 | — |
| recipes | "Believe-Eat-Or-Not Recipes" | 1 | — |
| whats-new | "What's New?" single-slide post carousel | 1 | — |

In `blocks/` but used by no content document: widget.

## Building something new

Build new pages and blocks from the design system in `design/`, not from the old site or another block's CSS.

- **Intent and rules:** `design/DESIGN.md` and `design/PRODUCT.md`.
- **Values:** the tokens in `design/tokens/`, used through `styles/tokens.css`. Never hard-code a value a token holds; after a token change, regenerate with `node stardust/scripts/stardust/design-tokens.mjs css`.
- **Blocks:** reuse a block and its declared looks before writing a new one; its contract lists the parts and the fields an author fills. Never put a `†` look on a new page.
- **A new block gets a contract:** `node stardust/scripts/stardust/design-seed.mjs blocks` drafts one for each block folder without it; complete it before the block ships.
- **Before shipping:** `node stardust/scripts/stardust/design-validate.mjs design --drift --content content` compares each contract with its block's CSS and flags debt looks on pages the register does not list; the `*` marks above add what authors put in content.

Page types (`design/context.json`):

| Page type | What it is | Built from |
|---|---|---|
| landing | Home page | — |

## Where to look

| Question | Read |
|---|---|
| What is left to do, and what was verified | `stardust/rollout/report.md`, `stardust/rollout/dashboard/index.html` |
| Why the site is built the way it is | `stardust/direction.md`, `stardust/eds-conversion-log.md` |
| What happened, day by day | `stardust/journal.md` |
| How to build a new page or block | `design/`, § Building something new above |
| How a block is authored | `design/components/<name>.md` |
| Which pages use a block, which blocks a page uses | `stardust/site-index.json`, `content/` |
| Forms, search, listings, embeds | `stardust/dynamic-features.md`, `stardust/qa/dynamics-report.md` |
| Analytics, tags and consent | `stardust/martech-handoff.md` |
| Where an old URL went | `stardust/redirects.tsv` |
| What the old page contained | `stardust/current/pages` |
| How a page was compared with the old one | `stardust/replica/gates` |

When a record under `stardust/` and the code or `content/` disagree, the code and `content/` are what was delivered;
the records describe the plan and the checks at the time.

## Words the records use

| Term | Meaning |
|---|---|
| archetype | the one page per template that was rebuilt and checked first; the other pages of the template follow it |
| template | a group of source pages sharing one layout; also the `Template` page metadata |
| sibling | a page rendered from its template's archetype (Path A′) rather than rebuilt on its own |
| Path A / A′ / B | how a page was rendered: approved archetype / sibling of an archetype / one-off render |
| canon | the shared design decisions (chrome, buttons, cards, tokens) every page reuses |
| chrome | the header and footer, authored as the `nav` and `footer` documents |
| register | the inconsistency register: the only design changes a same-design migration was allowed to make |
| residual | a measured difference from the source that was accepted, with the reason recorded |
| gate | an automated comparison of the new page with the source (pixels, text, layout) that had to pass |
| round, iter | one gate attempt; `iter3` is the third |
| Δh | page height difference between source and new page, in pixels |
| unit | a repeated element (a card, a row) whose copies were checked one by one |
| interim | works now, with a simpler mechanism than the source (for example authored rows instead of a feed) |
| scaffolded-awaiting-owner | built and switched off until the owner supplies something (an endpoint, an id, a decision) |
| decided-out | deliberately not rebuilt (for example a signed-in area that stays on the old application) |
| content-pending | code delivered, page content not yet imported |
| EW1–EW10 | editability rules: block code moves authored elements instead of rebuilding them, so the editor keeps working |
| source parity | a quality finding the old site has too; recorded, not fixed by the migration |
| contract | a block's entry in `design/components/`: its parts, the fields an author fills, its looks |
| look | a declared visual variant of a block, set by a class on the block in content |
| migration debt | a one-off look reproduced from the old site on listed pages only; new content never uses it |

## What the repo still needs from `stardust/`

- `stardust/` is listed in `.hlxignore`: nothing in it is served or loaded by a page.
- `npm run lint:tokens` runs `node stardust/scripts/stardust/design-tokens.mjs check`: keep that file, or remove the script from `package.json`.
- Everything else is records and evidence. Keep it while questions about the migration are likely: it is what an agent reads to answer them.
- To re-run the checks, install the stardust plugin (`adobe/skills`) and run its `qa` skill against the live site. The comparison gates measure against the old site, so they only work while it is still online.
- `stardust/learnings.md` holds notes for the tool's maintainers (7 pending), not open items for this site.
