/**
 * header — Trader Joe's site header (top bar, panel, bookmark nav, mega nav, cookie notice)
 * Contract: design/components/header.json
 */
import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

const ROLES = ['utility', 'brand', 'tools', 'bookmarks', 'menu', 'notice'];
const NOTICE_KEY = 'tj-cookies-alert-dismissed';
const mobile = window.matchMedia('(width < 848px)');
let controller;

function el(tag, className, attrs = {}) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
  return e;
}

function icon(name, className = '') {
  const img = el('img', className, {
    src: `${window.hlx.codeBasePath}/icons/${name}.svg`, alt: '', 'aria-hidden': 'true',
  });
  img.loading = 'eager';
  return img;
}

// Wrap an AUTHORED element (moves it; keeps its editor index — EW1).
function wrapNode(node, className, tag = 'div') {
  const w = el(tag, className);
  if (node) w.append(node);
  return w;
}

/** Map the nav document's sections to roles: section style first, document order second. */
function sectionsByRole(fragment) {
  const sections = [...fragment.querySelectorAll(':scope > .section')]
    .filter((s) => s.querySelector('h1, h2, h3, h4, h5, h6, p, ul, ol'));
  const out = {};
  const styled = sections.some((s) => ROLES.some((r) => s.classList.contains(r)));
  sections.forEach((s, i) => {
    const role = styled ? ROLES.find((r) => s.classList.contains(r)) : ROLES[i];
    if (role && !out[role]) out[role] = s;
  });
  return out;
}

const content = (section) => (section
  ? section.querySelector('.default-content-wrapper') || section : null);

function buildTop(utility) {
  const top = el('div', 'site-header-top');
  const c = content(utility);
  if (!c) return top;
  const storeP = [...c.querySelectorAll('p')].find((p) => p.querySelector('a'));
  const list = c.querySelector('ul');
  if (storeP) {
    const store = el('div', 'store');
    const iconWrap = el('span', 'store-icon');
    iconWrap.append(icon('tj-store'));
    store.append(iconWrap, wrapNode(storeP, 'store-text', 'span'));
    const link = storeP.querySelector('a');
    let panel = null;
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (panel) {
        panel.remove();
        panel = null;
      } else {
        panel = el('div', 'store-panel', { id: 'store-panel', role: 'dialog' });
        const title = el('h2', 'store-panel-title');
        title.textContent = 'Suggested Stores';
        panel.append(title);
        store.append(panel);
      }
      link.setAttribute('aria-expanded', String(!!panel));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !panel) return;
      panel.remove();
      panel = null;
      link.setAttribute('aria-expanded', 'false');
      link.focus();
    });
    top.append(store);
  }
  if (list) top.append(wrapNode(list, 'subnav-wrap', 'nav'));
  top.querySelector('nav')?.setAttribute('aria-label', 'Utility');
  return top;
}

function buildPanel(brand, tools, header) {
  const panel = el('div', 'site-header-panel');
  const burgerCol = el('div', 'site-header-burger-col');
  const burger = el('button', 'burger', {
    type: 'button',
    'aria-label': 'Click to open menu',
    'aria-expanded': 'false',
    'aria-controls': 'mega-nav',
    title: 'Click to open menu',
  });
  burger.append(icon('tj-burger'));
  burgerCol.append(burger);
  panel.append(burgerCol);

  const logoCol = el('div', 'site-header-logo-col');
  const brandP = content(brand)?.querySelector('p');
  if (brandP) {
    logoCol.append(brandP);
    const a = brandP.querySelector('a');
    if (a && !a.querySelector('img')) {
      [...a.childNodes].forEach((n) => {
        if (n.nodeType === 3 && n.textContent.trim()) {
          const s = el('span', 'visually-hidden');
          n.replaceWith(s);
          s.append(n);
        }
      });
      const logo = icon('tj-logo');
      logo.width = 210;
      logo.height = 23;
      a.prepend(logo);
    }
  }
  panel.append(logoCol);

  const toolsList = content(tools)?.querySelector('ul');
  if (toolsList) {
    const actions = wrapNode(toolsList, 'site-header-actions');
    [...toolsList.querySelectorAll(':scope > li')].forEach((li) => {
      let a = li.querySelector('a');
      if (!a) return;
      const isSearch = /search/i.test(a.getAttribute('href') || '') && !/store/i.test(a.href);
      const action = a.getAttribute('href');
      if (isSearch) {
        // the source search control is a <button> (not a link): move the authored text into one
        const btn = el('button', '', { type: 'button' });
        btn.append(...a.childNodes);
        a.replaceWith(btn);
        a = btn;
      }
      li.classList.add(isSearch ? 'site-header-search-col' : 'site-header-list-col');
      a.classList.add('header-action', isSearch ? 'header-action-search' : 'header-action-list');
      [...a.childNodes].forEach((n) => {
        if (n.nodeType === 3 && n.textContent.trim()) {
          const t = el('span', 'header-action-text');
          n.replaceWith(t);
          t.append(n);
        }
      });
      const iconWrap = el('span', 'header-action-icon');
      if (isSearch) {
        const sr = el('span', 'visually-hidden');
        sr.textContent = a.textContent.trim();
        iconWrap.append(sr);
      }
      iconWrap.append(icon(isSearch ? 'tj-search' : 'tj-list'));
      a.prepend(iconWrap);
      if (!isSearch) return;
      let bar = null;
      const closeBar = () => {
        if (!bar) return;
        bar.remove();
        bar = null;
        a.focus();
      };
      a.addEventListener('click', (e) => {
        e.preventDefault();
        if (bar) return;
        bar = el('form', 'search-bar', { role: 'search', action });
        const input = el('input', 'search-bar-input', {
          type: 'search', name: 'q', placeholder: 'Search', 'aria-label': 'Search',
        });
        const close = el('button', 'search-bar-close', { type: 'button', 'aria-label': 'Close' });
        close.addEventListener('click', closeBar);
        bar.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') closeBar(); });
        bar.append(input, close);
        panel.append(bar);
        input.focus();
      });
    });
    panel.append(actions);
  }

  header.burger = burger;
  return panel;
}

