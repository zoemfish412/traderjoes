/**
 * hero — full-bleed banner: cover image behind a double-ruled card (title, lede, CTA).
 * Schema: stardust/eds-schema/index.json § hero__card. Decode tier: template-slotted.
 *
 * Authoring rows (classified by content, any order):
 *   - picture: cover image (first = desktop, second optional = mobile art direction < 848px)
 *   - h2/h1 title, lede paragraph, CTA paragraph (<strong><a> → .button.primary)
 */

function wrapNode(node, className) {
  const w = document.createElement('div');
  w.className = className;
  if (node) w.append(node);
  return w;
}

const media = (el) => (el.matches('picture, img') ? el : el.querySelector('picture, img'));

// #104: wrapTextNodes folds a media-led cell into ONE <p>; move its children back out
function expandWrapped(block) {
  block.querySelectorAll(':scope > div > div').forEach((cell) => {
    const kids = [...cell.children];
    if (kids.length !== 1 || kids[0].tagName !== 'P') return;
    const p = kids[0];
    if (!p.querySelector('picture, img') || !p.querySelector('p, h1, h2, h3, h4, h5, h6')) return;
    p.replaceWith(...p.childNodes);
  });
}

export default function decorate(block) {
  if (block.querySelector(':scope > .hero-card')) return;
  expandWrapped(block);
  const pics = [...block.querySelectorAll('picture, img')]
    .filter((p) => !(p.tagName === 'IMG' && p.closest('picture')))
    .map((p) => media(p));
  const heading = block.querySelector('h1, h2, h3');
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const ctas = paras.filter((p) => p.querySelector('a'));
  const ledes = paras.filter((p) => !p.querySelector('a'));

  const card = document.createElement('section');
  card.className = 'hero-card';
  if (heading) card.append(wrapNode(heading, 'hero-title'));
  ledes.forEach((p) => card.append(wrapNode(p, 'hero-description')));
  if (ctas.length) {
    const actions = wrapNode(null, 'hero-actions');
    actions.append(...ctas);
    card.append(actions);
  }

  const image = wrapNode(null, 'hero-image');
  pics.forEach((p, i) => {
    const w = wrapNode(p, i === 0 && pics.length > 1 ? 'hero-image-desktop' : 'hero-image-mobile');
    if (pics.length === 1) w.className = 'hero-image-any';
    else if (i > 1) w.className = 'hero-image-extra';
    const img = p.matches('img') ? p : p.querySelector('img');
    if (img) img.loading = 'eager';
    image.append(w);
  });
  block.replaceChildren(card, image);
}
