/**
 * whats-new — "What's New?" single-slide post carousel (slick-style: clones, arrows, dots).
 * Schema: stardust/eds-schema/index.json § section (What's New?). Decode tier: reconstructive.
 *
 * Authoring rows:
 *   1. head — h2 section title + optional icon picture
 *   2..N. one row per post — picture, h3 holding the post link (card-as-link, EW6),
 *      description paragraphs (any cell)
 * The section's h1 (default content) and the podcast block share this section; their
 * two-column row layout lives in this block's CSS (.whats-new-container).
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

const media = (n) => (n.matches('picture, img') ? n : n.querySelector('picture'))
  || n.querySelector('img');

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

function buildPost(row) {
  const article = el('article', 'post');
  const heading = row.querySelector('h2, h3, h4, h5, h6');
  const pic = row.querySelector('picture') || row.querySelector('img');
  const anchor = heading ? heading.querySelector('a[href]') : null;
  const link = el('a', 'post-link');
  if (anchor) {
    link.href = anchor.getAttribute('href');
    anchor.replaceWith(...anchor.childNodes);
  }
  if (pic) link.append(wrapNode(media(pic), 'post-image', 'span'));
  if (heading) link.append(wrapNode(heading, 'post-title'));
  article.append(link);
  const desc = el('div', 'post-description');
  [...row.querySelectorAll('p, ul, ol')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim())
    .forEach((p) => desc.append(p));
  if (desc.children.length) article.append(desc);
  return article;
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
  const go = (p) => {
    page = (p + real.length) % real.length;
    const lead = desktop.matches ? 1 : 2;
    track.style.transform = `translateX(${-(lead + page) * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('slick-active', i === page));
    real.forEach((s, i) => {
      s.classList.toggle('slick-active', i === page);
      s.classList.toggle('slick-current', i === page);
    });
  };
  const sync = () => {
    track.querySelectorAll(':scope > .carousel-slide-clone').forEach((c) => c.remove());
    const lead = desktop.matches ? 1 : 2;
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
  if (block.querySelector(':scope > .carousel')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const isPost = (r) => r.querySelector('h2, h3, h4, h5, h6')
    && (r.querySelector('picture, img, a[href]') || r.querySelector('h3'));
  const head = rows.find((r) => r.querySelector('h1, h2') && !r.querySelector('h3'))
    || rows.find((r) => !isPost(r));
  const posts = rows.filter((r) => r !== head && r.querySelector('h2, h3, h4, h5, h6'));
  const rest = rows.filter((r) => r !== head && !posts.includes(r));

  const header = buildHeader(head);
  const carousel = el('div', 'carousel carousel-single');
  const list = el('div', 'carousel-list');
  const track = el('ul', 'carousel-track');
  const real = posts.map((r) => {
    const li = el('li', 'carousel-slide');
    li.append(buildPost(r));
    return li;
  });
  track.append(...real);
  list.append(track);
  const dotsList = el('ul', 'carousel-dots');
  const dots = real.map((_, i) => {
    const li = el('li');
    const b = el('button');
    b.type = 'button';
    b.textContent = String(i + 1);
    li.append(b);
    return li;
  });
  dotsList.append(...dots);
  carousel.append(arrow('prev'), list, arrow('next'), dotsList);

  // leftovers pass — any authored element no slot consumed stays visible
  const leftovers = el('div', 'whats-new-extra');
  rest.forEach((r) => leftovers.append(...[...r.querySelectorAll(':scope > div')]
    .flatMap((c) => [...c.childNodes])));
  block.replaceChildren(header, carousel);
  if (leftovers.childNodes.length) block.append(leftovers);
  if (real.length) initCarousel(carousel, track, real, dots);
}
