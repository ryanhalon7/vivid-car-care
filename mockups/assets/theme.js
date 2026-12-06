/* ==========================================================================
   theme.js (v2) — mockup behaviour.
   In the Shopify theme each block becomes a small custom element in its own
   deferred file (<announcement-bar>, <mega-menu>, <hero-slideshow>,
   <product-tabs>, <product-rail>, <cart-drawer>, ...).
   The cart is simulated in memory here; the theme uses the Ajax Cart API
   (/cart/add.js, /cart/change.js) and the Section Rendering API instead.
   ========================================================================== */
document.documentElement.classList.add('js');

const FREE_SHIPPING_THRESHOLD = 85;            // theme setting
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = (n) => '$' + n.toFixed(2);

/* ---------- Announcement bar: marquee ticker with a pause toggle ---------- */
(() => {
  const bar = document.querySelector('[data-marquee]');
  if (!bar) return;
  const toggle = bar.querySelector('[data-marquee-toggle]');
  toggle.addEventListener('click', () => {
    const paused = bar.classList.toggle('is-paused');
    toggle.setAttribute('aria-pressed', String(paused));
    toggle.setAttribute('aria-label', paused ? 'Play announcements' : 'Pause announcements');
  });
  // Keep the ticker speed constant (px per second) whatever the text length or screen width.
  const track = bar.querySelector('.marquee__track');
  const setSpeed = () => {
    const groupWidth = track.scrollWidth / 2;
    bar.querySelector('.marquee').style.setProperty('--marquee-speed', (groupWidth / 60) + 's'); // 60px/s
  };
  document.fonts?.ready.then(setSpeed);
  addEventListener('resize', setSpeed);
})();

/* ---------- Header: mega menus. Second menu opens instantly when one is already open. ---------- */
(() => {
  const header = document.querySelector('.header');
  const items = [...document.querySelectorAll('.header__nav-item[data-mega]')];
  let closeTimer;
  const isAnyOpen = () => items.some((i) => i.classList.contains('is-open'));
  const setOpen = (item, open) => {
    item.classList.toggle('is-open', open);
    item.querySelector('[aria-expanded]').setAttribute('aria-expanded', String(open));
  };
  const open = (item) => {
    clearTimeout(closeTimer);
    if (item.classList.contains('is-open')) return;
    const swapping = isAnyOpen();
    if (swapping) header.setAttribute('data-instant', '');
    items.forEach((i) => i !== item && setOpen(i, false));
    setOpen(item, true);
    if (swapping) requestAnimationFrame(() => requestAnimationFrame(() => header.removeAttribute('data-instant')));
  };
  const closeAll = () => items.forEach((i) => setOpen(i, false));
  items.forEach((item) => {
    const trigger = item.querySelector('[aria-expanded]');
    item.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(item); });
    item.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') closeTimer = setTimeout(closeAll, 120); });
    trigger.addEventListener('click', (e) => { e.preventDefault(); item.classList.contains('is-open') ? setOpen(item, false) : open(item); });
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) setOpen(item, false); });
  });
  // plain nav items close any open menu instantly when hovered
  document.querySelectorAll('.header__nav-item:not([data-mega])').forEach((li) =>
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && isAnyOpen()) { clearTimeout(closeTimer); closeAll(); } }));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = items.find((i) => i.classList.contains('is-open'));
    if (openItem) { setOpen(openItem, false); openItem.querySelector('[aria-expanded]').focus(); }
  });
})();

