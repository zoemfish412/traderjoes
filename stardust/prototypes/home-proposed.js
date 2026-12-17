// Minimal behaviour: cookie notice dismissal and the three carousels (prev/next/dots).
// Clone slides mirror the live slick layout per breakpoint (aria-hidden copies, as slick renders them):
//   desktop  What's New 1 lead + 5 trailing · products 3 lead + 6 trailing · recipes: a plain list
//   <848px   What's New 2 lead + 5 trailing · products 2 lead + 6 trailing · recipes 2 lead + 3 trailing, no dots
(() => {
  const alert = document.getElementById('cookies-alert');
  const gotIt = alert && alert.querySelector('.cookies-alert__button');
  if (gotIt) gotIt.addEventListener('click', () => { alert.hidden = true; });

  const mq = window.matchMedia('(max-width: 847px)');
  const cloneOf = (el, cls) => {
    const c = el.cloneNode(true);
    c.classList.remove('slick-active', 'slick-current');
    c.classList.add(cls);
    c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('a, button').forEach((n) => n.setAttribute('tabindex', '-1'));
    return c;
  };
  const rebuild = (container, reals, cls, lead, trail) => {
    container.querySelectorAll(`:scope > .${cls}`).forEach((c) => c.remove());
    if (!lead && !trail) return;
    reals.slice(reals.length - lead).forEach((r) => container.insertBefore(cloneOf(r, cls), reals[0]));
    reals.slice(0, trail).forEach((r) => container.appendChild(cloneOf(r, cls)));
  };

  document.querySelectorAll('.carousel[data-carousel]').forEach((carousel) => {
    const list = carousel.querySelector('.carousel__list');
    const track = carousel.querySelector('.carousel__track');
    const real = [...track.children].filter((s) => !s.classList.contains('carousel__slide--clone'));
    const dotsList = carousel.querySelector('.carousel__dots');
    const dots = dotsList ? [...dotsList.children] : [];
    const products = carousel.classList.contains('carousel--products');
    let page = 0;
    const perView = () => (products && !mq.matches ? 3 : 1);
    const pages = () => Math.ceil(real.length / perView());
    const go = (p) => {
      page = (p + pages()) % pages();
      const slide = real[page * perView()];
      const centre = products && mq.matches ? (list.clientWidth - slide.offsetWidth) / 2 : 0;
      track.style.transform = `translateX(${centre - slide.offsetLeft}px)`;
      dots.forEach((d, i) => d.classList.toggle('slick-active', i === page));
      real.forEach((s, i) => { const on = i >= page * perView() && i < (page + 1) * perView(); s.classList.toggle('slick-active', on); s.classList.toggle('slick-current', i === page * perView()); });
    };
    const sync = () => {
      const lead = products ? (mq.matches ? 2 : 3) : (mq.matches ? 2 : 1);
      rebuild(track, real, 'carousel__slide--clone', lead, real.length);
      if (dotsList) { if (mq.matches) dotsList.remove(); else if (!dotsList.isConnected) carousel.appendChild(dotsList); }
      page = 0;
      go(0);
    };
    carousel.querySelector('.carousel__arrow--prev').addEventListener('click', () => go(page - 1));
    carousel.querySelector('.carousel__arrow--next').addEventListener('click', () => go(page + 1));
    dots.forEach((d, i) => d.querySelector('button').addEventListener('click', () => go(i)));
    sync();
    mq.addEventListener('change', sync);
  });

  document.querySelectorAll('.recipes[data-carousel]').forEach((wrap) => {
    const list = wrap.querySelector('.recipes__list');
    const items = [...list.querySelectorAll('.recipes__item:not(.recipes__item--clone)')];
    const icons = [...document.querySelectorAll('.carousel--single .carousel__arrow svg')].map((s) => s.outerHTML);
    let i = 0;
    let arrows = [];
    const go = (n) => {
      i = (n + items.length) % items.length;
      list.style.transform = mq.matches ? `translateX(${8 - items[i].offsetLeft}px)` : '';
      items.forEach((it, k) => { if (mq.matches && k !== i) it.setAttribute('aria-hidden', 'true'); else it.removeAttribute('aria-hidden'); });
    };
    // The live slider exists only below 848px (slick initialises there); above it the recipes are a plain list.
    const sync = () => {
      arrows.forEach((a) => a.remove());
      arrows = [];
      rebuild(list, items, 'recipes__item--clone', mq.matches ? 2 : 0, mq.matches ? items.length : 0);
      if (mq.matches) {
        ['prev', 'next'].forEach((dir, k) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = `carousel__arrow carousel__arrow--${dir} recipes__arrow`;
          b.innerHTML = `${icons[k] || ''}<span class="visually-hidden">${dir === 'prev' ? 'Previous page' : 'Next page'}</span>`;
          b.addEventListener('click', () => go(dir === 'prev' ? i - 1 : i + 1));
          if (dir === 'prev') wrap.insertBefore(b, wrap.firstChild); else wrap.appendChild(b);
          arrows.push(b);
        });
      }
      go(0);
    };
    sync();
    mq.addEventListener('change', sync);
  });
})();

