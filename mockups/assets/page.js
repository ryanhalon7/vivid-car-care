/* page.js — content pages (mockup). Ports to theme/assets/resource-list.js. */

/* <resource-filter>: filters download cards by name as you type, hides empty groups, updates the count. */
if (!customElements.get('resource-filter')) {
  customElements.define('resource-filter', class extends HTMLElement {
    connectedCallback() {
      this.input = this.querySelector('[data-resource-search]');
      this.cards = [...this.querySelectorAll('[data-resource]')];
      this.groups = [...this.querySelectorAll('[data-resource-group]')];
      this.count = this.querySelector('[data-resource-count]');
      this.empty = this.querySelector('[data-resource-empty]');
      this.input?.addEventListener('input', () => this.filter());
    }
    filter() {
      const terms = this.input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      this.cards.forEach((card) => {
        const match = terms.every((t) => card.dataset.resource.includes(t));
        card.hidden = !match;
        if (match) shown += 1;
      });
      this.groups.forEach((g) => { g.hidden = !g.querySelector('[data-resource]:not([hidden])'); });
      if (this.count) this.count.textContent = shown;
      if (this.empty) this.empty.hidden = shown > 0;
    }
  });
}
