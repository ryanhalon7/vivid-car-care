# Vivid Car Care: notes for every Claude session

## Where things live
- `vivid-theme/` is the real site: a custom Shopify OS 2.0 theme and **its own git repo** (github.com/ryanhalon7/vivid-theme). It is gitignored here. **Make changes here by default.**
- `mockups/` holds the older static HTML comps (Netlify preview). Edit them only when asked to by name.
- `vivid-storefront/` is reference material (old theme, product export CSV). Don't edit it.
- Docs: PROJECT.md (status, architecture, sitemap, feedback, launch checklist, open questions), DESIGN.md and PRODUCT.md (read by the Impeccable tool; keep their names).

## Going live
- Shopify's GitHub integration syncs `vivid-theme` `main` to the store theme. **Pushing to `main` deploys.**
- Do the work on a feature branch. Before merging, run `shopify theme check` (0 errors required) and make sure every JSON template parses. Then fast-forward `main` and push.
- Run `git fetch` before merging. Admin edits in the theme editor are committed back to `main`, so never force-push.

## Design rules
- Direction: B2 Monotone (black, white, graphite; Barlow Condensed + Barlow). B1 and B3 stay swappable as Shopify color schemes, so use the `--color-*` variables and never hard-coded colors.
- Sections must map 1:1 between mockup and Liquid. Section CSS goes in `assets/section-<name>.css`.
- Use `snippets/scheme-class.liquid` to apply a section's color scheme.

## Running several sessions at once
- Never have two sessions edit the same working tree. Give each one its own git worktree (`claude --worktree <name>`), or let one lead session start worktree-isolated agents and merge their work.
- Shared files (`assets/base.css`, `layout/theme.liquid`, `config/settings_data.json`) get one owner at a time.
- Commit after each finished task so other worktrees start from a known state.
