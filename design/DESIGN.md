---
name: "Trader Joe's"
colors:
  ink: "#2c2c2c"
  red-default: "#af0006"
  red-bright: "#c81e24"
  brown: "#834427"
  button-border: "#a5684d"
  cream: "#f8f8f2"
  rule: "#d8d8d8"
---

# Trader Joe's

<!-- stardust:provenance writtenBy: stardust:replica · mode: bounded-single ·
     synthesizedFrom: stardust/current/pages/home.json, stardust/prototypes/home-proposed.css -->

Descriptive spec of the captured home page (https://www.traderjoes.com/home), synthesized from the gated
prototype's lifted CSS. Every value below traces to a lifted declaration; nothing here is a design decision.

## Colour

Ink `#2c2c2c` for headings and body text; Trader Joe's red `#af0006` for links, button labels and accents
(`#c81e24` brighter variant); brown `#834427` for eyebrows and dates; button border `#a5684d`; cream `#f8f8f2`
as the hover fill of buttons; rule grey `#d8d8d8`. Page background white.

## Typography

Three families: Cerebri Sans (UI, navigation, body, buttons), freight-text-pro (serif headings: h2 35/48,
h3 22/27; 24/30 and 20/25 below 847 px) and Kalam (handwritten recipe-card titles, 27/40 weight 100).

## Layout

Content container 1074 px max with 25 px side padding (1024 px content at 1440). Header 92 px tall
(82 px at mobile), sticky on scroll. Sections stack vertically: hero, cookie notice, What's New / Featured
carousels, recipes, Fearless Flyer, Ask TJ, podcast, footer.

## Components

Buttons: white, 1 px `#a5684d` border, uppercase 16/24 bold label in red, 8 px offset shadow
`rgba(44,44,44,.2)`, corner brackets as pseudo-elements; hover thickens the border to 2 px, fills cream and
grows the shadow to 10 px. Secondary button: grey `#a0a0a0` border, 14/18, no shadow.