/* ---------- Header: hides on scroll down, returns on scroll up (announcement bar stays pinned) ---------- */
(() => {
  const wrap = document.querySelector('.header-wrapper');
  if (!wrap) return;
  let lastY = scrollY, ticking = false;
  const update = () => {
    ticking = false;
    const y = scrollY, dy = y - lastY;
    if (Math.abs(dy) < 6) return;                       // ignore jitter and tiny trackpad nudges
    const pastHeader = y > wrap.offsetHeight + 40;
    const menuOpen = wrap.querySelector('.header__nav-item.is-open');
    wrap.classList.toggle('is-hidden', dy > 0 && pastHeader && !menuOpen);
    lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  wrap.addEventListener('focusin', () => wrap.classList.remove('is-hidden'));  // keyboard users never tab into a hidden nav
})();

/* ---------- Drawers (menu + cart) ---------- */
const drawers = (() => {
  let lastFocus;
  const open = (el) => {
    if (el.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    el.classList.add('is-open');
    el.removeAttribute('inert');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.querySelectorAll(`[aria-controls="${el.id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'true'));
    setTimeout(() => el.querySelector('[data-close]:not(.cart-drawer__overlay)')?.focus(), 60);
  };
  const close = (el) => {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    el.setAttribute('inert', '');
    document.body.style.overflow = '';
    document.querySelectorAll(`[aria-controls="${el.id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'false'));
    lastFocus?.focus();
  };
  document.querySelectorAll('[data-open-drawer]').forEach((btn) =>
    btn.addEventListener('click', () => open(document.getElementById(btn.dataset.openDrawer))));
  document.querySelectorAll('.menu-drawer, .cart-drawer').forEach((d) => {
    d.setAttribute('inert', '');
    d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close(d)));
    d.querySelectorAll('.menu-drawer__links a, .menu-drawer__secondary a').forEach((a) => a.addEventListener('click', () => close(d)));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.querySelectorAll('.menu-drawer.is-open, .cart-drawer.is-open').forEach(close);
  });
  return { open, close };
})();

/* ---------- Hero slideshow: clip-path wipe, progress-driven autoplay, pauses on hover/focus/hidden tab ---------- */
(() => {
  const hero = document.querySelector('[data-slideshow]');
  if (!hero) return;
  const slides = [...hero.querySelectorAll('.hero__slide')];
  const dots = [...hero.querySelectorAll('.hero__dot')];
  const countEl = hero.querySelector('[data-current]');
  let current = 0, busy = false;

  const go = (next, dir) => {
    next = (next + slides.length) % slides.length;
    if (next === current || busy) return;
    busy = true;
    const from = slides[current], to = slides[next];
    dir = dir || (next > current ? 1 : -1);
    from.classList.remove('is-active'); from.classList.add('is-leaving');
    from.setAttribute('aria-hidden', 'true'); from.setAttribute('inert', '');
    to.classList.add('is-active', 'is-entering'); if (dir < 0) to.classList.add('from-left');
    to.removeAttribute('aria-hidden'); to.removeAttribute('inert');
    void to.offsetWidth;                                   // commit the start clip before revealing
    to.classList.add('is-revealing'); to.classList.remove('is-entering', 'from-left');
    const done = () => {
      from.classList.remove('is-leaving');
      to.classList.remove('is-revealing');
      busy = false;
    };
    reduceMotion ? setTimeout(done, 400) : to.addEventListener('transitionend', done, { once: true });
    dots.forEach((d, k) => {
      d.classList.toggle('is-active', k === next);
      d.classList.toggle('is-done', k < next);
      d.setAttribute('aria-current', k === next ? 'true' : 'false');
      const bar = d.querySelector('span'); bar.style.animation = 'none'; void bar.offsetWidth; bar.style.animation = '';
    });
    current = next;
    if (countEl) countEl.textContent = String(next + 1).padStart(2, '0');
  };

  // Autoplay is driven by the progress bar finishing, so the bar and the slide change can never drift apart.
  dots.forEach((d) => d.querySelector('span').addEventListener('animationend', () => { if (!reduceMotion) go(current + 1, 1); }));
  if (reduceMotion) hero.classList.add('is-paused');

  dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
  hero.querySelector('[data-prev]').addEventListener('click', () => go(current - 1, -1));
  hero.querySelector('[data-next]').addEventListener('click', () => go(current + 1, 1));
  const pause = () => hero.classList.add('is-paused');
  const resume = () => { if (!reduceMotion && !hero.matches(':hover') && !hero.contains(document.activeElement)) hero.classList.remove('is-paused'); };
  hero.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') pause(); });
  hero.addEventListener('pointerleave', resume);
  hero.addEventListener('focusin', pause);
  hero.addEventListener('focusout', () => setTimeout(resume, 0));
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : resume());
  hero.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go(current + 1, 1);
    if (e.key === 'ArrowLeft') go(current - 1, -1);
  });
})();

