# Portfolio Entry Guide

How to add a portfolio case study. The site is fully prerendered; every route is static HTML, and metadata is generated at build time.

## Checklist

1. Create `src/routes/portfolio/<slug>/` using kebab-case.
2. Add the page: `+page.svx` (MDsveX with frontmatter), `+page.md`, or `+page.svelte` for custom layouts.
3. Put images in `static/images/<project>/` and reference them from the page.
4. Add an entry to `portfolioItems` in `src/lib/content.ts`.
5. Run `pnpm build` and check the generated page and `/sitemap.xml`.

## Frontmatter

For `+page.svx` and `+page.md`:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | Display title. Also used in `<title>` and Open Graph tags via `content.ts`. |
| `description` | yes | One or two accurate sentences. Use the same text in `content.ts`. |
| `image` | yes | Path under `/images/...`. Used as the Open Graph image. |
| `tags` | yes | Short technology or category list. |

Example:

```svx
---
title: "Project name"
description: "What the project is, in one or two plain sentences."
image: "/images/project-name/hero.png"
tags: ["Rust", "TypeScript"]
---

# {title}

Introductory paragraph.

## What it does

## How it works

## Limitations
```

## Metadata rules

The portfolio layout (`src/routes/portfolio/+layout.svelte`) adds metadata to avoid gaps without duplicating tags:

- `+page.svx` and `+page.md` detail routes render no head of their own. The layout emits `<title>`, description, Open Graph and Twitter tags from the matching `portfolioItems` entry in `content.ts`. If there is no matching entry, the title falls back to the humanised slug and the image to the site default, so add the `content.ts` entry.
- `+page.svelte` detail routes are treated as self-managed. The layout emits nothing for them, so the page must render its own tags, ideally with `$lib/components/Seo.svelte`:

```svelte
<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';

	const metadata = {
		title: 'Project name — Samuel Martin Frias',
		description: 'What the project is, in one or two plain sentences.',
		image: '/images/project-name/hero.png'
	};
</script>

<Seo
	title={metadata.title}
	description={metadata.description}
	image={metadata.image}
	imageAlt="Short description of the image"
	type="article"
/>
```

Do not add `<title>`, `<meta name="description">`, canonical or Open Graph tags elsewhere: the root layout already sets canonical, `og:url`, `og:site_name`, `og:type` and `twitter:card`.

## `content.ts` entry

```ts
{
	title: "Project name",
	description: "What the project is, in one or two plain sentences.",
	image: "/images/project-name/hero.png",
	tags: ["Rust", "TypeScript"],
	slug: "project-name",
	href: "/portfolio/project-name"
}
```

Keep the `slug` and `href` in step with the folder name. The sitemap discovers the route from the folder automatically; the portfolio index reads `portfolioItems`.

## Images

- Hero / social image: 1200x630 is the usual target; existing assets are reused where they fit. Keep files reasonably small.
- Paths start with `/images/<project>/`; use absolute paths from the site root.
- Use accurate alt text that describes the screenshot rather than repeating the title.

## Writing style

- British English, first person, plain and specific.
- Describe what the code actually does. Do not add speed-ups, awards, user numbers or compliance claims that the source does not support.
- State limitations and prototype status where they apply.
- Avoid emoji and marketing language.
- Preserve existing public links (repository, demo, store listings).

## Personal routes

Do not put personal or family routes under `portfolio/`. They are kept out of search indexes and feeds by `PRIVATE_ROUTE_PREFIXES` in `src/lib/seo.ts`; personal routes stay prerendered only.
