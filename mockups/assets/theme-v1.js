/* ==========================================================================
   theme.js — mockup behaviour.
   In the Shopify theme each block becomes a small custom element in its own
   deferred file (component-header.js, component-cart-drawer.js, ...).
   The cart here is simulated in memory; the theme uses the Ajax Cart API
   (/cart/add.js, /cart/change.js) and the Section Rendering API instead.
   ========================================================================== */
document.documentElement.classList.add('js');

const FREE_SHIPPING_THRESHOLD = 85; // theme setting: settings.free_shipping_threshold
const money = (n) => '$' + n.toFixed(2);

/* ---------- Header: mega menu (hover, click, keyboard) ---------- */
(() => {
  const items = document.querySelectorAll('.header__nav-item[data-mega]');
  let closeTimer;
  const closeAll = (except) => items.forEach((i) => {
    if (i === except) return;
    i.classList.remove('is-open');
    i.querySelector('[aria-expanded]')?.setAttribute('aria-expanded', 'false');
  });
  items.forEach((item) => {
    const trigger = item.querySelector('[aria-expanded]');
    const open = () => { clearTimeout(closeTimer); closeAll(item); item.classList.add('is-open'); trigger.setAttribute('aria-expanded', 'true'); };
    const close = () => { item.classList.remove('is-open'); trigger.setAttribute('aria-expanded', 'false'); };
    item.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') open(); });
    item.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') closeTimer = setTimeout(close, 140); });
    trigger.addEventListener('click', (e) => { e.preventDefault(); item.classList.contains('is-open') ? close() : open(); });
    item.addEventListener('focusout', (e) => { if (!item.contains(e.relatedTarget)) close(); });
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
})();

/* ---------- Drawers (menu + cart) ---------- */
const drawers = (() => {
  let lastFocus;
  const open = (el) => {
    lastFocus = document.activeElement;
    el.classList.add('is-open');
    el.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    document.querySelectorAll(`[aria-controls="${el.id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'true'));
    setTimeout(() => el.querySelector('[data-close]')?.focus(), 50);
  };
  const close = (el) => {
    el.classList.remove('is-open');
    el.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    document.querySelectorAll(`[aria-controls="${el.id}"]`).forEach((b) => b.setAttribute('aria-expanded', 'false'));
    lastFocus?.focus();
  };
  document.querySelectorAll('[data-open-drawer]').forEach((btn) =>
    btn.addEventListener('click', () => open(document.getElementById(btn.dataset.openDrawer))));
  document.querySelectorAll('.menu-drawer, .cart-drawer').forEach((d) => {
    d.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => close(d)));
    d.querySelectorAll('.menu-drawer__links a, .menu-drawer__secondary a').forEach((a) => a.addEventListener('click', () => close(d)));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.menu-drawer.is-open, .cart-drawer.is-open').forEach(close);
  });
  return { open, close };
})();

/* ---------- Cart (simulated) ---------- */
(() => {
  const drawer = document.getElementById('cart-drawer');
  const list = drawer.querySelector('.cart-drawer__items');
  const countEl = document.querySelector('.cart-count');
  const subtotalEl = drawer.querySelector('[data-subtotal]');
  const barText = drawer.querySelector('.shipping-bar p');
  const barFill = drawer.querySelector('.shipping-bar__fill');
  const lines = new Map();

  const render = () => {
    let count = 0, subtotal = 0;
    list.innerHTML = '';
    lines.forEach((l, id) => {
      count += l.qty; subtotal += l.qty * l.price;
      const row = document.createElement('div');
      row.className = 'cart-line';
      row.innerHTML = `
        <div class="well"><img src="${l.image}" alt="" width="76" height="76"></div>
        <div>
          <p class="cart-line__title">${l.title}</p>
          <div class="cart-line__qty">
            <button type="button" aria-label="Remove one ${l.title}" data-dec="${id}">&minus;</button>
            <span aria-live="polite">${l.qty}</span>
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
    barText.innerHTML = left > 0
      ? `You're <b>${money(left)}</b> away from free shipping.`
      : `<b>You've unlocked free shipping.</b>`;
    barFill.style.width = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100) + '%';
  };

  list.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]');
    if (inc) lines.get(inc.dataset.inc).qty++;
    if (dec) { const l = lines.get(dec.dataset.dec); if (--l.qty <= 0) lines.delete(dec.dataset.dec); }
    if (inc || dec) render();
  });

  document.querySelectorAll('[data-add-to-cart]').forEach((btn) => btn.addEventListener('click', (e) => {
    e.preventDefault();
    const { productId: id, title, price, image } = btn.dataset;
    const line = lines.get(id) || { title, price: parseFloat(price), image, qty: 0 };
    line.qty++; lines.set(id, line);
    render();
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
    drawers.open(drawer);
  }));
  render();
})();

/* ---------- Routine: photos develop into colour as they arrive (the page's moment) ---------- */
(() => {
  const steps = document.querySelectorAll('.routine-step');
  if (!('IntersectionObserver' in window)) { steps.forEach((s) => s.classList.add('is-developed')); return; }
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-developed'); io.unobserve(en.target); }
  }), { threshold: 0.45 });
  steps.forEach((s) => io.observe(s));
})();

/* ---------- Newsletter: inline validation ---------- */
(() => {
  const form = document.querySelector('.newsletter__form');
  if (!form) return;
  const input = form.querySelector('input[type="email"]');
  const msg = form.querySelector('.newsletter__msg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.checkValidity()) {
      msg.textContent = 'Enter an email address like name@domain.com.';
      msg.classList.add('is-error');
      input.setAttribute('aria-invalid', 'true');
      input.focus();
      return;
    }
    input.removeAttribute('aria-invalid');
    msg.classList.remove('is-error');
    msg.textContent = 'Mockup only: in the Shopify theme this posts to the customer form.';
  });
})();
