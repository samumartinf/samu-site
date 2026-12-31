<script lang="ts">
	const cvHref = '/assets/Samuel-Martin-CV.pdf';

	const contents = [
		{ n: '01', label: 'Paced', href: '#paced' },
		{ n: '02', label: 'Trading systems', href: '#trading' },
		{ n: '03', label: 'Taures', href: '#taures' },
		{ n: '04', label: 'CataBox', href: '#catabox' },
		{ n: '05', label: 'Writing', href: '#writing' },
		{ n: '06', label: 'Archive', href: '#archive' },
		{ n: '07', label: 'About', href: '#about' }
	];
</script>

<section class="pb-14 pt-12 sm:pb-20 sm:pt-16" aria-labelledby="hero-name">
	<div class="shell">
		<div class="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
			<div class="lg:col-span-8">
				<p class="eyebrow">London · Trading systems · Software</p>
				<h1 id="hero-name" class="display display-xl mt-5">Samuel Martin Frias</h1>
				<p class="lede mt-7 max-w-2xl">
					I build trading systems in London: the portfolio, order and risk software that has to be
					right while the market is open. When a tool I need does not exist, I build that too.
				</p>
				<p class="mt-5 max-w-2xl text-muted-foreground">
					I previously helped build Orchestrade, and before finance I studied biomedical engineering
					at Imperial College London.
				</p>

				<div class="mt-8 flex flex-wrap items-center gap-3">
					<a href="#portfolio" class="btn btn-solid">Selected work <span aria-hidden="true">↓</span></a>
					<a
						href="https://paced.app"
						class="btn btn-quiet"
						target="_blank"
						rel="noopener noreferrer"
						>Paced <span aria-hidden="true">↗</span></a
					>
				</div>

				<p class="mt-6 text-sm text-muted-foreground">
					<a class="text-link" href={cvHref} target="_blank" rel="noopener">CV (PDF)</a>
					<span class="mx-2" aria-hidden="true">·</span>
					<a
						class="text-link"
						href="https://github.com/samumartinf"
						target="_blank"
						rel="noopener noreferrer">GitHub</a
					>
					<span class="mx-2" aria-hidden="true">·</span>
					<a
						class="text-link"
						href="https://www.linkedin.com/in/samuelmartinfrias/"
						target="_blank"
						rel="noopener noreferrer">LinkedIn</a
					>
				</p>
			</div>

			<aside class="lg:col-span-4 lg:pl-10" aria-label="Contents">
				<p class="eyebrow">Contents</p>
				<ol class="mt-4 border-t border-border">
					{#each contents as row}
						<li class="border-b border-border">
							<a href={row.href} class="index-link">
								<span class="font-mono text-[0.7rem] tracking-[0.08em] text-muted-foreground"
									>{row.n}</span
								>
								<span>{row.label}</span>
							</a>
						</li>
					{/each}
				</ol>
			</aside>
		</div>
	</div>
</section>
