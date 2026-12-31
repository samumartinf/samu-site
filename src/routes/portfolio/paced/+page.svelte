<script lang="ts">
	import Content from './content.md';
	import DeviceShowcasePaced from '$lib/components/DeviceShowcasePaced.svelte';
	import Seo from '$lib/components/Seo.svelte';

	const metadata = {
		title: "Paced: One Codebase, Every Platform",
		description: "Habits, tasks and projects in one app for iOS, Android, macOS, Windows, Linux and the web. Offline-first, self-hostable, AGPL-3.0, with an MCP server for AI assistants.",
		image: "/images/paced/paced-hero.png",
		tags: ["Svelte 5", "Tauri v2", "PocketBase", "MCP", "Offline-first", "Open Source"]
	};
</script>

<Seo
	title={`${metadata.title} — Samuel Martin Frias`}
	description={metadata.description}
	image={metadata.image}
	imageAlt={metadata.title}
	type="article"
	tags={metadata.tags}
/>

<DeviceShowcasePaced />
<Content />