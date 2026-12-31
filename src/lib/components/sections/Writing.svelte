<script lang="ts">
	import { writingPosts } from '$lib/content';

	function formatDate(dateString: string): string {
		return new Date(dateString).toLocaleDateString('en-GB', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			timeZone: 'UTC'
		});
	}
</script>

<section id="writing" class="section" aria-labelledby="writing-title">
	<div class="shell">
		<div class="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
			<div>
				<p class="eyebrow">05 — Writing</p>
				<h2 id="writing-title" class="display display-lg mt-5">Writing</h2>
			</div>
			<a class="text-link text-sm" href="/writing">All writing <span aria-hidden="true">→</span></a>
		</div>

		<p class="mt-6 max-w-2xl text-muted-foreground">
			Occasional notes on things I had to work out the hard way. I write when there is something
			worth writing down.
		</p>

		<div class="mt-10">
			{#each writingPosts as post}
				<article class="border-t border-border py-8 first:border-t-0 first:pt-0">
					<time
						class="font-mono text-[0.7rem] uppercase tracking-[0.1em] text-muted-foreground"
						datetime={post.date}>{formatDate(post.date)}</time
					>
					<h3 class="display display-md mt-3">
						<a class="title-link" href={post.href}>{post.title}</a>
					</h3>
					<p class="mt-3 max-w-2xl text-muted-foreground">{post.description}</p>
					<ul class="mt-4 flex flex-wrap gap-x-3 gap-y-1">
						{#each post.tags as tag}
							<li class="tag">{tag}</li>
						{/each}
					</ul>
				</article>
			{/each}
		</div>
	</div>
</section>
