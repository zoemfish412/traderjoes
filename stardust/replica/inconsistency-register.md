# Inconsistency register — www.traderjoes.com

The ONLY permitted design deltas. Empty — pure replica (no audit requested, no `--register` items).

## R-01 — Proprietary webfonts self-hosted as captured (licensing alert)

- **Evidence:** live page loads Cerebri Sans Regular/Bold (`/etc.clientlibs/trjo/clientlibs/clientlib-react/resources/static/media/CerebriSans*.woff2`) and freight-text-pro 400/500/500i/700 (Adobe Fonts kit `use.typekit.net/fah4plx.css`, `jkb7yeb.css`, `lyt7ahr.css`); spec `stardust/replica/spec/home-1440.json` fonts: "Cerebri Sans" ×104, freight-text-pro ×22, Kalam ×3. Files harvested from the page's own responses into `stardust/prototypes/assets/fonts/`.
- **Finding:** Cerebri Sans (commercial foundry licence) and freight-text-pro (Adobe Fonts, domain-bound kit) are proprietary faces; self-hosting them on the new platform needs the owner's licence confirmation. Kalam is OFL (no alert).
- **Minimal change:** none to the rendering — faces ship as-is (same families, weights, styles; brand family first in every stack, source fallbacks after). Licensing alert recorded in `stardust/replica/fonts-licensing.md`; deploy's remove/replace path applies only if the licence is refused.
- **Status:** deferred
- **Where:** all page types (site-wide typography: header, body, footer)
