/* ==========================================================================
   collection.js: collection page behaviour (loads after theme.js, which owns the cart and the site drawers).
   In the theme this becomes <collection-filters> (Search & Discovery facets via the section rendering API:
   checkboxes update the URL and fetch the filtered grid), <facets-drawer>, <subcategory-carousel> and
   <product-card-media> (touch swipe). The mockup filters and sorts client-side so the client can try it.
   ========================================================================== */
(() => {
  const root = document.querySelector('[data-collection]');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const grid = root.querySelector('[data-grid]');
  const items = [...grid.querySelectorAll('[data-product]')];
  const breaks = [...grid.querySelectorAll('[data-break]')];
  const sortEl = root.querySelector('[data-sort]');
  const statusEl = root.querySelector('[data-status]');
  const emptyEl = root.querySelector('[data-empty]');
  const endEl = root.querySelector('[data-end]');
  const moreBtn = root.querySelector('[data-more]');
  const panel = root.querySelector('[data-facets-panel]');
  const boxes = [...panel.querySelectorAll('[data-facet]')];
  const facetCountEl = root.querySelector('[data-facet-count]');
  const applyBtn = panel.querySelector('[data-facet-apply]');
  const headClear = panel.querySelector('.facets-panel__clear');
  const total = items.length;
  const PAGE = 12; // the theme paginates by 24; 12 here so the paged state shows with 20 products

  const state = { sort: 'featured', limit: PAGE };

  const matchesFacet = (el, attr, val) => {
    if (attr === 'price') {
      const [lo, hi] = val.split('-').map(Number);
      const p = Number(el.dataset.price);
      return p >= lo && p < hi;
    }
    if (attr === 'surface') return el.dataset.surface.split(' ').includes(val);
    return el.dataset[attr] === val;
  };
  const checked = () => {
    const groups = {};
    boxes.filter((b) => b.checked).forEach((b) => (groups[b.dataset.facet] ||= []).push(b.value));
    return groups;
  };
  const matchesFacets = (el, groups, skip) =>
    Object.entries(groups).every(([attr, vals]) => attr === skip || vals.some((v) => matchesFacet(el, attr, v)));

  const sorters = {
    featured: (a, b) => a.dataset.index - b.dataset.index,
    best: (a, b) => a.dataset.rank - b.dataset.rank,
    'price-asc': (a, b) => a.dataset.price - b.dataset.price || a.dataset.index - b.dataset.index,
    'price-desc': (a, b) => b.dataset.price - a.dataset.price || a.dataset.index - b.dataset.index,
  };

  // Proof blocks sit after every two full rows (three on a 2-column phone grid), including after the last
  // shown row while more pages remain. On the unfiltered, fully loaded grid the next unused block closes it.
  const columns = () => getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const plural = (n) => `${n} product${n === 1 ? '' : 's'}`;

  const layout = () => {
    const groups = checked();
    const filtered = Object.keys(groups).length > 0;
    const visible = items.filter((el) => matchesFacets(el, groups)).sort(sorters[state.sort]);
    const shown = visible.slice(0, state.limit);
    const cols = columns();
    const every = cols >= 3 ? cols * 2 : cols * 3;
    const frag = document.createDocumentFragment();
    let b = 0;
    shown.forEach((el, i) => {
      el.hidden = false;
      frag.append(el);
      const n = i + 1;
      if (n % every === 0 && (n < shown.length || shown.length < visible.length) && b < breaks.length) { breaks[b].hidden = false; frag.append(breaks[b++]); }
    });
    if (!filtered && shown.length === visible.length && shown.length >= every && b < breaks.length) { breaks[b].hidden = false; frag.append(breaks[b++]); }
    for (; b < breaks.length; b++) { breaks[b].hidden = true; frag.append(breaks[b]); }
    items.filter((el) => !shown.includes(el)).forEach((el) => { el.hidden = true; frag.append(el); });
    grid.append(frag);

    const n = visible.length;
    statusEl.textContent = filtered ? `${n} of ${plural(total)}` : plural(total);
    emptyEl.hidden = n > 0;
    endEl.hidden = n === 0;
    const all = shown.length === n;
    endEl.querySelector('[data-end-text]').textContent = !all ? `Showing ${shown.length} of ${plural(n)}` : filtered ? `That's all ${plural(n)} for these filters` : `You've seen all ${plural(total)}`;
    endEl.querySelector('[data-progress]').style.width = `${n ? (shown.length / n) * 100 : 0}%`;
    moreBtn.hidden = all;
    applyBtn.textContent = n ? `Show ${plural(n)}` : 'No matches';

    const active = boxes.filter((x) => x.checked).length;
    facetCountEl.hidden = !active;
    facetCountEl.textContent = active;
    headClear.hidden = !active;

    // Each count reflects the other groups, so a zero tells you before you tick it
    boxes.forEach((box) => {
      const c = items.filter((el) => matchesFacets(el, groups, box.dataset.facet) && matchesFacet(el, box.dataset.facet, box.value)).length;
      const label = box.closest('.facet');
      label.querySelector('.facet__count').textContent = c;
      label.classList.toggle('is-empty', c === 0 && !box.checked);
    });
    return shown;
  };

  // Fade the grid out, re-flow it, fade back in: one settle, no per-card choreography
  let timer;
  const update = () => {
    state.limit = PAGE;
    if (reduce) return layout();
    grid.classList.add('is-updating');
    clearTimeout(timer);
    timer = setTimeout(() => { layout(); grid.classList.remove('is-updating'); }, 90);
  };

  sortEl.addEventListener('change', () => { state.sort = sortEl.value; update(); });
  boxes.forEach((box) => box.addEventListener('change', update));
  root.querySelectorAll('[data-clear]').forEach((btn) => btn.addEventListener('click', () => {
    boxes.forEach((x) => (x.checked = false));
    update();
  }));
  moreBtn.addEventListener('click', () => {
    const before = state.limit;
    state.limit += PAGE;
    const shown = layout();
    shown[before]?.querySelector('.product-card__title a')?.focus({ preventScroll: true }); // keyboard users land on the first new card
  });

  /* ---------- Facets panel: sidebar from 1180px, drawer below ---------- */
  const mobile = matchMedia('(max-width: 1179px)');
  const openBtn = root.querySelector('[data-facets-open]');
  let lastFocus;
  const setInert = () => panel.toggleAttribute('inert', mobile.matches && !panel.classList.contains('is-open'));
  const openPanel = () => {
    lastFocus = document.activeElement;
    panel.classList.add('is-open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    setInert();
    setTimeout(() => panel.querySelector('.facets-panel__close').focus(), 60);
  };
  const closePanel = () => {
    if (!panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setInert();
    lastFocus?.focus();
  };
  openBtn.addEventListener('click', openPanel);
  panel.querySelectorAll('[data-facets-close]').forEach((el) => el.addEventListener('click', closePanel));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePanel(); });
  mobile.addEventListener('change', () => { if (!mobile.matches) closePanel(); setInert(); });
  setInert();

  // Re-align proof blocks when the column count changes
  let cols = columns();
  addEventListener('resize', () => {
    const c = columns();
    if (c !== cols) { cols = c; layout(); }
  });

  // Subcategory links arrive with ?filter= (the theme links to each collection; same idea as filter.p.* params)
  const PRESETS = {
    paint: [['surface', 'paint']], wheels: [['surface', 'wheels']], interior: [['surface', 'interior']], glass: [['surface', 'glass']],
    microfiber: [['type', 'microfiber']], kits: [['type', 'kit']], aerosols: [['type', 'aerosol']],
    under25: [['price', '0-15'], ['price', '15-25']],
  };
  const params = new URLSearchParams(location.search);
  (PRESETS[params.get('filter')] || []).forEach(([attr, val]) => {
    const box = boxes.find((x) => x.dataset.facet === attr && x.value === val);
    if (box) { box.checked = true; box.closest('details').open = true; }
  });
  if (params.get('sort') in sorters) { state.sort = params.get('sort'); sortEl.value = state.sort; }
  layout();

  /* ---------- Subcategory carousel: arrows appear only when there's more to see ---------- */
  const track = document.querySelector('[data-subcats-track]');
  const prev = document.querySelector('[data-subcats-prev]');
  const next = document.querySelector('[data-subcats-next]');
  if (track) {
    const sync = () => {
      prev.hidden = track.scrollLeft < 8;
      next.hidden = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };
    const step = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: reduce ? 'auto' : 'smooth' });
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  /* ---------- Card media: touch swipe between packshot and infographic, with a dash indicator ---------- */
  root.querySelectorAll('.product-card--grid.has-alt').forEach((card) => {
    const media = card.querySelector('.card-media');
    const dots = [...card.querySelectorAll('.card-dots i')];
    const set = (i) => { dots.forEach((d, k) => d.classList.toggle('is-active', k === i)); card.classList.toggle('is-alt', i === 1); };
    set(0);
    let tick;
    media.addEventListener('scroll', () => {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(() => set(Math.round(media.scrollLeft / media.clientWidth)));
    }, { passive: true });
  });
})();
