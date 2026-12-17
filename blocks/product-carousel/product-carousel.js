/**
 * product-carousel — "So, What Else Is New?": product cards (image, category, title, price,
 * add-to-list control) in a slick-style carousel (three per page at >= 848px, one centred
 * card below), plus a side image.
 * Schema: stardust/eds-schema/index.json § featured. Decode tier: reconstructive.
 *
 * Authoring rows:
 *   1. head — h2 section title
 *   2..N. one row per product — picture | category paragraph (link), heading holding the
 *      product link, price paragraph (<strong>price</strong>/unit)
 *   last. a row with only a picture: side image
 */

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

const PLUS = '<svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 22 22" '
  + 'fill="#AF0006" xmlns="http://www.w3.org/2000/svg"><path fill="#AF0006" d="M13 6V10.999L18 '
  + '11V13L13 12.999V18H11V12.999L6 13V11L11 10.999V6H13Z"></path></svg>';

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

// price paragraph "<strong>$5.99</strong>/14 Oz": the unit text after the price gets its own span
function splitUnit(p) {
  const strong = p.querySelector('strong');
  if (!strong || strong.parentElement !== p) return p;
  strong.classList.add('product-price-value');
  const rest = [];
  let n = strong.nextSibling;
  while (n) { rest.push(n); n = n.nextSibling; }
  if (rest.some((x) => x.textContent.trim())) {
    const unit = el('span', 'product-price-unit');
    unit.append(...rest);
    p.append(unit);
  }
  return p;
}

function buildProduct(row) {
  const product = el('section', 'product');
  const heading = row.querySelector('h2, h3, h4, h5, h6');
  const anchor = heading ? heading.querySelector('a[href]') : null;
  const pic = row.querySelector('picture') || row.querySelector('img');
  const paras = [...row.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const before = paras.filter((p) => heading
    && isBefore(p, heading));
  const after = paras.filter((p) => !before.includes(p));

  const imageWrap = el('div', 'product-img');
  const imageLink = el('a', 'product-img-link');
  if (anchor) imageLink.href = anchor.getAttribute('href');
  if (pic) imageLink.append(pic);
  imageWrap.append(imageLink);
  product.append(imageWrap);
  const info = el('div', 'product-info');
  before.forEach((p) => info.append(wrapNode(p, 'product-category-text')));
  if (heading) info.append(wrapNode(heading, 'product-title-text'));
  after.forEach((p) => info.append(wrapNode(splitUnit(p), 'product-price')));
  const btnWrap = el('div', 'product-btn-wrap');
  const btn = el('button', 'btn btn-rounded btn-size-s product-button');
  btn.type = 'button';
  btn.innerHTML = '<span class="btn-arrow-left" aria-hidden="true"></span>'
    + `<span class="btn-icon">${PLUS}</span>add to list`;
  btnWrap.append(btn);
  info.append(btnWrap);
  product.append(info);
  return product;
}

function cloneOf(slide) {
  const c = stripInstrumentation(slide.cloneNode(true));
  c.classList.remove('slick-active', 'slick-current');
  c.classList.add('carousel-slide-clone');
  c.setAttribute('aria-hidden', 'true');
  c.querySelectorAll('a, button').forEach((n) => n.setAttribute('tabindex', '-1'));
  return c;
}

function arrow(dir) {
  const b = el('button', `carousel-arrow carousel-arrow-${dir}`);
  b.type = 'button';
  const label = dir === 'prev' ? 'Previous page' : 'Next page';
  b.innerHTML = `${ARROW[dir]}<span class="visually-hidden">${label}</span>`;
  return b;
}

function initCarousel(carousel, track, real, dots) {
  const desktop = window.matchMedia('(width >= 848px)');
  let page = 0;
  const perView = () => (desktop.matches ? 3 : 1);
  const pages = () => Math.ceil(real.length / perView());
  const go = (p) => {
    page = (p + pages()) % pages();
    // slide geometry is fixed by the CSS: 33.3333% per slide >= 848px, 248px centred below
    track.style.transform = desktop.matches
      ? `translateX(${-(3 + page * 3) * 33.3333}%)`
      : `translateX(calc(50% - ${124 + (2 + page) * 248}px))`;
    dots.forEach((d, i) => d.classList.toggle('slick-active', i === page));
    real.forEach((s, i) => {
      const on = i >= page * perView() && i < (page + 1) * perView();
      s.classList.toggle('slick-active', on);
      s.classList.toggle('slick-current', i === page * perView());
    });
  };
  const sync = () => {
    track.querySelectorAll(':scope > .carousel-slide-clone').forEach((c) => c.remove());
    const lead = desktop.matches ? 3 : 2;
    real.slice(real.length - lead).forEach((r) => track.insertBefore(cloneOf(r), real[0]));
    real.forEach((r) => track.append(cloneOf(r)));
    go(0);
  };
  carousel.querySelector('.carousel-arrow-prev').addEventListener('click', () => go(page - 1));
  carousel.querySelector('.carousel-arrow-next').addEventListener('click', () => go(page + 1));
  dots.forEach((d, i) => d.querySelector('button').addEventListener('click', () => go(i)));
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
  if (block.querySelector(':scope > .featured-body')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const head = rows.find((r) => r.querySelector('h1, h2, h3') && !r.querySelector('a[href]'));
  const products = rows.filter((r) => r !== head && r.querySelector('h2, h3, h4, h5, h6'));
  const rest = rows.filter((r) => r !== head && !products.includes(r));

  const header = el('div', 'section-header featured-header');
  const title = head ? head.querySelector('h1, h2, h3, h4, h5, h6') : null;
  if (title) header.append(wrapNode(title, 'section-title'));

  const body = el('div', 'featured-body');
  const slider = el('div', 'featured-slider');
  const carousel = el('div', 'carousel carousel-products');
  const list = el('div', 'carousel-list');
  const track = el('ul', 'carousel-track');
  const real = products.map((r) => {
    const li = el('li', 'carousel-slide');
    li.append(buildProduct(r));
    return li;
  });
  track.append(...real);
  list.append(track);
  const dotsList = el('ul', 'carousel-dots');
  const dots = Array.from({ length: Math.ceil(real.length / 3) }, (_, i) => {
    const li = el('li');
    const b = el('button');
    b.type = 'button';
    b.textContent = String(i + 1);
    li.append(b);
    return li;
  });
  dotsList.append(...dots);
  carousel.append(arrow('prev'), list, arrow('next'), dotsList);
  slider.append(carousel);
  body.append(slider);
  rest.forEach((r) => {
    const pic = r.querySelector('picture') || r.querySelector('img');
    if (pic) body.append(wrapNode(pic, 'featured-img'));
    else body.append(...[...r.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]));
  });
  block.replaceChildren(header, body);
  if (real.length) initCarousel(carousel, track, real, dots);
}
