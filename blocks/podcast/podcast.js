/**
 * podcast — podcast showcase card: episode (show, title, duration) with play control,
 * episode image and a CTA.
 * Schema: stardust/eds-schema/index.json § section--podcast. Decode tier: template-slotted.
 *
 * Authoring rows (classified by content):
 *   - h2 section title
 *   - episode: show-name paragraph, h3 episode title, duration paragraph
 *   - picture: episode image
 *   - CTA paragraph (<strong><a> → .button.primary)
 */

const PLAY = '<svg aria-hidden="true" focusable="false" width="15" height="21" viewBox="0 0 15 21" '
  + 'fill="#AF0006" xmlns="http://www.w3.org/2000/svg"><path fill="#AF0006" d="M1.59137 '
  + '0.193604L13.9004 9.22021C14.3457 9.54681 14.442 10.1726 14.1154 10.6179C14.0551 10.7001 '
  + '13.9826 10.7727 13.9004 10.833L1.59137 19.8596C1.146 20.1862 0.520205 20.0899 0.193604 '
  + '19.6445C0.0678245 19.473 0 19.2659 0 19.0532V1C0 0.44771 0.447715 0 1 0C1.21269 0 1.41985 '
  + '0.0678235 1.59137 0.193604Z"></path></svg>';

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
  if (block.querySelector(':scope > .podcast-showcase')) return;
  expandWrapped(block);
  const title = block.querySelector('h2');
  const episodeTitle = block.querySelector('h3, h4');
  const pic = block.querySelector('picture') || block.querySelector('img');
  const paras = [...block.querySelectorAll('p')]
    .filter((p) => !p.querySelector('picture, img') && p.textContent.trim());
  const ctas = paras.filter((p) => p.querySelector('a'));
  const texts = paras.filter((p) => !p.querySelector('a'));
  // eyebrow = text before the episode title, duration = text after it (#76)
  const before = texts.filter((p) => episodeTitle
    && isBefore(p, episodeTitle));
  const after = texts.filter((p) => !before.includes(p));

  const header = el('div', 'section-header');
  if (title) header.append(wrapNode(title, 'section-title'));

  const box = el('div', 'podcast-showcase');
  const episode = el('div', 'podcast-episode');
  const play = el('button', 'btn btn-circle podcast-play');
  play.type = 'button';
  play.title = 'Play Episode';
  play.innerHTML = PLAY;
  const info = el('div', 'podcast-info');
  before.forEach((p) => info.append(wrapNode(p, 'podcast-number')));
  if (episodeTitle) info.append(wrapNode(episodeTitle, 'podcast-title'));
  after.forEach((p) => info.append(wrapNode(p, 'podcast-duration')));
  episode.append(play, info);
  box.append(episode);
  if (pic) box.append(wrapNode(pic, 'podcast-image'));
  if (ctas.length) {
    const actions = el('div', 'podcast-actions');
    actions.append(...ctas);
    box.append(actions);
  }
  block.replaceChildren(header, box);
}
