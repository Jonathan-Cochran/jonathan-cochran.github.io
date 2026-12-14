---
summary: How to update content, images, and files for the site.
read_when:
  - Updating copy, hero, experience, or social links.
  - Replacing images or the resume PDF.
---
# Content Guide

## Primary Content Source
Most content is configured in `config.yaml` under `params:`. Common sections include:
- `hero`: headline, subtitle, hero image, resume button.
- `about`: bio, focus groups, profile image.
- `experience`, `projects`, `achievements`, `lab`, `contact`.

## Images and Files
- Place images in `static/images/` and reference them as `/images/...`.
- Place downloadable files (resume) in `static/files/` and reference `/files/...`.

## Updating the Resume
1. Replace `static/files/JonathanCochranResume.pdf`.
2. Confirm the hero button `url` in `config.yaml` points to `/files/JonathanCochranResume.pdf`.

## Adding or Editing Sections
- Follow the homepage structure in `config.yaml`.
- Keep dates and titles consistent for readability.
- If a new content section is added, update `docs/ProjectOverview.md` and `docs/codexcontext.md`.

## Portfolio
- Edit `menus.main` for navigation. Built-in theme section links are disabled to avoid duplicates. Keep the matching menu entry in sync when enabling or removing a section.
- In `params.projects.items`, give each entry a unique, stable lowercase `id` for links. The first item is featured. Set `current: true` to include it under Currently building.
- Use `status`, `content`, `image`, and `badges` for the preview. Reuse exact badge spellings for filtering. Add public `url` and `source` links only when available. Use `story` and an ordered `flow` list for How it works.
- Order `experience.items` newest first. Each entry needs a company or milestone name, date, job, category and content. Categories generate the filter buttons. Focus and image are optional. Start dates with a four-digit year for the fallback graphic.
- Put illustrated stories in `achievements.items` and short dated entries in `achievements.awards`.
- Edit `params.lab` for the walkthrough introduction and four steps. Keep the order Edit, Template, Build, Publish aligned with the samples in `layouts/partials/sections/lab.html`. Paths are relative to the repository root on main. The preview starts with `params.hero.subtitle` and simulates edits locally in `static/js/portfolio.js`.