/* ---------- Product tabs: clipped active layer + roving focus ---------- */
(() => {
  document.querySelectorAll('[data-tabs]').forEach((root) => {
    const list = root.querySelector('.tabs__list');
    const btns = [...list.querySelectorAll('[role="tab"]')];
    const active = root.querySelector('.tabs__active');
    const panels = btns.map((b) => document.getElementById(b.getAttribute('aria-controls')));
    const place = (btn, instant) => {
      const total = list.offsetWidth;
      const l = btn.offsetLeft - list.offsetLeft;
      const r = total - l - btn.offsetWidth;
      if (instant) active.style.transition = 'none';
      active.style.setProperty('--clip-l', l + 'px');
      active.style.setProperty('--clip-r', r + 'px');
      if (instant) { void active.offsetWidth; active.style.transition = ''; }
    };
    const select = (k, focus) => {
      btns.forEach((b, j) => {
        const on = j === k;
        b.setAttribute('aria-selected', String(on));
        b.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        panels[j].classList.toggle('is-shown', on);
      });
      place(btns[k]);
      if (focus) btns[k].focus();
      panels[k].querySelector('.rail')?.dispatchEvent(new Event('scroll'));
    };
    btns.forEach((b, k) => {
      b.addEventListener('click', () => select(k));
      b.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') select((k + 1) % btns.length, true);
        if (e.key === 'ArrowLeft') select((k - 1 + btns.length) % btns.length, true);
      });
    });
    document.fonts?.ready.then(() => place(btns.find((b) => b.getAttribute('aria-selected') === 'true'), true));
    addEventListener('resize', () => place(btns.find((b) => b.getAttribute('aria-selected') === 'true'), true));
  });
})();

/* ---------- Product rails: arrow paging, disabled ends, mouse drag (touch keeps native momentum) ---------- */
(() => {
  document.querySelectorAll('[data-rail-root]').forEach((root) => {
    const prev = root.querySelector('[data-rail-prev]');
    const next = root.querySelector('[data-rail-next]');
    const rails = () => [...root.querySelectorAll('.rail')].filter((r) => r.offsetParent);
    const current = () => rails()[0];
    const update = () => {
      const r = current(); if (!r) return;
      prev.disabled = r.scrollLeft <= 4;
      next.disabled = r.scrollLeft + r.clientWidth >= r.scrollWidth - 4;
    };
    const page = (dir) => {
      const r = current();
      const card = r.querySelector('li');
      const step = card ? card.offsetWidth + 16 : r.clientWidth;
      const perPage = Math.max(1, Math.floor(r.clientWidth / step));
      r.scrollBy({ left: dir * step * perPage, behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => page(-1));
    next.addEventListener('click', () => page(1));

    root.querySelectorAll('.rail').forEach((r) => {
      r.addEventListener('scroll', update, { passive: true });
      let startX = 0, startLeft = 0, moved = false, id = null;
      r.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || id !== null) return;  // one pointer only
        id = e.pointerId; startX = e.clientX; startLeft = r.scrollLeft; moved = false;
      });
      r.addEventListener('pointermove', (e) => {
        if (e.pointerId !== id) return;
        const dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 6) { moved = true; r.classList.add('is-dragging'); r.setPointerCapture(id); }
        if (moved) r.scrollLeft = startLeft - dx;
      });
      const end = (e) => {
        if (e.pointerId !== id) return;
        id = null;
        if (moved) {
          r.classList.remove('is-dragging');           // snap takes over and settles on the nearest card
          r.addEventListener('click', (ev) => { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true });
        }
      };
      r.addEventListener('pointerup', end); r.addEventListener('pointercancel', end);
    });
    update(); addEventListener('resize', update);
  });
})();

