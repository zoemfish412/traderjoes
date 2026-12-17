/**
 * footer — Trader Joe's site footer (footer buttons, link blocks, follow/legal bottom grid)
 * Contract: design/components/footer.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const ROLES = ['buttons', 'navigation', 'bottom'];
const SOCIAL = {
  podcast: 'podcast', youtube: 'youtube', instagram: 'instagram', pinterest: 'pinterest',
};
const tablet = window.matchMedia('(width < 1024px)');

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

// Wrap an AUTHORED element (moves it; keeps its editor index — EW1).
function wrapNode(node, className, tag = 'div') {
  const w = el(tag, className);
  if (node) w.append(node);
  return w;
}

function hideText(a) {
  [...a.childNodes].forEach((n) => {
    if (n.nodeType === 3 && n.textContent.trim()) {
      const s = el('span', 'visually-hidden');
      n.replaceWith(s);
      s.append(n);
    }
  });
}

function codeImg(name, alt = '') {
  const img = el('img');
  img.src = `${window.hlx.codeBasePath}/icons/${name}.svg`;
  img.alt = alt;
  img.loading = 'lazy';
  return img;
}

/** Decorative hedgehog illustration (code asset; source renders it as a real <img>). */
function hedgehog() {
  const wrap = el('div', 'site-footer-hedgehog');
  const picture = el('picture');
  const source = el('source');
  source.media = '(width < 848px)';
  source.srcset = `${window.hlx.codeBasePath}/blocks/footer/footer-hedgehog-640.webp`;
  const img = el('img');
  img.src = `${window.hlx.codeBasePath}/blocks/footer/footer-hedgehog-1280.webp`;
  img.alt = '';
  img.width = 1561;
  img.height = 640;
  img.loading = 'lazy';
  picture.append(source, img);
  wrap.append(picture);
  return wrap;
}

function sectionsByRole(fragment) {
  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => s.querySelector('h1, h2, h3, h4, h5, h6, p, ul, ol'));
  const styled = sections.some((s) => ROLES.some((r) => s.classList.contains(r)));
  const out = {};
  sections.forEach((s, i) => {
    const role = styled ? ROLES.find((r) => s.classList.contains(r)) : ROLES[i];
    if (role && !out[role]) out[role] = s;
  });
  return out;
}

const content = (s) => (s ? s.querySelector('.default-content-wrapper') || s : null);

/** Segment a flat run of nodes into groups that each start at a heading. */
function groupsByHeading(nodes) {
  const groups = [];
  let cur = null;
  nodes.forEach((n) => {
    if (/^H\d$/.test(n.tagName) || !cur) {
      cur = [];
      groups.push(cur);
    }
    cur.push(n);
  });
  return groups;
}

function buildButtons(section) {
  const c = content(section);
  const wrap = el('div', 'site-footer-buttons');
  const row = el('div', 'container footer-buttons');
  if (c) {
    groupsByHeading([...c.children]).forEach((g) => {
      const item = el('div', 'footer-button');
      g.forEach((n) => {
        if (/^H\d$/.test(n.tagName)) item.append(wrapNode(n, 'footer-button-text'));
        else if (n.querySelector('a')) item.append(wrapNode(n, 'footer-button-button'));
        else item.append(n);
      });
      row.append(item);
    });
  }
  wrap.append(row);
  return wrap;
}