function buildBookmarks(bookmarks) {
  const list = content(bookmarks)?.querySelector('ul');
  if (!list) return null;
  const nav = el('nav', 'bookmark-nav', { 'aria-label': 'Bookmarks' });
  [...list.querySelectorAll(':scope > li')].forEach((li) => {
    const a = li.querySelector('a');
    const media = li.querySelector('picture, img');
    if (a && media && !a.contains(media)) a.prepend(media);
  });
  nav.append(list);
  const ribbon = el('div', 'bookmark-nav-ribbon');
  ribbon.append(
    el('span', 'bookmark-nav-side bookmark-nav-side-left'),
    el('span', 'bookmark-nav-side bookmark-nav-side-right'),
  );
  nav.append(ribbon);
  return nav;
}

function buildMenu(menu) {
  const mega = el('div', 'mega-nav', { id: 'mega-nav' });
  mega.hidden = true;
  const inner = el('div', 'mega-nav-inner');
  const c = content(menu);
  if (c) {
    const ff = el('div', 'fearless-flyer');
    const heading = c.querySelector('h1, h2, h3, h4, h5, h6');
    const list = c.querySelector(':scope > ul');
    const rest = [...c.children].filter((n) => n !== list);
    rest.forEach((n) => {
      if (n === heading) ff.append(wrapNode(n, 'fearless-flyer-title'));
      else if (n.querySelector('a.button, strong a, em a')) {
        // source: an inert-looking <button> (opens the flyer); keep the authored target
        const a = n.querySelector('a');
        const btn = el('button', 'btn fearless-flyer-btn', { type: 'button' });
        btn.textContent = a.textContent.trim();
        const { href } = a;
        btn.addEventListener('click', () => { window.location.href = href; });
        n.replaceChildren(btn);
        n.classList.remove('button-wrapper');
        if (!n.classList.length) n.removeAttribute('class');
        ff.append(wrapNode(n, 'fearless-flyer-button'));
      } else if (n.querySelector('picture, img')) {
        n.querySelectorAll('img').forEach((img) => { if (img.alt) img.title = img.alt; });
        const isIcon = !ff.querySelector('.fearless-flyer-image') && !ff.querySelector('.fearless-flyer-icon')
          && /icon/i.test(n.querySelector('img')?.alt || '');
        ff.append(wrapNode(n, isIcon ? 'fearless-flyer-icon' : 'fearless-flyer-image'));
      } else ff.append(n);
    });
    const ffCol = el('div', 'mega-nav-col mega-nav-col-ff');
    ffCol.append(ff);
    inner.append(ffCol);
    if (list) {
      // mobile list (source .mobile-nav): plain-text rows with the item icon, not links
      const mobileNav = el('ul', 'mobile-nav');
      list.querySelectorAll(':scope > li').forEach((li) => {
        const label = li.querySelector(':scope > a, :scope > p > a')?.textContent.trim()
          || li.firstChild?.textContent.trim();
        if (!label) return;
        const row = el('li', 'mobile-nav-item');
        const img = li.querySelector(':scope > img, :scope > picture img, :scope > p img');
        if (img) {
          const copy = el('img', 'mobile-nav-image', {
            src: img.currentSrc || img.src, alt: '', width: '56', height: '56',
          });
          copy.loading = 'lazy';
          row.append(copy);
        }
        row.append(label);
        mobileNav.append(row);
      });
      inner.prepend(mobileNav);
      // the authored list stays ONE element (EW1): its items are the columns
      inner.append(wrapNode(list, 'mega-nav-columns', 'nav'));
      list.parentElement.setAttribute('aria-label', 'Main');
      // source names every menu link; a label shared by different targets gets its column prefix
      const links = [...list.querySelectorAll('a')];
      links.forEach((a) => {
        const text = a.textContent.trim();
        const clash = links.some((o) => o.textContent.trim() === text && o.href !== a.href);
        const col = [...list.children].find((li) => li.contains(a));
        const head = col?.querySelector('a')?.textContent.trim();
        a.setAttribute('aria-label', clash && head && head !== text ? `${head} - ${text}` : text);
      });
      list.querySelectorAll(':scope > li').forEach((li) => {
        // the pipeline may fold the item's link + icon into one <p>: lift the icon out
        const media = li.querySelector(':scope > picture, :scope > img, :scope > p > picture, :scope > p > img');
        if (media) li.append(wrapNode(media, 'nav-block-icon-wrap'));
        const sub = li.querySelector(':scope > ul');
        if (sub && sub.querySelector('ul')) li.classList.add('nav-block-grouped');
      });
    }
  }
  mega.append(inner);
  return mega;
}

