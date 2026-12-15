# Ersan Uysal – AI Portfolio

Bilingual (English / Türkçe) portfolio site built with [Astro](https://astro.build). Static output: no backend, no database, no paid services.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build into dist/
```

Requires Node.js 22 or newer.

## Add a new project

1. Copy an existing pair from `src/content/projects/en/` and `src/content/projects/tr/` (same file name in both folders, e.g. `my-project.md`).
2. Edit the front matter (title, order, summary, status, role, year, stack…) and the text.
3. Optional before/after images: put them in `public/images/<project>/` and list them under `gallery:` in the front matter.

The home page card and the case study page are created automatically.

## Edit site text

All interface text, experience, education and contact links are in `src/i18n.ts` (one block per language). Add your GitHub URL to `site.github` there to show the GitHub link.

## Deploy

**GitHub Pages (current):** the workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`. One-time setup: the repository is named `ersanuysal.github.io`, and Settings › Pages › Source is set to *GitHub Actions*. Live at https://ersanuysal.github.io/


**Cloudflare Pages (recommended):** push this folder to a GitHub repository, then in Cloudflare › Workers & Pages › Create › Pages › Connect to Git, pick the repository and set:

- Build command: `npm run build`
- Build output directory: `dist`
- Environment variable: `NODE_VERSION` = `22`

**Render (alternative):** New › Static Site, connect the repository, build command `npm install && npm run build`, publish directory `dist`.

After the first deploy, change `site` in `astro.config.mjs`, the canonical link in `src/pages/index.astro` and the sitemap line in `public/robots.txt` to your final address (for example a custom domain).

## Content rules

- No confidential LC Waikiki data: no internal URLs, names, source code, keys, customer data or internal figures.
- Only verified results; projects are described by method, not by internal findings.