// Burger: opens / closes the mega navigation (header_megaNavOpened on the live site).
(() => {
  const header = document.getElementById('header');
  const burger = header && header.querySelector('.burger');
  const mega = document.getElementById('mega-nav');
  const backdrop = header && header.querySelector('.mega-nav__backdrop');
  if (!burger || !mega) return;
  const set = (open) => {
    header.classList.toggle('site-header--mega-open', open);
    mega.hidden = !open;
    if (backdrop) backdrop.hidden = !open;
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => set(mega.hidden));
  if (backdrop) backdrop.addEventListener('click', () => set(false));
})();

// Header scroll state (header_sticky on the live site: top bar slides away once the page scrolls).
(() => {
  const header = document.getElementById('header');
  if (!header) return;
  const update = () => header.classList.toggle('header_sticky', window.scrollY > 0);
  window.addEventListener('scroll', update, { passive: true });
  update();
  document.addEventListener('keydown', (e) => {
    const mega = document.getElementById('mega-nav');
    if (e.key === 'Escape' && mega && !mega.hidden) { header.querySelector('.burger').click(); header.querySelector('.burger').focus(); }
  });
})();

// Search bar, store panel, scroll lock while the mega nav is open.
(() => {
  const header = document.getElementById('header');
  if (!header) return;
  const search = header.querySelector(".header-action--search");
  const panelHost = header.querySelector(".site-header__panel");
  let bar = null;
  const closeBar = () => { if (bar) { bar.remove(); bar = null; search.focus(); } };
  if (search && panelHost) {
    // Rendered on open only, as the live React header does.
    search.addEventListener("click", () => {
      if (bar) return;
      bar = document.createElement("form");
      bar.className = "search-bar"; bar.action = "/home/search"; bar.setAttribute("role", "search");
      bar.innerHTML = '<input class="search-bar__input" type="search" name="q" placeholder="Search" aria-label="Search"><button class="search-bar__close" type="button" aria-label="Close"></button>';
      panelHost.appendChild(bar);
      bar.querySelector(".search-bar__close").addEventListener("click", closeBar);
      bar.addEventListener("keydown", (e) => { if (e.key === "Escape") closeBar(); });
      bar.querySelector("input").focus();
    });
  }
  const storeLink = header.querySelector('.store__text a');
  let panel = null;
  if (storeLink) {
    storeLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (panel) { panel.remove(); panel = null; } else {
        panel = document.createElement("div");
        panel.className = "store-panel"; panel.id = "store-panel"; panel.setAttribute("role", "dialog"); panel.innerHTML = '<h2 class="store-panel__title">Suggested Stores</h2>';
        storeLink.closest(".store").appendChild(panel);
      }
      storeLink.setAttribute("aria-expanded", String(!!panel));
    });
  }
  const mega = document.getElementById('mega-nav');
  if (mega) new MutationObserver(() => document.body.classList.toggle('is-scroll-locked', !mega.hidden)).observe(mega, { attributes: true, attributeFilter: ['hidden'] });
})();
