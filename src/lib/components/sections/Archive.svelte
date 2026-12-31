<script lang="ts">
	import { getAllPortfolioItems, type PortfolioItem } from '$lib/content';

	// Featured on the homepage in their own sections; CataBox included so it stays out of the
	// archive once it is added to portfolioItems.
	const featured = ['paced', 'losingalpha', 'taures-chess', 'catabox'];

	const items: PortfolioItem[] = getAllPortfolioItems().filter(
		(item) => !featured.includes(item.slug)
	);
</script>

<section id="archive" class="section" aria-labelledby="archive-title">
	<div class="shell">
		<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
			<div>
				<p class="eyebrow">06 — Archive</p>
				<h2 id="archive-title" class="display display-lg mt-5">Archive</h2>
			</div>
			<a class="text-link text-sm" href="/portfolio">All projects <span aria-hidden="true">→</span></a>
		</div>

		<p class="mt-6 max-w-2xl text-muted-foreground">
			Earlier work: research, robotics, and a few things built for modules and for fun. Kept here
			because the details are worth remembering.
		</p>

		<div class="mt-10 border-t border-border">
			{#each items as item}
				<article class="grid gap-4 border-b border-border py-8 md:grid-cols-12 md:gap-8">
					<div class="md:col-span-4">
						<h3 class="display display-md">
							<a class="title-link" href={item.href}>{item.title}</a>
						</h3>
						<ul class="mt-3 flex flex-wrap gap-x-3 gap-y-1">
							{#each item.tags as tag}
								<li class="tag">{tag}</li>
							{/each}
						</ul>
					</div>
					<div class="md:col-span-8">
						<p class="text-muted-foreground">{item.description}</p>
						<div class="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
							{#if item.externalUrl}
								<a
									class="text-link"
									href={item.externalUrl}
									target="_blank"
									rel="noopener noreferrer">Open demo <span aria-hidden="true">↗</span></a
								>
							{/if}
							<a class="text-link" href={item.href}
								>Case study <span aria-hidden="true">→</span></a
							>
						</div>
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
