<script lang="ts">
	import { absoluteUrl, DEFAULT_OG_IMAGE, DEFAULT_OG_IMAGE_ALT } from '$lib/seo';

	interface Props {
		/** Full document title. Omit when the page already renders its own <title>. */
		title?: string;
		/** Open Graph / Twitter title when it should differ from the document title. */
		ogTitle?: string;
		description?: string;
		image?: string;
		imageAlt?: string;
		/** Only used for article metadata; og:type is set once in the root layout. */
		type?: 'website' | 'article';
		publishedTime?: string;
		tags?: string[];
	}

	let {
		title,
		ogTitle,
		description,
		image = DEFAULT_OG_IMAGE,
		imageAlt = DEFAULT_OG_IMAGE_ALT,
		type = 'website',
		publishedTime,
		tags = []
	}: Props = $props();

	let imageUrl = $derived(absoluteUrl(image || DEFAULT_OG_IMAGE));
	let resolvedOgTitle = $derived(ogTitle ?? title);
</script>

<svelte:head>
	{#if title}
		<title>{title}</title>
	{/if}
	{#if description}
		<meta name="description" content={description} />
	{/if}
	{#if resolvedOgTitle}
		<meta property="og:title" content={resolvedOgTitle} />
		<meta name="twitter:title" content={resolvedOgTitle} />
	{/if}
	{#if description}
		<meta property="og:description" content={description} />
		<meta name="twitter:description" content={description} />
	{/if}
	<meta property="og:image" content={imageUrl} />
	<meta name="twitter:image" content={imageUrl} />
	{#if imageAlt}
		<meta property="og:image:alt" content={imageAlt} />
		<meta name="twitter:image:alt" content={imageAlt} />
	{/if}
	{#if type === 'article' && publishedTime}
		<meta property="article:published_time" content={publishedTime} />
	{/if}
	{#if type === 'article'}
		{#each tags as tag}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}
</svelte:head>
