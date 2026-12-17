# Fonts licensing alert — www.traderjoes.com replica

The prototype self-hosts the source's own font files as captured (fonts policy: same families,
weights and styles; no derived files). Two of the three families are proprietary:

| Family | Faces shipped | Source | Licence | Action |
|---|---|---|---|---|
| Cerebri Sans | 400, 700 | site clientlib (`CerebriSansRegular/Bold.woff2`) | commercial (Latinotype) | owner must confirm web-licence covers the new host |
| freight-text-pro | 400, 500, 500 italic, 700 | Adobe Fonts kit (fah4plx / jkb7yeb / lyt7ahr) | Adobe Fonts, domain-bound | re-serve via the owner's Adobe Fonts kit on the new domain, or confirm self-hosting rights |
| Kalam | 400 | site clientlib (`KalamRegular.woff2`) | SIL OFL 1.1 | none |

Files: `stardust/prototypes/assets/fonts/`. Register entry: R-01 (deferred). Until confirmed, deploy
must carry its licensing banner and hand-off line; the remove path (fallback stacks
`Helvetica, sans-serif` / `serif`) is deploy's.