/* ---------- Cart (simulated) ---------- */
(() => {
  const drawer = document.getElementById('cart-drawer');
  const list = drawer.querySelector('.cart-drawer__items');
  const countEl = document.querySelector('.cart-count');
  const subtotalEl = drawer.querySelector('[data-subtotal]');
  const barText = drawer.querySelector('.shipping-bar p');
  const barFill = drawer.querySelector('.shipping-bar__fill');
  const upsell = drawer.querySelector('.cart-upsell');
  const lines = new Map();

  const render = () => {
    let count = 0, subtotal = 0;
    list.innerHTML = '';
    lines.forEach((l, id) => {
      count += l.qty; subtotal += l.qty * l.price;
      const row = document.createElement('div');
      row.className = 'cart-line';
      row.innerHTML = `
        <div class="well"><img src="${l.image}" alt="" width="72" height="72"></div>
        <div>
          <p class="cart-line__title">${l.title}</p>
          <div class="cart-line__qty">
            <button type="button" aria-label="Remove one ${l.title}" data-dec="${id}">&minus;</button>
            <span>${l.qty}</span>
            <button type="button" aria-label="Add one ${l.title}" data-inc="${id}">+</button>
          </div>
        </div>
        <span class="price">${money(l.qty * l.price)}</span>`;
      list.appendChild(row);
    });
    if (!lines.size) list.innerHTML = '<p class="cart-drawer__empty">Your cart is empty.</p>';
    countEl.textContent = count || '';
    subtotalEl.textContent = money(subtotal);
    const left = FREE_SHIPPING_THRESHOLD - subtotal;
    barText.innerHTML = left > 0 ? `You're <b>${money(left)}</b> away from free shipping.` : `<b>You've unlocked free shipping.</b>`;
    barFill.style.transform = `scaleX(${Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD)})`;
    upsell.hidden = !lines.size || lines.has(upsell.querySelector('[data-add-to-cart]').dataset.productId);
  };

  list.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) lines.get(inc.dataset.inc).qty++;
    if (dec) { const l = lines.get(dec.dataset.dec); if (--l.qty <= 0) lines.delete(dec.dataset.dec); }
    if (inc || dec) render();
  });

  const bump = () => {
    countEl.classList.add('is-bumped');
    setTimeout(() => countEl.classList.remove('is-bumped'), 120);   // transition, not keyframes: rapid adds retarget smoothly
  };

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-to-cart]');
    if (!btn) return;
    e.preventDefault();
    const { productId: id, title, price, image } = btn.dataset;
    let variant = '';
    const opt = btn.dataset.optionGroup && document.querySelector(`input[name="${btn.dataset.optionGroup}"]:checked`);
    if (opt) variant = ` (${opt.value})`;
    const key = id + variant;
    const line = lines.get(key) || { title: title + variant, price: parseFloat(price), image, qty: 0 };
    line.qty++; lines.set(key, line);
    render(); bump();
    // Show the button's state change first, then the drawer. Inside the drawer, add silently.
    if (btn.closest('.cart-drawer')) return;
    btn.classList.add('is-added');
    setTimeout(() => btn.classList.remove('is-added'), 1600);
    setTimeout(() => drawers.open(drawer), reduceMotion ? 0 : 450);
  });
  render();
})();

/* ---------- Option swatches: update the selected label ---------- */
document.querySelectorAll('[data-swatches]').forEach((group) => {
  const out = group.querySelector('[data-selected]');
  group.addEventListener('change', (e) => { if (out && e.target.matches('input')) out.textContent = e.target.value; });
});

/* ---------- Routine: photos develop into colour as they arrive (the page's moment) ---------- */
(() => {
  const steps = document.querySelectorAll('.routine-step');
  if (!('IntersectionObserver' in window)) { steps.forEach((s) => s.classList.add('is-developed')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-developed'); io.unobserve(en.target); }
  }), { threshold: 0.4, rootMargin: '0px 0px -60px 0px' });
  steps.forEach((s) => io.observe(s));
})();

/* ---------- Scroll reveal: each [data-reveal] container enters once as it scrolls in ---------- */
(() => {
  const groups = document.querySelectorAll('[data-reveal]');
  groups.forEach((g) => [...g.children].forEach((c, i) => c.style.setProperty('--i', Math.min(i, 5))));
  if (!('IntersectionObserver' in window)) { groups.forEach((g) => g.classList.add('is-revealed')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-revealed'); io.unobserve(en.target); }
  }), { threshold: 0, rootMargin: '0px 0px -80px 0px' });
  groups.forEach((g) => io.observe(g));
})();

/* ---------- Newsletter: inline validation ---------- */
(() => {
  const form = document.querySelector('.newsletter__form');
  if (!form) return;
  const input = form.querySelector('input[type="email"]');
  const msg = form.querySelector('.newsletter__msg');
  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  const say = (text) => { msg.textContent = text; replay(msg, 'is-shown'); };
  input.addEventListener('animationend', () => input.classList.remove('is-shaking'));
  input.addEventListener('input', () => {
    if (input.hasAttribute('aria-invalid') && input.checkValidity()) { input.removeAttribute('aria-invalid'); msg.classList.remove('is-error'); msg.textContent = ''; }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.checkValidity()) {
      msg.classList.add('is-error'); input.setAttribute('aria-invalid', 'true'); input.focus();
      say('Enter an email address like name@domain.com.');
      replay(input, 'is-shaking');
      return;
    }
    input.removeAttribute('aria-invalid'); msg.classList.remove('is-error');
    say('Mockup only: in the Shopify theme this posts to the customer form.');
  });
})();