function buildNavigation(section) {
  const c = content(section);
  const container = el('div', 'container');
  const nav = el('div', 'site-footer-navigation');
  if (c) {
    const nodes = [...c.children];
    const firstHeading = nodes.findIndex((n) => /^H\d$/.test(n.tagName));
    const lead = firstHeading === -1 ? [] : nodes.slice(0, firstHeading);
    const rest = firstHeading === -1 ? nodes : nodes.slice(firstHeading);
    if (lead.length) {
      const ff = el('div', 'site-footer-ff');
      const picP = lead.find((n) => n.querySelector('picture, img'));
      const linkP = lead.find((n) => n.querySelector('a'));
      if (linkP && picP && picP !== linkP) {
        const a = linkP.querySelector('a');
        // source: the illustration alone names the link (alt + title), no extra text
        [...a.childNodes].forEach((t) => { if (t.nodeType === 3) t.remove(); });
        const media = picP.querySelector('picture, img');
        const img = media.tagName === 'IMG' ? media : media.querySelector('img');
        if (img?.alt) {
          img.title = img.alt;
          a.title = img.alt;
        }
        a.prepend(media);
        picP.remove();
      }
      // the fragment is detached: test for a parent, not isConnected
      lead.forEach((n) => { if (n.parentNode) ff.append(n); });
      nav.append(ff);
    }
    groupsByHeading(rest).forEach((g) => {
      const block = el('div', 'links-block');
      g.forEach((n) => {
        if (/^H\d$/.test(n.tagName)) {
          const head = wrapNode(n, 'links-block-header');
          block.append(head);
          head.addEventListener('click', () => {
            if (!tablet.matches) return;
            block.classList.toggle('is-open');
            head.setAttribute('aria-expanded', String(block.classList.contains('is-open')));
          });
        } else if (n.matches('ul, ol')) {
          const list = wrapNode(n, 'links-block-list', 'nav');
          const title = block.querySelector('.links-block-header')?.textContent.trim();
          if (title) list.setAttribute('aria-label', title);
          n.querySelectorAll('a').forEach((a) => {
            const external = new URL(a.href).origin !== window.location.origin;
            if (external) {
              a.target = '_blank';
              a.rel = 'noreferrer';
            }
            const name = title ? `${title} - ${a.textContent.trim()}` : a.textContent.trim();
            a.setAttribute('aria-label', external ? `${name}, open in a new tab` : name);
          });
          block.append(list);
        } else block.append(n);
      });
      nav.append(block);
    });
  }
  nav.append(hedgehog());
  container.append(nav);
  return container;
}

function buildBottom(section) {
  const c = content(section);
  const bottom = el('div', 'site-footer-bottom');
  const grid = el('div', 'container site-footer-bottom-grid');
  if (c) {
    const nodes = [...c.children];
    const lists = nodes.filter((n) => n.matches('ul, ol'));
    const social = lists.find((ul) => [...ul.querySelectorAll('a')]
      .some((a) => SOCIAL[a.textContent.trim().toLowerCase().replace(/s$/, '')])) || null;
    const legal = lists.find((ul) => ul !== social) || null;
    const isHome = (a) => a && ['/', '/home', '/home/'].includes(new URL(a.href).pathname);
    const logoP = nodes.find((n) => n.tagName === 'P' && !n.querySelector('picture, img')
      && (isHome(n.querySelector('a')) || /logo/i.test(n.textContent)));
    const followP = nodes.find((n) => n.tagName === 'P' && n !== logoP && nodes.indexOf(n) < nodes.indexOf(social));
    const legalPs = nodes.filter((n) => n.tagName === 'P' && n !== logoP && n !== followP);

    const follow = el('div', 'site-footer-follow');
    if (followP) follow.append(wrapNode(followP, 'site-footer-follow-text'));
    if (social) {
      social.querySelectorAll('a').forEach((a) => {
        const key = SOCIAL[a.textContent.trim().toLowerCase().replace(/s$/, '')];
        if (!key) return;
        const label = a.textContent.trim();
        hideText(a);
        const img = codeImg(key, label);
        img.title = label;
        img.width = 32;
        img.height = 32;
        a.prepend(img);
        const external = new URL(a.href).origin !== window.location.origin;
        if (external) {
          a.target = '_blank';
          a.rel = 'noreferrer';
        }
        a.setAttribute('aria-label', external ? `${label}, open in a new tab` : label);
      });
      follow.append(wrapNode(social, 'social'));
    }
    const legalBox = el('div', 'site-footer-legal');
    legalPs.forEach((p) => legalBox.append(wrapNode(p, 'site-footer-copyright')));
    if (legal) legalBox.append(wrapNode(legal, 'subnav-footer'));

    grid.append(follow, legalBox);
    if (logoP) {
      const a = logoP.querySelector('a');
      hideText(a);
      const img = codeImg('tj-logo', '');
      img.width = 210;
      img.height = 23;
      a.prepend(img);
      // source renders two logos (mobile first, desktop last in DOM), one visible per width
      const mobileLogo = wrapNode(logoP.cloneNode(true), 'site-footer-logo site-footer-logo-mobile');
      grid.prepend(mobileLogo);
      grid.append(wrapNode(logoP, 'site-footer-logo site-footer-logo-desktop'));
    }
  }
  bottom.append(grid);
  return bottom;
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);
  if (!fragment) return;
  const roles = sectionsByRole(fragment);

  const footer = el('div', 'site-footer');
  const bg = el('div', 'site-footer-bg');
  bg.append(buildButtons(roles.buttons), buildNavigation(roles.navigation));
  footer.append(bg, buildBottom(roles.bottom));
  block.replaceChildren(footer);
}