function buildNotice(notice) {
  const c = content(notice);
  if (!c) return null;
  const alert = el('div', 'cookies-alert', { id: 'cookies-alert', role: 'region', 'aria-label': 'Cookies' });
  let dismissed = false;
  try { dismissed = localStorage.getItem(NOTICE_KEY) === '1'; } catch { /* private mode */ }
  alert.hidden = dismissed;
  const box = el('div', 'cookies-alert-container');
  const ps = [...c.querySelectorAll(':scope > p')];
  const gotIt = ps.reverse().find((p) => !p.querySelector('a') && p.textContent.trim().length < 40);
  [...c.children].forEach((n) => {
    if (n === gotIt) return;
    if (/^H\d$/.test(n.tagName)) box.append(wrapNode(n, 'cookies-alert-title'));
    else box.append(wrapNode(n, 'cookies-alert-text'));
  });
  if (gotIt) {
    const btn = el('button', 'btn btn-secondary cookies-alert-button', { type: 'button' });
    btn.append(...gotIt.childNodes);
    btn.addEventListener('click', () => {
      alert.hidden = true;
      try { localStorage.setItem(NOTICE_KEY, '1'); } catch { /* private mode */ }
    });
    box.append(btn);
  }
  alert.append(box);
  return alert;
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  if (controller) controller.abort();
  controller = new AbortController();
  const { signal } = controller;

  const navMeta = getMetadata('nav');
  const navPath = navMeta ? new URL(navMeta, window.location).pathname : '/nav';
  const fragment = await loadFragment(navPath);
  if (!fragment) return;
  const roles = sectionsByRole(fragment);

  const header = el('div', 'site-header', { id: 'header' });
  const state = {};
  header.append(buildTop(roles.utility), buildPanel(roles.brand, roles.tools, state));
  const bookmarks = buildBookmarks(roles.bookmarks);
  if (bookmarks) header.append(bookmarks);
  const mega = buildMenu(roles.menu);
  const backdrop = el('div', 'mega-nav-backdrop');
  backdrop.hidden = true;
  header.append(mega, backdrop);

  const { burger } = state;
  const setOpen = (open) => {
    header.classList.toggle('site-header-mega-open', open);
    mega.hidden = !open;
    backdrop.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Click to close menu' : 'Click to open menu');
    document.body.classList.toggle('is-scroll-locked', open);
  };
  burger.addEventListener('click', () => setOpen(mega.hidden));
  backdrop.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mega.hidden) {
      setOpen(false);
      burger.focus();
    }
  }, { signal });
  mobile.addEventListener('change', () => { if (!mega.hidden) setOpen(false); }, { signal });

  const outer = block.closest('header');
  const sticky = () => {
    const on = window.scrollY > 0;
    header.classList.toggle('header-sticky', on);
    outer?.classList.toggle('header-sticky', on);
  };
  window.addEventListener('scroll', sticky, { passive: true, signal });
  sticky();

  const notice = buildNotice(roles.notice);
  block.replaceChildren(header);
  // the cookie notice is page chrome outside <header> (source: sibling of #header)
  document.getElementById('cookies-alert')?.remove();
  if (notice) {
    if (outer) outer.after(notice);
    else block.append(notice);
  }
}
