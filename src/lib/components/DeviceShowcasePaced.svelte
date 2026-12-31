<script lang="ts">
	import { mode } from 'mode-watcher';

	import Kanban from '$lib/assets/screenshots/new/kanban.png';
	import HomeLight from '$lib/assets/screenshots/new/home.png';
	import HomeDark from '$lib/assets/screenshots/new/home-dark.png';
	import Habits from '$lib/assets/screenshots/new/habits.png';
	import Project from '$lib/assets/screenshots/new/project.png';

	const isDark = $derived(mode.current === 'dark');
</script>

<section class="section" aria-label="Paced screenshots">
	<div class="shell">
		<p class="eyebrow">Paced · current screenshots</p>
		<div class="mt-8 grid gap-5 lg:grid-cols-12 lg:items-start">
			<figure class="lg:col-span-8">
				<div class="frame aspect-[16/10]">
					<img src={Kanban} alt="Paced Kanban board on desktop" loading="lazy" decoding="async" />
				</div>
				<figcaption class="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Kanban on desktop
				</figcaption>
			</figure>
			<figure class="lg:col-span-4">
				<div class="frame mx-auto aspect-[780/1688] w-full max-w-[260px]">
					<img
						src={isDark ? HomeDark : HomeLight}
						alt="Paced home screen on iPhone"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption class="mt-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Home on iPhone
				</figcaption>
			</figure>
		</div>

		<div class="mt-8 flex flex-wrap justify-center gap-4">
			<figure>
				<div class="frame aspect-[780/1688] w-[170px]">
					<img src={Habits} alt="Paced habits on iPhone" loading="lazy" decoding="async" />
				</div>
				<figcaption class="mt-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Habits
				</figcaption>
			</figure>
			<figure>
				<div class="frame aspect-[780/1688] w-[170px]">
					<img src={Project} alt="Paced project progress on iPhone" loading="lazy" decoding="async" />
				</div>
				<figcaption class="mt-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Project progress
				</figcaption>
			</figure>
		</div>
	</div>
</section>
