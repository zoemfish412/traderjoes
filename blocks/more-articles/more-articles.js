/**
 * more-articles — "And There's More...": one lead article, secondary articles, a side image
 * and a CTA, on the source's article grid.
 * Schema: stardust/eds-schema/index.json § related. Decode tier: reconstructive.
 *
 * Authoring rows:
 *   1. head — h2 section title + optional icon picture
 *   2..N. one row per article — picture, category paragraph (link), h3 holding the article
 *      link, date paragraph, optional description paragraph. The first article is the lead.
 *   then: a row with only a picture (side image), a CTA row (<strong><a> → .button.primary)
 */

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

function buildArticle(row, main) {
  const variant = main ? 'article-main related-main' : 'article-secondary';
  const article = el('article', `article ${variant}`);
  const heading = row.querySelector('h2, h3, h4, h5, h6');
  const anchor = heading ? heading.querySelector('a[href]') : null;
  const pic = row.querySelector('picture') || row.querySelector('img');
  const paras = [...row.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const category = paras.find((p) => p.querySelector('a') && heading
    && isBefore(p, heading));
  const after = paras.filter((p) => p !== category && heading
    && isBefore(heading, p));
  const [date, ...descs] = after;
  const leftovers = paras.filter((p) => p !== category && !after.includes(p));

  if (pic) {
    const imageLink = el('a', 'article-image');
    if (anchor) imageLink.href = anchor.getAttribute('href');
    imageLink.tabIndex = -1;
    imageLink.append(pic);
    article.append(imageLink);
  }
  if (category) article.append(wrapNode(category, 'article-category-wrap'));
  if (heading) article.append(wrapNode(heading, 'article-title'));
  if (date) article.append(wrapNode(date, 'article-date'));
  if (descs.length || leftovers.length) {
    const d = el('div', 'article-description');
    d.append(...leftovers, ...descs);
    article.append(d);
  }
  return article;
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
  if (block.querySelector(':scope > .related-content')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const head = rows.find((r) => r.querySelector('h1, h2') && !r.querySelector('h3'));
  const articles = rows.filter((r) => r !== head && r.querySelector('h3, h4'));
  const rest = rows.filter((r) => r !== head && !articles.includes(r));

  const header = buildHeader(head);
  const content = el('div', 'related-content');
  if (articles.length) content.append(buildArticle(articles[0], true));
  if (articles.length > 1) {
    const list = el('ul', 'related-secondary');
    articles.slice(1).forEach((r) => {
      const li = el('li', 'related-secondary-item');
      li.append(buildArticle(r, false));
      list.append(li);
    });
    content.append(list);
  }
  const button = el('div', 'related-button');
  rest.forEach((r) => {
    const pic = r.querySelector('picture') || r.querySelector('img');
    if (pic && !r.querySelector('a[href]')) {
      content.append(wrapNode(pic, 'related-side-image'));
      return;
    }
    button.append(...[...r.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]));
  });
  if (button.children.length) content.append(button);
  block.replaceChildren(header, content);
}
