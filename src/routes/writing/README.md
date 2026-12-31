# Writing section

Articles are MDsveX pages. The index and each article layout emit metadata through `$lib/components/Seo.svelte`; the root layout owns canonical, `og:url` and `og:type`.

## Adding an article

1. Create `src/routes/writing/<slug>/`.
2. Copy `+layout.svelte` from an existing article folder and update the fallback metadata (title, description, date, tags, image). The layout looks the post up in `writingPosts` by the URL slug, so the fallback is only used if the entry is missing.
3. Create `+page.svx` with a single `#` heading. Use `##` for sections and `###` for subsections; do not add a second `#` heading in the body.
4. Add the post to `writingPosts` in `src/lib/content.ts`, most recent first. Include an accurate `description`, the `date` (YYYY-MM-DD), `tags`, `slug` and `href`.

```svx
---
title: Article title
description: One or two accurate sentences for the index card, meta description and RSS.
date: 2025-01-21
tags: ["Tag1", "Tag2"]
---

# Article title

Opening paragraph.

## First section
```

The RSS feed (`/rss.xml`) and sitemap (`/sitemap.xml`) read from `writingPosts` and the route folders, so a new article appears in both after a build. Only public writing posts belong in the feed; recipes and personal routes are excluded.

Structure:

```
src/routes/writing/
├── +page.svelte              # listing
├── README.md
└── <slug>/
    ├── +layout.svelte        # article layout: Seo, byline, copy buttons
    └── +page.svx             # article content
```
