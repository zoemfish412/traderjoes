# Font licensing — REQUIRED BEFORE GOING LIVE

| File | Family | Foundry / source | Licence | Status |
|---|---|---|---|---|
| CerebriSans-Regular.woff2, CerebriSans-Bold.woff2 | Cerebri Sans 400/700 | Latinotype (source site clientlib) | commercial | owner must confirm the web licence covers this host |
| freight-text-pro-400/500/500i/700.woff2 | freight-text-pro | Adobe Fonts kit (domain-bound) | Adobe Fonts | re-serve via the owner's Adobe Fonts kit, or confirm self-hosting rights |
| Kalam-Regular.woff2 | Kalam 400 | Indian Type Foundry (Google Fonts) | SIL OFL 1.1 | none |

Remove path: delete the proprietary `.woff2` files and their `@font-face` rules in
`styles/fonts.css`; the token stacks (`--sans`, `--serif` in design/tokens) fall back to the
metric-matched `cerebri-sans-fallback` / `freight-text-pro-fallback` faces in `styles/styles.css`.
See also stardust/replica/fonts-licensing.md (register entry R-01).
