# EDS conversion log — www.traderjoes.com

- 2026-12-16 — **Publish decision: publish** (owner decision given with the run). Every delivered page, the redirects sheet and the chrome documents (nav, footer and locale variants) go live on the aem.live origin.

## home archetype (C-archetype unit) — delivered at /index (site root), /home → / via /redirects

- Content: `content/index.html`, encoded from the approved prototype by
  `stardust/.work/rollout/probes/encode-home.mjs` (text verbatim); images rehosted to DA
  `media/home` (26, 1280 renditions; hero mobile art direction IGvert as a second picture).
- Blocks (all new; boilerplate `cards`/`columns` removed, `hero` replaced):
  hero (template-slotted), whats-new (reconstructive, slick-style carousel), podcast
  (template-slotted), recipes (reconstructive; slider < 848px, variant word cell 2,
  @ew-exempt), more-articles, read-it-eat, announcements, product-carousel (reconstructive).
- Section 2 holds default-content h1 + whats-new + podcast; the two-column row layout lives in
  whats-new.css (`.whats-new-container`). Decorative assets in block folders (hero banner bg,
  recipe label/lines/tape).
- Carousel offsets computed from CSS geometry (% / fixed px), not offsetLeft (offsetLeft at
  decorate time read a pre-layout value and misplaced the track).
- No meta description authored: source has none (verbatim rule).
- Gates: block-roundtrip --ew 0 structural, EW 88/91 (3 exempt); qa-gate FAIL only on header
  harness artefacts (nav images/size under local proxy); davids-model 0 red; delivery-lint 0 P0/P1.
