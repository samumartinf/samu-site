<script lang="ts">
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { ModeWatcher } from 'mode-watcher';
	import Navigation from '$lib/components/Navigation.svelte';
	import { page } from '$app/stores';
	import {
		canonicalUrl,
		isPrivatePath,
		RSS_PATH,
		SITE_NAME,
		SITE_URL
	} from '$lib/seo';

	let { children } = $props();

	let pathname = $derived($page.url.pathname);
	let canonical = $derived(canonicalUrl(pathname));
	let isPrivate = $derived(isPrivatePath(pathname));
	let isArticle = $derived(pathname.startsWith('/writing/'));
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<link rel="canonical" href={canonical} />
	<link
		rel="alternate"
		type="application/rss+xml"
		title="Samuel Martin Frias — Writing"
		href={`${SITE_URL}${RSS_PATH}`}
	/>

	{#if isPrivate}
		<meta name="robots" content="noindex, nofollow" />
		<meta name="googlebot" content="noindex, nofollow" />
	{/if}

	<meta name="author" content={SITE_NAME} />
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:locale" content="en_GB" />
	<meta property="og:type" content={isArticle ? 'article' : 'website'} />
	<meta property="og:url" content={canonical} />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<ModeWatcher />
<Navigation />

{@render children?.()}
