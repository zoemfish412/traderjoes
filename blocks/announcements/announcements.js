/**
 * announcements — "In Case You Missed It!": side image + list of announcements
 * (category, title, date).
 * Schema: stardust/eds-schema/index.json § announcements. Decode tier: reconstructive.
 *
 * Authoring rows:
 *   - a row with only a picture: side image
 *   - head — h2 section title
 *   - one row per announcement — category paragraph, h3 title, date paragraph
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
  if (block.querySelector(':scope > .announcements-row')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const head = rows.find((r) => r.querySelector('h1, h2') && !r.querySelector('h3'));
  const items = rows.filter((r) => r !== head && r.querySelector('h3, h4'));
  const rest = rows.filter((r) => r !== head && !items.includes(r));

  const row = el('div', 'announcements-row');
  const image = el('div', 'announcements-image');
  const main = el('div', 'announcements-main');
  const header = el('div', 'section-header');
  const title = head ? head.querySelector('h1, h2, h3, h4, h5, h6') : null;
  if (title) header.append(wrapNode(title, 'section-title'));
  main.append(header);

  const list = el('ul', 'announcements-list');
  items.forEach((r) => {
    const heading = r.querySelector('h3, h4');
    const paras = [...r.querySelectorAll('p')].filter((p) => p.textContent.trim());
    const before = paras.filter((p) => isBefore(p, heading));
    const after = paras.filter((p) => !before.includes(p));
    const article = el('article', 'announcement');
    before.forEach((p) => article.append(wrapNode(p, 'announcement-category')));
    article.append(wrapNode(heading, 'announcement-title'));
    after.forEach((p) => article.append(wrapNode(p, 'announcement-date')));
    const li = el('li');
    li.append(article);
    list.append(li);
  });
  main.append(list);

  rest.forEach((r) => {
    const pic = r.querySelector('picture') || r.querySelector('img');
    if (pic) image.append(pic);
    else main.append(...[...r.querySelectorAll(':scope > div')].flatMap((c) => [...c.children]));
  });
  row.append(image, main);
  block.replaceChildren(row);
}
