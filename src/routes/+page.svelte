<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import Trading from '$lib/components/sections/Trading.svelte';
	import Paced from '$lib/components/sections/Paced.svelte';
	import Taures from '$lib/components/sections/Taures.svelte';
	import Catabox from '$lib/components/sections/Catabox.svelte';
	import Writing from '$lib/components/sections/Writing.svelte';
	import Archive from '$lib/components/sections/Archive.svelte';
	import AboutMe from '$lib/components/sections/AboutMe.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import Footer from '$lib/components/sections/Footer.svelte';
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Samuel Martin Frias — Trading systems, software, London"
	description="Samuel Martin Frias is a London engineer building trading systems. He previously helped build Orchestrade, studied biomedical engineering at Imperial, and builds Paced, Taures and CataBox."
/>

<main class="pt-16">
	<Hero />

	<div id="portfolio">
		<Paced />
		<Trading />
		<Taures />
		<Catabox />
	</div>

	<Writing />
	<Archive />
	<AboutMe />
	<Contact />
	<Footer />
</main>
