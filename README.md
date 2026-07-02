# autowright.dev

The website for **Autowright** — self-healing Playwright automation. Change
one import in your Playwright script; when it breaks, Autowright captures the
evidence, diagnoses the failure, and opens a pull request with the fix.

This repo holds the landing page and the full documentation, deployed to
[autowright.dev](https://autowright.dev) via Vercel.

## Stack

- [Astro 5](https://astro.build) — static output
- [Starlight](https://starlight.astro.build) — docs (sidebar, search, MDX)
- [Tailwind CSS 3](https://tailwindcss.com) — landing page styling
- Alpine.js (CDN) — landing page interactivity

## Development

```bash
npm install
npm run dev        # dev server (search is disabled in dev)
npm run build      # production build → dist/
npm run preview    # serve the built site (search works here)
```

Checks:

```bash
npm run check:types   # astro check
npm run lint          # eslint
npm run format        # prettier
```

## Structure

```
src/
  pages/index.astro        # landing page
  components/landing/      # hero, features, code tabs, quick start, CTA
  content/docs/            # documentation (MDX)
    getting-started/       # introduction, installation, quick start
    concepts/              # how it works, classification, artifacts, fix lifecycle
    packages/              # browser, service, fixer, dashboard
    api/                   # browser API, types, service HTTP API
    guides/                # migration, CI/CD, debugging, cost, best practices
    examples/              # basic scraper, login flow, scheduled, chaos demo
    reference/             # configuration, env vars, self-hosting
  styles/                  # landing.css + Starlight theme overrides
astro.config.mjs           # site config + docs sidebar
vercel.json                # build settings, headers, redirects
```

To add a docs page: create the `.mdx` under `src/content/docs/` and add its
slug to the sidebar in `astro.config.mjs`.

## Deployment

Vercel builds from this repo's `main` (`npm run build`, output `dist/`,
settings in `vercel.json`). Pushing to `main` deploys.

## Related

- [autowright-browser](https://github.com/nawaaz-korvol/autowright-browser) —
  the `@autowright/browser` package users install
- The service, fixer, and dashboard live in the private `autowright-v3`
  monorepo (this site documents them under Self-Hosting)

## License

MIT
