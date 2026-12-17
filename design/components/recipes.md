---
id: recipes
version: 0.1.0
lifecycle: interim
---

# Recipes

## 1. Requirements

## 2. Rules and reasons

"Believe-Eat-Or-Not Recipes": recipe cards (label flag, handwritten title, taped
photo, clamped description, serves/time line) + CTA. A plain three-up list at >= 848px,
a slick-style one-card slider below it (clones, arrows), as on the source.
Schema: stardust/eds-schema/index.json § section--recipes. Decode tier: reconstructive.

Authoring rows:
  1. head — h2 section title + optional icon picture
  2..N. one row per recipe — cell 1: label paragraph, h3 holding the recipe link
     (card-as-link, EW6), picture, description paragraph(s), list of facts (serves, time);
     cell 2 (optional): colour variant word
  last. CTA paragraph (<strong><a> → .button.primary)

@ew-exempt variant word (cell 2) — never displayed
