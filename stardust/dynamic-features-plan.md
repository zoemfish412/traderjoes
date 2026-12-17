# Dynamic features plan — www.traderjoes.com /home

- **Phase static (now):** every row ships as authored content / links (static first). Verification: the source-fidelity gate (content-diff, pixel) on the archetype.
- **Phase tags:** `martech-scaffold.mjs` writes `scripts/martech.js` from `stardust/martech-contract.json` (all parts disabled); `dynamics-check.mjs` verifies `/` requests no tag host. Owner enables routes (`stardust/martech-handoff.md`). Effort: owner, minutes.
- **Phase data (owner decision):** product/listing feeds (#3–#5), podcast feed (#10), store locator (#11). Not scheduled until decided.
