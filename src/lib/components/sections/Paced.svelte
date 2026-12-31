<script lang="ts">
	import { mode } from 'mode-watcher';

	import MacTaskKanbanLight from '$lib/assets/screenshots/mac-task-kanban-light.png';
	import MacTaskKanbanDark from '$lib/assets/screenshots/mac-task-kanban-dark.png';
	import IphoneHabitLight from '$lib/assets/screenshots/iphone-habit-light.png';
	import IphoneHabitDark from '$lib/assets/screenshots/iphone-habit-dark.png';
	import IpadHabitLight from '$lib/assets/screenshots/ipad-habit-light.png';
	import IpadHabitDark from '$lib/assets/screenshots/ipad-habit-dark.png';

	const appUrl = 'https://paced.app';
	const sourceUrl = 'https://github.com/samumartinf/paced';
	const caseUrl = '/portfolio/paced';
	const appStoreUrl = 'https://apps.apple.com/gb/app/paced/id6751472381';
	const playUrl = 'https://play.google.com/store/apps/details?id=app.paced.samuelmf&hl=en_GB';
	const releasesUrl = 'https://github.com/samumartinf/paced/releases/latest';

	// mode.current is undefined during prerender, so the light screenshots are in the static HTML
	// and dark ones swap in after hydration when the visitor's mode is dark.
	const isDark = $derived(mode.current === 'dark');

	const details = [
		{
			term: 'Six targets, one codebase',
			description:
				'iOS and Android through Tauri v2, macOS, Windows, Linux, and a PWA — the same SvelteKit app and Rust shell, built together.'
		},
		{
			term: 'Offline first',
			description:
				'Every write lands in a local queue. Edits made offline on two devices merge field by field, and deletes reach the people you shared with and nobody else.'
		},
		{
			term: 'Your own server, if you want one',
			description:
				'PocketBase schema, rules and hooks ship as migrations. One compose command starts a backend, and the app can point at yours at runtime without a rebuild.'
		},
		{
			term: 'AI access over MCP',
			description:
				'A Cloudflare Worker exposes thirteen tools, so an MCP client can read habits and tasks, tick one, or create a project. A read-only token never registers the write tools.'
		}
	];
</script>

<section id="paced" class="section" aria-labelledby="paced-title">
	<div class="shell">
		<div class="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
			<div class="lg:col-span-8">
				<p class="eyebrow">01 — Paced</p>
				<h2 id="paced-title" class="display display-lg mt-5">Paced: one codebase, every platform.</h2>
			</div>
			<p
				class="font-mono text-[0.72rem] uppercase leading-relaxed tracking-[0.1em] text-muted-foreground lg:col-span-4 lg:text-right"
			>
				Open source · AGPL-3.0<br />App Store · Google Play · Web · Desktop
			</p>
		</div>

		<p class="lede mt-8 max-w-3xl">
			I did not like any task manager on the App Store. Habits felt like tasks with a different
			cadence. And no task app I had used synced reliably between my phone, laptop and iPad. So I
			built my own, and it has grown into a small platform.
		</p>

		<div class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
			<a class="btn btn-solid" href={appUrl} target="_blank" rel="noopener noreferrer"
				>Try it at paced.app <span aria-hidden="true">↗</span></a
			>
			<a class="btn btn-quiet" href={sourceUrl} target="_blank" rel="noopener noreferrer"
				>Source on GitHub <span aria-hidden="true">↗</span></a
			>
			<a class="text-link" href={caseUrl}>Read the case study <span aria-hidden="true">→</span></a>
		</div>

		<div class="mt-12 grid gap-5 lg:grid-cols-12 lg:items-start lg:gap-8">
			<figure class="lg:col-span-8">
				<div class="frame aspect-[16/10]">
					<img
						src={isDark ? MacTaskKanbanDark : MacTaskKanbanLight}
						alt="Paced Kanban board on macOS"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption class="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Kanban on macOS
				</figcaption>
			</figure>
			<figure class="lg:col-span-4">
				<div class="frame aspect-[3/4]">
					<img
						src={isDark ? IphoneHabitDark : IphoneHabitLight}
						alt="Paced habit tracking on iPhone"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption class="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Habits on iPhone
				</figcaption>
			</figure>
		</div>

		<div class="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
			<figure class="lg:col-span-5">
				<div class="frame aspect-[3/4]">
					<img
						src={isDark ? IpadHabitDark : IpadHabitLight}
						alt="Paced habit tracking on iPad"
						loading="lazy"
						decoding="async"
					/>
				</div>
				<figcaption class="mt-2 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground">
					Habits on iPad
				</figcaption>
			</figure>

			<div class="space-y-4 text-muted-foreground lg:col-span-7">
				<p>
					Paced began as an app I wanted for myself. It has been on the App Store since November 2025,
					it is on Google Play, and I use it every day. Habits and tasks live in one place: streaks
					and weekly goals, Kanban projects with due dates and reminders, and a home screen that
					ranks what is overdue, due today and coming up next.
				</p>
				<p>
					Underneath, it is more platform than app. One SvelteKit codebase compiles for six targets,
					with a PocketBase backend you can host yourself, a sync engine that keeps working offline,
					a Swift widget for the iOS home screen, and an MCP server for AI assistants. It speaks
					English and Spanish, in dark and light.
				</p>
				<p>
					The sync engine has been rewritten once. The first version worked until sharing, offline
					edits and deletes arrived; the second keeps a local write queue, merges conflicting edits
					field by field, and leaves tombstones for deletes so they propagate to the people you
					shared with. That was more work to build, and it loses less of your data.
				</p>
				<p>
					It is still deliberately small in scope. There are no roles, no SSO and no company
					administration: it is built for a couple or a family, not an organisation. Every feature is
					free; support is optional.
				</p>
			</div>
		</div>

		<dl class="mt-12 grid gap-x-10 gap-y-7 border-t border-border pt-8 sm:grid-cols-2">
			{#each details as detail}
				<div>
					<dt class="font-serif text-lg leading-snug text-foreground">{detail.term}</dt>
					<dd class="mt-2 text-sm leading-relaxed text-muted-foreground">{detail.description}</dd>
				</div>
			{/each}
		</dl>

		<div class="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm">
			<a class="text-link" href={appStoreUrl} target="_blank" rel="noopener noreferrer"
				>App Store <span aria-hidden="true">↗</span></a
			>
			<a class="text-link" href={playUrl} target="_blank" rel="noopener noreferrer"
				>Google Play <span aria-hidden="true">↗</span></a
			>
			<a class="text-link" href={releasesUrl} target="_blank" rel="noopener noreferrer"
				>Desktop downloads <span aria-hidden="true">↗</span></a
			>
			<span class="font-mono text-[0.68rem] uppercase tracking-[0.1em] text-muted-foreground"
				>Self-host: <code class="normal-case tracking-normal">docker compose up -d</code></span
			>
		</div>
	</div>
</section>
