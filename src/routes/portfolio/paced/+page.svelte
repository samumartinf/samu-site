<script lang="ts">
	import Content from './content.md';
	import DeviceShowcasePaced from '$lib/components/DeviceShowcasePaced.svelte';
	import { page } from '$app/stores';

	const metadata = {
		title: "Paced: One Codebase, Every Platform",
		description: "Habits, tasks and projects in one app that runs natively on iOS, Android, macOS, Windows, Linux and the web — offline-first, self-hostable, open source, and usable by AI agents over MCP.",
		image: "/images/paced/paced-hero.png",
		tags: ["Svelte 5", "Tauri v2", "PocketBase", "MCP", "Offline-first", "Open Source"]
	};
</script>

<svelte:head>
	<title>{metadata.title}</title>
	<meta name="description" content={metadata.description} />
	<meta property="og:title" content={metadata.title} />
	<meta property="og:description" content={metadata.description} />
	<meta property="og:image" content={metadata.image} />
</svelte:head>

<DeviceShowcasePaced />
<Content  />