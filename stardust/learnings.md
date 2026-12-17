# Learnings — www.traderjoes.com/home → aem-eds replica rollout

Per-run ledger (format: `skills/stardust/reference/learnings.md`). Written by rollout Phase H, 2026-12-16.

### Gate round measured stale preview code right after a push
- failure class: stale-measurement (the .aem.page CDN served the pre-push block JS under the plain URL)
- evidence: foundation unit, 2026-12-16. After the C0 fix push, the published gate round pub2 on `main--6accc8a9--aemcoder.aem.page/` measured the old code, with results identical to pub1. For about a minute after `git push`, the plain URL served the old `blocks/header/header.js`. A `?cb=` cache-buster fetch showed the new code, which hid the problem. pub3 measured the fix (`stardust/rollout/agent-notes.md` 20:29:57Z: "pub2 measured stale CDN code, not counted").
- proposed change: `skills/replica/reference/source-fidelity-gate.md` § The published-origin gate (EDS pipeline deltas). Before any gate round after a push, poll the PLAIN block URLs (no query string) until they serve the pushed bytes, for example a content hash or a marker from the diff. Never confirm freshness with a `?cb=` fetch. If a round's numbers are identical to the previous round, flag it as stale and do not count it as a fix result.
- status: pending

### aem.live kept serving pre-push block JS for 30+ minutes
- failure class: stale-measurement (production CDN TTL; no unauthenticated purge)
- evidence: commit `a486426` (Escape handler in `blocks/header/header.js`) was pushed at about 21:01Z. The dynamics-check on aem.live at 21:17Z still FAILed "Escape closes: false", while the preview run passed 15/15. `curl -I https://main--6accc8a9--aemcoder.aem.live/blocks/header/header.js` returned `Last-Modified 20:25:42 GMT`, `Cache-Control: max-age=7200` and an `Age` that kept growing (1708 s at report time). `.aem.page` served `Last-Modified 20:49:19 GMT`. An unauthenticated admin `/code` POST to refresh returned 401.
- proposed change: `skills/rollout/SKILL.md` § Phase D2 — Dynamic features (and § Phase E — Full-site verify). After a code push, gate dynamic and behaviour checks on `.aem.page` first. Re-run on aem.live only when `Last-Modified` on the changed block file is later than the push, or after an authenticated code-bus refresh. Record a live FAIL that passes on preview as "fixed, awaiting CDN", not as a regression.
- status: pending

### Gate capture caught the hero image mid-decode
- failure class: capture-gap (screenshot taken before image decode finished)
- evidence: foundation published gate pub3 at 1440 measured 7.67% pixel diff, with the hero showing a garbled mosaic. A re-run measured 0.06% (`stardust/rollout/progress.json` units.foundation.gates.1440: "hero image decode artifact in capture; pub1 1.59%").
- proposed change: `skills/replica/reference/source-fidelity-gate.md` § Hardening rules (false-measurement traps). Before stitching, await `img.decode()` (or `complete && naturalWidth`) for every in-viewport image. When a single band's diff spikes, re-capture once before counting the round.
- status: pending

### Chrome defects only the published-origin foundation gate caught
- failure class: silent-render (chrome semantics and position passed local checks)
- evidence: foundation gate pub1 on preview (`stardust/rollout/agent-notes.md` 20:16:07Z) found four defects that local checks had not flagged. Header role swaps: the mega-nav rendered as links (16 red). The header was static instead of fixed. The consent "Got It" rendered as a `<p>`, so the gate's consent selector could not click it. Footer aria-labels were missing. All four were fixed in the C0 pass (20:25:22Z).
- proposed change: `skills/deploy/reference/step-6-chrome.md` § 6. Before the push, run a local chrome-semantics check: element roles and tags of nav controls versus the source, computed `position` of the header, consent dismiss control as a `<button>` matching the gate's consent selector, and accessible names of footer links. Do not leave the published foundation gate as the first check of these.
- status: pending

### dynamics-check.mjs exits 0 when a check fails
- failure class: silent-pass (exit code not wired to the result)
- evidence: D2 on aem.live, 14/15 with the store panel Escape check FAILing, exited 0. `skills/dynamics/scripts/dynamics-check.mjs` main ends with `setTimeout(() => process.exit(pass === results.length ? 0 : 1), 200).unref()`. The unref'd timer never fires, so the process exits 0 naturally.
- proposed change: `skills/dynamics/reference/parity-report.md` § Rules: callers read the pass count (`pass N · fail M`), never the exit code. Fix the script by setting `process.exitCode` instead of an unref'd timer.
- status: pending

### Coverage path stayed `/home` when the page was delivered at `/index`
- failure class: index-empty (served sitemap mismatched the assembled set)
- evidence: the page was delivered as DA `/index` (root), but the coverage row path stayed `/home`, so the assembled sitemap did not match the served one. This was resolved in D-site by setting the coverage path to `/` (`stardust/journal.md` § D-site).
- proposed change: `skills/rollout/reference/coverage-model.md` § Rows added outside the migrated tree / § Idempotency rules. When the delivery path differs from the source path (root delivery), write the delivered path (`/`) into the coverage row at Phase A or C and keep the source path as `sourcePath`. Phase D checks the served sitemap against delivered paths.
- status: pending

### Body and chrome links to out-of-scope source pages 404 on the new host
- failure class: path-safety (source-relative links outside the migrated set)
- evidence: the first `verify.mjs` on aem.live failed home because 30 body links were source-relative `/home/…` and returned 404. The body links were repointed to absolute `https://www.traderjoes.com/home/…` (E). The nav and footer carried 39 internal `/home/…` targets, which were redirected with 301 to the source through the redirects sheet (E2; `stardust/direction.md` § Decision — scope debt). The rendered audit then found 0 × 404.
- proposed change: `skills/rollout/reference/delivery-gates.md` § Gate 3 — Path-safety. In a scoped (bounded) rollout, list every internal href outside the delivered set at Phase A. Body links become absolute source URLs. Chrome links get one redirects-sheet row each (path-only Source, query passed through), recorded as scope debt in `direction.md`. Phase E verify includes `/nav` and `/footer` hrefs, not only the body.
- status: pending
