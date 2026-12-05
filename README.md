# rayedriasat.github.io

Source for Rayed Riasat Rabbi's research and engineering portfolio, published at <https://rayedriasat.github.io>.

Static site built with [Astro](https://astro.build) and TypeScript. No server, database or API keys. Google Analytics 4 loads only when `analytics.ga4` in `src/data/site.ts` is set (it is set now; cookieless pings in the EEA, UK and Switzerland until consent), see `src/components/Analytics.astro`.

## Editing content

| What | Where |
|---|---|
| Profile, nav, research lines, papers, news, demos, archive, education, recognition, skills | `src/data/site.ts` |
| Google Analytics 4 measurement ID (empty = no analytics) | `analytics.ga4` in `src/data/site.ts` |
| Featured projects (card data in frontmatter, case study in the body) | `src/content/projects/*.md` |
| Project screenshots and photos (optimised to AVIF/WebP at build time) | `src/assets/` |
| Social preview image | `public/og.png` |

Pages: `/` (home), `/research/`, `/projects/`. A project gets its own page at `/projects/<file-name>` when its frontmatter has `detailPage: true`. The schema is in `src/content.config.ts`, and the build fails if a field is missing or mistyped.

## Display modes

Every visitor starts in the calm academic view. The **Kinetic** button in the header opts into the live WebGL background (`Atmosphere.astro`) and the heading light (`TextLight.astro`); nothing of either loads until then. The choice is stored in `localStorage` (`kinetic-mode`, beside `theme`) and restored before first paint in `src/layouts/Base.astro`, so it holds across pages, back/forward and tabs. Scroll reveals and hover lifts run only when the OS allows motion or Kinetic is on (`html.motion`).

When the routes change, add them to `OURS` in `public/sw.js` and bump its `VERSION`.

## Commands

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # type-check (astro check) and build into dist/
npm run preview   # serve the built site
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. In the repository settings, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**, and no custom domain should be configured.
