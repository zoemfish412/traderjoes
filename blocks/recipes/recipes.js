/**
 * recipes — "Believe-Eat-Or-Not Recipes": recipe cards (label flag, handwritten title, taped
 * photo, clamped description, serves/time line) + CTA. A plain three-up list at >= 848px,
 * a slick-style one-card slider below it (clones, arrows), as on the source.
 * Schema: stardust/eds-schema/index.json § section--recipes. Decode tier: reconstructive.
 *
 * Authoring rows:
 *   1. head — h2 section title + optional icon picture
 *   2..N. one row per recipe — cell 1: label paragraph, h3 holding the recipe link
 *      (card-as-link, EW6), picture, description paragraph(s), list of facts (serves, time);
 *      cell 2 (optional): colour variant word
 *   last. CTA paragraph (<strong><a> → .button.primary)
 *
 * @variants cell 2: tan-white | tan-blue | tan (default by position: tan-white, tan-blue, tan)
 * @ew-exempt variant word (cell 2) — never displayed
 */

const VARIANTS = ['tan-white', 'tan-blue', 'tan'];
const ARROW = {
  prev: '<svg aria-hidden="true" focusable="false" width="23" height="20" viewBox="0 0 23 20" '
    + 'xmlns="http://www.w3.org/2000/svg" fill="#000000"><path d="M9.38708 19.7903L9.29291 '
    + '19.7071L0.292908 10.7071C-0.0675763 10.3467 -0.0953082 9.77936 0.209717 9.38707L0.292908 '
    + '9.29284L9.29291 0.292837C9.68343 -0.0976829 10.3166 -0.0976829 10.7071 0.292837C11.0676 '
    + '0.653327 11.0953 1.22062 10.7903 1.61291L10.7071 1.70714L3.41498 9.00097L22 8.99999C22.5523 '
    + '8.99999 23 9.44771 23 9.99999C23 10.5523 22.5523 11 22 11L3.41498 11.001L10.7071 '
    + '18.2928C11.0676 18.6533 11.0953 19.2206 10.7903 19.6129L10.7071 19.7071C10.3466 20.0676 '
    + '9.77938 20.0953 9.38708 19.7903Z"></path></svg>',
  next: '<svg aria-hidden="true" focusable="false" width="23" height="20" viewBox="0 0 23 20" '
    + 'xmlns="http://www.w3.org/2000/svg" fill="#000000"><path d="M13.6129 0.209727L13.7071 '
    + '0.292857L22.7071 9.29286C23.0676 9.65335 23.0953 10.2206 22.7903 10.6129L22.7071 '
    + '10.7072L13.7071 19.7072C13.3166 20.0977 12.6834 20.0977 12.2929 19.7072C11.9324 19.3467 '
    + '11.9047 18.7794 12.2097 18.3871L12.2929 18.2929L19.585 10.999L1 11C0.447715 11 0 10.5523 '
    + '0 10C0 9.44773 0.447715 9.00001 1 9.00001L19.585 8.99903L12.2929 1.70716C11.9324 1.34667 '
    + '11.9047 0.779385 12.2097 0.387095L12.2929 0.292857C12.6534 -0.0676231 13.2206 -0.095293 '
    + '13.6129 0.209727Z"></path></svg>',
};

