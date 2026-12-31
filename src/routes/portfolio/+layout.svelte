<script lang="ts">
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import { page } from '$app/stores';
	import Seo from '$lib/components/Seo.svelte';
	import { getPortfolioItem } from '$lib/content';

	let { children } = $props();

	// Detail pages written as +page.svelte render their own title, description
	// and Open Graph tags. Pages written as .svx/.md do not, so the layout fills
	// those in from content.ts to avoid duplicate metadata.
	const selfManagedSlugs = new Set(
		Object.keys(import.meta.glob('/src/routes/portfolio/*/+page.svelte'))
			.map((key) => key.split('/').filter(Boolean).slice(-2)[0])
			.filter(Boolean)
	);

	function humanise(slug: string): string {
		return slug
			.split('-')
			.map((word) => (word ? word[0].toUpperCase() + word.slice(1) : word))
			.join(' ');
	}

	let pathname = $derived($page.url.pathname);
	let slug = $derived(pathname.split('/').filter(Boolean)[1] ?? '');
	let isIndex = $derived(!slug);
	let item = $derived(slug ? getPortfolioItem(slug) : undefined);
	let needsSeo = $derived(Boolean(slug) && !selfManagedSlugs.has(slug));
</script>

{#snippet body()}
	<div class="mb-8">
		<a href="/" class="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-6">
			<ArrowLeft class="h-4 w-4 mr-2" />
			Back to Home
		</a>
	</div>

	<article class="prose prose-lg prose-gray dark:prose-invert max-w-none">
		{@render children?.()}
	</article>
{/snippet}

{#if isIndex}
	<Seo
		description="Selected engineering projects by Samuel Martin Frias: Paced, Taures, LosingAlpha, ODE Composer, the Smart Baby Buggy and animal-inspired robotics."
		ogTitle="Portfolio — Samuel Martin Frias"
	/>
	<div class="min-h-screen pt-24 pb-20">
		<div class="max-w-4xl mx-auto px-4">
			{@render body()}
		</div>
	</div>
{:else if needsSeo}
	<Seo
		title={`${item?.title ?? humanise(slug)} — Samuel Martin Frias`}
		description={item?.description}
		image={item?.image || undefined}
		imageAlt={item?.title ?? humanise(slug)}
		type="article"
	/>
	<main class="min-h-screen pt-24 pb-20">
		<div class="max-w-4xl mx-auto px-4">
			{@render body()}
		</div>
	</main>
{:else}
	<main class="min-h-screen pt-24 pb-20">
		<div class="max-w-4xl mx-auto px-4">
			{@render body()}
		</div>
	</main>
{/if}

<style>
	:global(.prose) {
		overflow-wrap: anywhere;
		min-width: 0;
	}

	@media (max-width: 768px) {
		:global(.prose table) {
			display: block;
			max-width: 100%;
			overflow-x: auto;
		}
	}

	:global(.prose h1) {
		font-size: 2.25rem;
		font-weight: 700;
		margin-bottom: 1.5rem;
		background: linear-gradient(to right, var(--color-primary), var(--color-accent));
		background-clip: text;
		-webkit-background-clip: text;
		color: transparent;
		-webkit-text-fill-color: transparent;
	}

	:global(.prose h2) {
		font-size: 1.875rem;
		font-weight: 700;
		margin-top: 3rem;
		margin-bottom: 1.5rem;
		color: var(--color-foreground);
	}

	:global(.prose h3) {
		font-size: 1.5rem;
		font-weight: 700;
		margin-top: 2rem;
		margin-bottom: 1rem;
		color: var(--color-foreground);
	}

	:global(.prose p) {
		color: var(--color-muted-foreground);
		line-height: 1.625;
		margin-bottom: 1.5rem;
	}

	:global(.prose code) {
		background-color: var(--color-muted);
		padding: 0.25rem 0.5rem;
		border-radius: 0.25rem;
		font-size: 0.875rem;
	}

	:global(.prose pre) {
		background-color: var(--color-muted);
		border: 1px solid var(--color-border);
		border-radius: 0.5rem;
		padding: 1rem;
		overflow-x: auto;
		margin: 1.5rem 0;
	}

	:global(.prose img) {
		border-radius: 0.5rem;
		box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
		margin: 2rem 0;
		max-width: 100%;
		height: auto;
	}

	:global(.prose a) {
		color: var(--color-primary);
		text-decoration: underline;
		transition: color 0.2s;
	}

	:global(.prose a:hover) {
		color: var(--color-accent);
	}

	:global(.prose ul, .prose ol) {
		color: var(--color-muted-foreground);
		margin: 1rem 0;
		padding-left: 1.5rem;
	}

	:global(.prose li) {
		margin: 0.5rem 0;
	}

	:global(.prose blockquote) {
		border-left: 4px solid var(--color-primary);
		background-color: color-mix(in srgb, var(--color-muted) 50%, transparent);
		padding: 0.5rem 0;
		padding-left: 1.5rem;
		margin: 1.5rem 0;
		font-style: italic;
	}

	:global(.prose iframe) {
		width: 100%;
		height: 400px;
		border-radius: 0.5rem;
		margin: 2rem 0;
		border: none;
	}

	/* No typography plugin on this site — tables need their own rules */
	:global(.prose table) {
		width: 100%;
		border-collapse: collapse;
		margin: 1.5rem 0;
		font-size: 0.95rem;
		line-height: 1.5;
	}

	:global(.prose thead) {
		border-bottom: 2px solid var(--color-border);
	}

	:global(.prose th) {
		text-align: left;
		font-weight: 600;
		color: var(--color-foreground);
		padding: 0.5rem 0.75rem 0.5rem 0;
		vertical-align: bottom;
	}

	:global(.prose td) {
		color: var(--color-muted-foreground);
		padding: 0.5rem 0.75rem 0.5rem 0;
		border-bottom: 1px solid var(--color-border);
		vertical-align: top;
	}

	:global(.prose tbody tr:last-child td) {
		border-bottom: none;
	}

	:global(.prose td:first-child) {
		color: var(--color-foreground);
		font-weight: 500;
		white-space: nowrap;
	}

	:global(.store-buttons) {
		display: flex;
		align-items: center;
		gap: 1rem;
		flex-wrap: wrap;
		margin-bottom: 2rem;
		padding: 1.5rem;
		background: var(--color-muted);
		border-radius: 0.75rem;
		border: 1px solid var(--color-border);
	}

	:global(.store-buttons a) {
		text-decoration: none !important;
		transition: opacity 0.2s;
	}

	:global(.store-buttons a:hover) {
		opacity: 0.8;
	}

	:global(.store-buttons img) {
		margin: 0 !important;
		box-shadow: none !important;
		border-radius: 0 !important;
		height: 2.5rem;
		width: auto;
	}

	:global(.desktop-download) {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem 1rem;
		background: var(--color-primary);
		color: white !important;
		border-radius: 0.5rem;
		font-size: 0.875rem;
		font-weight: 500;
		white-space: nowrap;
	}

	:global(.desktop-download:hover) {
		background: var(--color-accent);
		opacity: 1 !important;
	}
</style>
