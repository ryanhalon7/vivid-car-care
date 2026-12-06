/* ==========================================================================
   product.js: PDP behaviour (loads after theme.js, which owns the cart).
   In the theme these become <product-gallery>, <variant-picker>,
   <before-after>, <hot-spots> and <sticky-atc> custom elements.
   Variant data comes from {{ product | json }} and the kit products' JSON.
   ========================================================================== */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = (n) => '$' + n.toFixed(2);
  const THRESHOLD = 85;

  /* ---------- Gallery: thumbs select a slide; below 990px the track swipes ---------- */
  const gallery = document.querySelector('[data-gallery]');
  const slides = gallery ? [...gallery.querySelectorAll('.gallery-pdp__slide')] : [];
  const thumbs = gallery ? [...gallery.querySelectorAll('.gallery-pdp__thumb')] : [];
  const track = gallery?.querySelector('.gallery-pdp__track');
  const countEl = gallery?.querySelector('[data-gallery-count]');
  const swipe = matchMedia('(max-width: 989px)');
  let current = 0;
  const show = (i, fromScroll) => {
    if (!gallery) return;
    current = i;
    slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
    thumbs.forEach((t, k) => t.setAttribute('aria-current', String(k === i)));
    if (countEl) countEl.textContent = `${i + 1} / ${slides.length}`;
    if (swipe.matches && !fromScroll) track.scrollTo({ left: slides[i].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
  };
  thumbs.forEach((t, k) => t.addEventListener('click', () => show(k)));
  gallery?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); show((current + 1) % slides.length); thumbs[current].focus(); }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); show((current - 1 + slides.length) % slides.length); thumbs[current].focus(); }
  });
  let scrollTick;
  track?.addEventListener('scroll', () => {
    if (!swipe.matches) return;
    cancelAnimationFrame(scrollTick);
    scrollTick = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== current) show(i, true);
    });
  }, { passive: true });

  /* ---------- Variant picker: bottle or kit, one-time or subscription ---------- */
  const form = document.querySelector('[data-product-form]');
  if (form) {
    const atcs = [...document.querySelectorAll('[data-pdp-atc]')];
    const priceEl = document.querySelector('[data-pdp-price]');
    const compareEl = document.querySelector('[data-pdp-compare]');
    const saveEl = document.querySelector('[data-pdp-save]');
    const optOut = form.querySelector('[data-option-name]');
    const planOut = form.querySelector('[data-plan-name]');
    const shipEl = form.querySelector('[data-ship]');
    const subPrices = form.querySelectorAll('[data-sub-price]');
    const oncePrice = form.querySelector('[data-once-price]');
    const stickyName = document.querySelector('[data-sticky-opt]');
    const stickyPrice = document.querySelector('[data-sticky-price]');
    const stickyImg = document.querySelector('[data-sticky-img]');

    const update = (fromUser) => {
      const opt = form.querySelector('input[name="setup"]:checked');
      const plan = form.querySelector('input[name="plan"]:checked');
      const d = opt.dataset;
      const base = parseFloat(d.price), compare = parseFloat(d.compare);
      const off = parseFloat(plan.dataset.off || '0');
      const price = Math.round(base * (1 - off) * 100) / 100;
      priceEl.textContent = money(price);
      compareEl.textContent = money(compare);
      saveEl.textContent = 'Save ' + Math.round((1 - price / compare) * 100) + '%';
      optOut.textContent = d.label;
      planOut.textContent = plan.dataset.label;
      oncePrice.textContent = money(base);
      subPrices.forEach((el) => { el.textContent = money(Math.round(base * 0.9 * 100) / 100); });
      const left = THRESHOLD - price;
      shipEl.innerHTML = left > 0
        ? `Add <b>${money(left)}</b> more for free US shipping.`
        : `<b>Free US shipping</b> is included with this order.`;
      const title = d.title + (off ? ' (subscription)' : '');
      atcs.forEach((b) => {
        Object.assign(b.dataset, { productId: d.id + (off ? '-sub' : ''), title, price: String(price), image: d.image });
        b.setAttribute('aria-label', `Add ${d.title} to cart, ${money(price)}`);
        b.querySelectorAll('[data-atc-price]').forEach((s) => { s.textContent = money(price); });
      });
      if (stickyName) stickyName.textContent = d.label + (off ? ' · Subscription' : '');
      if (stickyPrice) stickyPrice.textContent = money(price);
      if (stickyImg) stickyImg.src = d.image;
      if (fromUser && d.slide) show(parseInt(d.slide, 10));
    };
    form.addEventListener('change', (e) => update(e.target.name === 'setup'));
    update(false);
  }

  /* ---------- Before/after: the range input sets --pos ---------- */
  document.querySelectorAll('[data-before-after]').forEach((root) => {
    const input = root.querySelector('input[type="range"]');
    const set = () => root.style.setProperty('--pos', input.value + '%');
    input.addEventListener('input', set); set();
  });

  /* ---------- Hotspots: one open at a time; Escape and outside clicks close ---------- */
  const spots = [...document.querySelectorAll('.hotspot__btn')];
  const closeAll = (except) => spots.forEach((b) => b !== except && b.setAttribute('aria-expanded', 'false'));
  // The first card opens by default on wide screens only; on a phone it would cover the bottle
  if (matchMedia('(max-width: 989px)').matches) closeAll();
  spots.forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = b.getAttribute('aria-expanded') !== 'true';
    closeAll(b); b.setAttribute('aria-expanded', String(open));
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('.hotspot')) closeAll(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = spots.find((b) => b.getAttribute('aria-expanded') === 'true');
    if (open) { open.setAttribute('aria-expanded', 'false'); open.focus(); }
  });

  /* ---------- Sticky add-to-cart: shown while the main button is off screen (and above the footer) ---------- */
  const sticky = document.querySelector('[data-sticky-atc]');
  const mainAtc = document.querySelector('.buybox [data-pdp-atc]');
  const footer = document.querySelector('.footer');
  if (sticky && mainAtc && 'IntersectionObserver' in window) {
    // Off screen either way: above (scrolled past) or below (a phone, where the gallery fills the first screen)
    let atcGone = false, footerIn = false;
    const sync = () => {
      const on = atcGone && !footerIn;
      sticky.classList.toggle('is-shown', on);
      on ? sticky.removeAttribute('inert') : sticky.setAttribute('inert', '');
    };
    new IntersectionObserver(([en]) => {
      atcGone = !en.isIntersecting;
      sync();
    }).observe(mainAtc);
    new IntersectionObserver(([en]) => { footerIn = en.isIntersecting; sync(); }).observe(footer);
    sticky.setAttribute('inert', '');
  }
})();
