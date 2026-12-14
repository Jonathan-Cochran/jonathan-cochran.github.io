---
summary: Working context with key invariants and operational notes for this Hugo site.
read_when:
  - Before broad changes to site structure or deployment.
---
# Codex Context

## Critical Invariants (Do Not Break)
- `config.yaml` is the single source of truth for site content and layout.
- `public/` is generated output; do not hand-edit it.
- Assets live in `static/` and are referenced with `/`-prefixed paths.
- The theme is a git submodule at `themes/hugo-profile`; avoid vendor edits unless necessary.
- The career timeline uses a local override at `layouts/partials/sections/experience.html` plus `static/js/portfolio.js`.
- The hero section is overridden locally at `layouts/partials/sections/hero/index.html`.

## Quick Orientation
- Content updates: edit `config.yaml`, update assets in `static/`.
- Deployment: handled by `.github/workflows/deploy_gh_pages.yaml`.
- Base URL: `baseURL` in `config.yaml` should remain accurate for production.

## When to Update This Doc
- Any change to deployment behavior or build commands.
- Any new content source beyond `config.yaml`.
- Any change to how assets are served or organized.

## Homepage behavior
- The homepage uses a local index template. Keep section IDs in sync with `menus.main` and the jump dialog in `static/js/portfolio.js`.
- The first project gets a wide layout. The hero links to projects with `current: true`.
- Native details elements expose project stories, career entries and awards without JavaScript. Filtering, keyboard shortcuts and the editable Lab preview require JavaScript. All four walkthrough stages remain visible without it.
- Check both color modes, mobile navigation, Ctrl/Cmd+K, project filters, the full timeline and the Lab preview and reset button after layout changes.
