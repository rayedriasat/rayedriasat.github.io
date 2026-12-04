# rayedriasat.github.io

Source for Rayed Riasat Rabbi's research and engineering portfolio, published at <https://rayedriasat.github.io>.

Static site built with [Astro](https://astro.build) and TypeScript. No server, database, analytics or API keys.

## Editing content

| What | Where |
|---|---|
| Profile, research interests, strengths, smaller projects, education, recognition, skills | `src/data/site.ts` |
| Google Analytics 4 measurement ID (empty = no analytics) | `analytics.ga4` in `src/data/site.ts` |
| Featured projects (card data in frontmatter, case study in the body) | `src/content/projects/*.md` |
| Project screenshots and photos (optimised to AVIF/WebP at build time) | `src/assets/` |
| Social preview image | `public/og.png` |

A project gets its own page at `/projects/<file-name>` when its frontmatter has `detailPage: true`. The schema is in `src/content.config.ts`, and the build fails if a field is missing or mistyped.

## Commands

```sh
npm install
npm run dev       # local dev server at http://localhost:4321
npm run build     # type-check (astro check) and build into dist/
npm run preview   # serve the built site
```

## Deployment

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`. In the repository settings, **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**, and no custom domain should be configured.
