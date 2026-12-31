<script lang="ts">
	import { getAllPortfolioItems, type PortfolioItem } from '$lib/content.js';

	interface Props {
		showTitle?: boolean;
		maxItems?: number;
		backgroundClass?: string;
	}

	let { showTitle = true, maxItems = 10, backgroundClass = '' }: Props = $props();

	const portfolioItems: PortfolioItem[] = getAllPortfolioItems();
	const displayItems = $derived(portfolioItems.slice(0, maxItems));
</script>

<section id="portfolio" class={backgroundClass}>
	{#if showTitle}
		<h2 class="display display-lg mb-10">Portfolio</h2>
	{/if}

	<div class="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
		{#each displayItems as item}
			<article class="flex h-full flex-col border-t border-border pt-5">
				{#if item.image}
					<div class="frame mb-5 aspect-[16/10]">
						<img src={item.image} alt="" loading="lazy" decoding="async" />
					</div>
				{/if}
				<h3 class="display text-[1.35rem] leading-tight">
					<a class="title-link" href={item.href}>{item.title}</a>
				</h3>
				<p class="mt-3 text-sm text-muted-foreground">{item.description}</p>
				<ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1">
					{#each item.tags as tag}
						<li class="tag">{tag}</li>
					{/each}
				</ul>
				<div class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
					<a class="text-link" href={item.href}>Case study <span aria-hidden="true">→</span></a>
					{#if item.externalUrl}
						<a class="text-link" href={item.externalUrl} target="_blank" rel="noopener noreferrer"
							>Open demo <span aria-hidden="true">↗</span></a
						>
					{/if}
				</div>
			</article>
		{/each}
	</div>
</section>
