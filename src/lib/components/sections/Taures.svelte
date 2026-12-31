<script lang="ts">
	const sourceUrl = 'https://github.com/samumartinf/taures';
	const caseUrl = '/portfolio/taures-chess';

	const tags = ['Rust', 'Chess engine', 'Bitboards', 'Tauri'];
</script>

<section id="taures" class="section" aria-labelledby="taures-title">
	<div class="shell">
		<div class="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
			<div class="lg:order-2 lg:col-span-6">
				<p class="eyebrow">03 — Taures</p>
				<h2 id="taures-title" class="display display-lg mt-5">A chess engine I wrote to learn Rust.</h2>
				<p class="mt-6 text-muted-foreground">
					Taures is a chess engine and desktop app: board representation, legal move generation, and
					a search built on alpha-beta pruning. The first version used plain arrays; moving to
					bitboards, with magic tables for sliding pieces, is what made the search quick enough to
					play properly.
				</p>
				<p class="mt-4 text-muted-foreground">
					The interface is Svelte inside a Tauri shell, so it runs on macOS, Windows and Linux. It
					started as a learning project and still reads like one in places, but it plays a decent
					game.
				</p>
				<ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1">
					{#each tags as tag}
						<li class="tag">{tag}</li>
					{/each}
				</ul>
				<div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
					<a class="text-link text-sm" href={sourceUrl} target="_blank" rel="noopener noreferrer"
						>Source <span aria-hidden="true">↗</span></a
					>
					<a class="text-link text-sm" href={caseUrl}>Case study <span aria-hidden="true">→</span></a
					>
				</div>
			</div>

			<figure class="lg:order-1 lg:col-span-6">
				<div class="frame aspect-[4/3]">
					<img
						src="/images/Taures/chessBanner.jpeg"
						alt="The Taures chess application: board, engine and controls"
						loading="lazy"
						decoding="async"
					/>
				</div>
			</figure>
		</div>
	</div>
</section>
