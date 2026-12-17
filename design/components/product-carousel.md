---
id: product-carousel
version: 0.1.0
lifecycle: interim
---

# Product carousel

## 1. Requirements

## 2. Rules and reasons

"So, What Else Is New?": product cards (image, category, title, price,
add-to-list control) in a slick-style carousel (three per page at >= 848px, one centred
card below), plus a side image.
Schema: stardust/eds-schema/index.json § featured. Decode tier: reconstructive.

Authoring rows:
  1. head — h2 section title
  2..N. one row per product — picture | category paragraph (link), heading holding the
     product link, price paragraph (<strong>price</strong>/unit)
  last. a row with only a picture: side image
