# samuelmf.com

Personal website and writing by Samuel Martin Frias: a London engineer building trading systems. The site is a static SvelteKit build (Svelte 5, MDsveX, Tailwind CSS 4) prerendered with `@sveltejs/adapter-static` and served by nginx.

## Commands

```sh
pnpm install
pnpm dev        # local development server
pnpm build      # static prerender to build/
pnpm preview    # serve the built site locally
pnpm check      # svelte-kit sync + svelte-check
pnpm lint       # prettier --check + eslint
```

Node 22 and pnpm 9/10 are expected (see `package.json` and `Dockerfile`).

## Routes

| Route | Source | Indexed |
| --- | --- | --- |
| `/` | `src/routes/+page.svelte` | yes |
| `/portfolio` | `src/routes/portfolio/+page.svelte` | yes |
| `/portfolio/<slug>` | `src/routes/portfolio/<slug>/` | yes |
| `/writing` | `src/routes/writing/+page.svelte` | yes |
| `/writing/<slug>` | `src/routes/writing/<slug>/` | yes |
| `/food`, `/food/<slug>` | `src/routes/food/` | no |
| `/reyes-ale`, `/cumple-mama` | personal routes | no |

Personal routes are still prerendered as static HTML, but they carry `<meta name="robots" content="noindex, nofollow">`, are excluded from `sitemap.xml` and `rss.xml`, and are deliberately not listed in `robots.txt` (listing them there would disclose the paths).

## Static rendering and sharing metadata

- `src/routes/+layout.js` sets `prerender = true` and `trailingSlash = 'never'` for every route. `svelte.config.js` uses `adapter-static` with a `404.html` fallback and `prerender.entries = ['*']`.
- `src/lib/seo.ts` holds the canonical origin, site name, default Open Graph image and the private-route list. The origin defaults to `https://samuelmf.com` and can be overridden at build time with `VITE_SITE_URL`.
- `src/routes/+layout.svelte` emits tags that must exist once per page: favicon, canonical URL, RSS alternate link, author, `og:site_name`, `og:locale`, `og:type` (`article` for writing posts), `og:url`, `twitter:card`, the default Open Graph image on the homepage, and `noindex` for personal routes. It does not emit a title or description, so pages can own those without duplication.
- `src/lib/components/Seo.svelte` emits page-level metadata: title, description, `og:title`, `og:description`, `og:image`, image alt text, Twitter equivalents and optional `article:*` tags. Pass `title` only when the page does not already render its own `<title>`.
- Pages that emit their own `<svelte:head>` metadata today:
  - `/` sets its own title and description.
  - `/portfolio` sets its own title; the portfolio layout adds its description and Open Graph title.
  - `/portfolio/paced` and `/portfolio/sparse-bayesian-learning` are `+page.svelte` files with their own title, description and Open Graph tags. The portfolio layout detects `+page.svelte` detail routes and leaves their metadata alone.
  - `/portfolio/*` routes written as `+page.svx` or `+page.md` have no head of their own; the portfolio layout fills in title, description and image from `src/lib/content.ts` (falling back to a humanised slug).
  - `/writing` and `/writing/tauri-ios-black-bar` use `Seo.svelte`. The article layout adds a dated byline and `article:published_time` / `article:tag`.
- `src/routes/sitemap.xml/+server.js` and `src/routes/rss.xml/+server.js` are prerendered endpoints. The sitemap discovers `portfolio/*` and `writing/*` detail routes with `import.meta.glob`, so a new route is listed without editing the endpoint; personal routes are filtered out. The RSS feed lists public writing posts only.

If you add a new public route, add its layout/page metadata as described above and make sure it is not under `PRIVATE_ROUTE_PREFIXES`. It will be picked up by the sitemap automatically only if it lives under `portfolio/` or `writing/`; add other routes to the seed list in the sitemap endpoint.

## Deployment

### Docker / nginx

```sh
docker build -t samu-site .
docker run --rm -p 8080:80 samu-site
# with a different canonical origin:
docker build --build-arg SITE_URL=https://example.com -t samu-site .
```

The image serves `build/` with nginx. Deep links work because `try_files` maps `/portfolio/paced` to `portfolio/paced.html` (and also accepts `portfolio/paced/index.html`). Trailing-slash URLs are redirected to the extensionless form, unknown paths return a real 404 using `404.html`, hashed `_app/immutable/` assets are cached for a year, and other static files for a week.

### GitHub Pages

`.github/workflows/deploy.yml` builds the site and deploys `build/` to GitHub Pages. It passes `BASE_PATH`, which is currently not wired into `svelte.config.js`; check the workflow before relying on a repository-subpath deployment.

## Repository layout

```
src/
  app.html, app.css, app.d.ts
  lib/
    content.ts              portfolio, writing and recipe data
    seo.ts                  canonical origin, helpers, private route list
    components/Seo.svelte   per-page metadata component
    components/...          navigation, homepage sections, devices, UI
  routes/
    +layout.js/.svelte      global head, navigation, prerender flags
    +page.svelte            homepage
    portfolio/              index, layout, case studies
    writing/                index and articles (MDsveX)
    food/, reyes-ale/, cumple-mama/   personal routes (noindex)
    sitemap.xml/, rss.xml/  prerendered discovery endpoints
static/                     images, PDFs, scripts, robots.txt
```

See `PORTFOLIO_GUIDE.md` for adding portfolio entries and `src/routes/writing/README.md` for articles.
