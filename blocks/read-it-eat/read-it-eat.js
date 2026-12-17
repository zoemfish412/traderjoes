/**
 * read-it-eat — "Read It & Eat": numbered editorial list (title link, description, date)
 * and a CTA.
 * Schema: stardust/eds-schema/index.json § editorial. Decode tier: reconstructive.
 *
 * Authoring rows:
 *   1. head — h2 section title
 *   2..N. one row per story — h3 holding the story link, description paragraph, date paragraph
 *   last. CTA paragraph (<strong><a> → .button.primary)
 */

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
  if (block.querySelector(':scope > .editorial-list')) return;
  expandWrapped(block);
  const rows = [...block.children];
  const head = rows.find((r) => r.querySelector('h1, h2') && !r.querySelector('h3'));
  const items = rows.filter((r) => r !== head && r.querySelector('h3, h4'));
  const rest = rows.filter((r) => r !== head && !items.includes(r));

  const header = el('div', 'section-header');
  const title = head ? head.querySelector('h1, h2, h3, h4, h5, h6') : null;
  if (title) header.append(wrapNode(title, 'section-title'));

  const list = el('ol', 'editorial-list');
  items.forEach((r) => {
    const li = el('li', 'editorial-item');
    const heading = r.querySelector('h3, h4');
    const paras = [...r.querySelectorAll('p, ul')].filter((p) => p.textContent.trim());
    const [desc, ...more] = paras;
    const date = more.pop();
    li.append(wrapNode(heading, 'editorial-title'));
    if (desc) li.append(wrapNode(desc, 'editorial-description'));
    more.forEach((p) => li.append(wrapNode(p, 'editorial-description')));
    if (date) li.append(wrapNode(date, 'editorial-date'));
    list.append(li);
  });

  const actions = el('div', 'editorial-button');
  rest.forEach((r) => actions.append(...[...r.querySelectorAll(':scope > div')]
    .flatMap((c) => [...c.children])));
  block.replaceChildren(header, list);
  if (actions.children.length) block.append(actions);
}