// true when node a sits before node b in document order
function isBefore(a, b) {
  const range = document.createRange();
  range.selectNode(a);
  return range.comparePoint(b, 0) === 1;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

function wrapNode(node, className, tag = 'div') {
  const w = el(tag, className);
  if (node) w.append(node);
  return w;
}

function stripInstrumentation(node) {
  node.querySelectorAll('[data-prose-index], [data-image-index]').forEach((n) => {
    n.removeAttribute('data-prose-index');
    n.removeAttribute('data-image-index');
  });
  node.removeAttribute('data-prose-index');
  return node;
}

const words = (n) => (n ? n.textContent.replace(/\s+/g, ' ').trim() : '');

function buildHeader(row) {
  const header = el('div', 'section-header');
  if (!row) return header;
  const heading = row.querySelector('h1, h2, h3, h4, h5, h6');
  const pic = row.querySelector('picture') || row.querySelector('img');
  if (heading) header.append(wrapNode(heading, 'section-title'));
  if (pic) {
    header.classList.add('section-header-icon');
    header.append(wrapNode(pic, 'section-image', 'span'));
  }
  return header;
}

function buildRecipe(row, index) {
  const cells = [...row.children];
  const word = cells.slice(1).map((c) => words(c).toLowerCase())
    .find((w) => VARIANTS.includes(w));
  const variant = word || VARIANTS[index % VARIANTS.length];
  const heading = row.querySelector('h2, h3, h4, h5, h6');
  const anchor = heading ? heading.querySelector('a[href]') : null;
  const pic = row.querySelector('picture') || row.querySelector('img');
  const facts = row.querySelector('ul, ol');
  const paras = [...(cells[0] || row).querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const labels = paras.filter((p) => heading
    && isBefore(p, heading));
  const descs = paras.filter((p) => !labels.includes(p));

  const article = el('article', 'recipe');
  const link = el('a', `recipe-link recipe-${variant}`);
  if (anchor) {
    link.href = anchor.getAttribute('href');
    link.setAttribute('aria-label', `${labels.map(words).join(' ')} ${words(heading)}`.trim());
    anchor.replaceWith(...anchor.childNodes);
  }
  labels.forEach((p) => link.append(wrapNode(p, 'recipe-label')));
  if (heading) link.append(wrapNode(wrapNode(heading, 'recipe-title'), 'recipe-header', 'header'));
  if (pic) link.append(wrapNode(pic, 'recipe-img'));
  const footer = el('div', 'recipe-footer');
  const desc = el('div', 'recipe-desc');
  desc.append(...descs);
  footer.append(desc);
  if (facts) footer.append(wrapNode(facts, 'recipe-complexity'));
  link.append(footer);
  article.append(link);
  const li = el('li', `recipes-item recipes-item-${(index % 3) + 1}`);
  li.append(article);
  return li;
}

function cloneOf(item) {
  const c = stripInstrumentation(item.cloneNode(true));
  c.className = 'recipes-item recipes-item-clone';
  c.setAttribute('aria-hidden', 'true');
  c.querySelectorAll('a, button').forEach((n) => n.setAttribute('tabindex', '-1'));
  return c;
}

/* The source initialises slick only below 848px; above it the recipes are a plain list. */
function initSlider(wrap, list, items) {
  const desktop = window.matchMedia('(width >= 848px)');
  let i = 0;
  let arrows = [];
  const go = (n) => {
    i = (n + items.length) % items.length;
    list.style.transform = desktop.matches ? '' : `translateX(${8 - (2 + i) * 294}px)`;
    items.forEach((it, k) => {
      if (!desktop.matches && k !== i) it.setAttribute('aria-hidden', 'true');
      else it.removeAttribute('aria-hidden');
    });
  };
  const sync = () => {
    arrows.forEach((a) => a.remove());
    arrows = [];
    list.querySelectorAll(':scope > .recipes-item-clone').forEach((c) => c.remove());
    if (!desktop.matches) {
      items.slice(items.length - 2).forEach((r) => list.insertBefore(cloneOf(r), items[0]));
      items.forEach((r) => list.append(cloneOf(r)));
      ['prev', 'next'].forEach((dir) => {
        const b = el('button', `carousel-arrow carousel-arrow-${dir} recipes-arrow`);
        b.type = 'button';
        const label = dir === 'prev' ? 'Previous page' : 'Next page';
        b.innerHTML = `${ARROW[dir]}<span class="visually-hidden">${label}</span>`;
        b.addEventListener('click', () => go(dir === 'prev' ? i - 1 : i + 1));
        if (dir === 'prev') wrap.prepend(b);
        else wrap.append(b);
        arrows.push(b);
      });
    }
    go(0);
  };
  sync();
  desktop.addEventListener('change', sync);
}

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
  if (block.querySelector(':scope > .recipes-slider')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const head = rows.find((r) => r.querySelector('h1, h2') && !r.querySelector('h3'));
  const cards = rows.filter((r) => r !== head && r.querySelector('h3, h4'));
  const rest = rows.filter((r) => r !== head && !cards.includes(r));

  const header = buildHeader(head);
  const wrap = el('div', 'recipes-slider');
  const viewport = el('div', 'recipes-viewport');
  const list = el('ul', 'recipes-list');
  const items = cards.map((r, i) => buildRecipe(r, i));
  list.append(...items);
  viewport.append(list);
  wrap.append(viewport);

  const btnWrap = el('div', 'btn-wrap');
  rest.forEach((r) => btnWrap.append(...[...r.querySelectorAll(':scope > div')]
    .flatMap((c) => [...c.children])));
  block.replaceChildren(header, wrap);
  if (btnWrap.children.length) block.append(btnWrap);
  if (items.length) initSlider(wrap, list, items);
}
