# Vivid Car Care: notes for every Claude session

## Where things live
- `vivid-theme/` is the real site: a custom Shopify OS 2.0 theme and **its own git repo** (github.com/ryanhalon7/vivid-theme). It is gitignored here. **Make changes here by default.**
- `mockups/` holds the older static HTML comps (Netlify preview). Edit them only when asked to by name.
- `vivid-storefront/` is reference material (old theme, product export CSV). Don't edit it.
- Docs: PROJECT.md (status, architecture, sitemap, feedback, launch checklist, open questions), DESIGN.md and PRODUCT.md (read by the Impeccable tool; keep their names).

## Going live
- Shopify's GitHub integration syncs `vivid-theme` `main` to the store's **draft** theme "vivid-theme/main". **Pushing to `main` deploys to that draft.** The public site changes only when someone publishes that theme in admin.
- Do the work on a feature branch. Before merging, run `shopify theme check` (0 errors required) and make sure every JSON template parses. Then fast-forward `main` and push.
- Run `git fetch` before merging. Admin edits in the theme editor are committed back to `main`, so never force-push.

## Design rules
- Direction: B2 Monotone (black, white, graphite; Barlow Condensed + Barlow). B1 and B3 stay swappable as Shopify color schemes, so use the `--color-*` variables and never hard-coded colors.
- Sections must map 1:1 between mockup and Liquid. Section CSS goes in `assets/section-<name>.css`.
- Use `snippets/scheme-class.liquid` to apply a section's color scheme.

## Running several tasks at once (lead + workers)
Send a batch of requests to **one lead session**. The lead runs from `vivid-theme/`, so worktrees are copies of the theme repo.
1. **Split the batch.** Turn the requests into tasks and give each task a list of files it owns. Tasks that would edit the same file run one after another, not in parallel.
2. **Start the workers.** Each task gets a `vivid-theme-worker` agent (`.claude/agents/vivid-theme-worker.md`) with `isolation: worktree`, run in the background. The brief names the task, the files it owns, the files it must not touch and the branch name.
3. **Review and merge.** As each worker reports, the lead reads its diff, runs theme check, merges the branch into `main` and pushes.
4. **Preview pass.** After the merges, the lead runs one `shopify theme dev` preview at 390px and 1440px. Only one session at a time may run `theme dev`, because every session on this machine shares the same dev theme.
5. **Report back.** One summary to the user, with anything that needs the client or admin moved to PROJECT.md §6 and §7.

- Shared files (`assets/base.css`, `layout/theme.liquid`, `config/settings_data.json`) get one owner at a time.
- Workers never push, merge, run `theme dev` or change the store. Store writes (`shopify store execute --allow-mutations`) happen only in the lead session, and only after the user approves them.
- If you open separate terminal sessions instead, give each one its own worktree (`claude --worktree <name>`).
