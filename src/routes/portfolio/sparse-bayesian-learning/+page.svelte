<script lang="ts">
	import Content from './content.md';
	import Seo from '$lib/components/Seo.svelte';

	const metadata = {
		title: "ODE Composer: estimating ODE systems from data",
		description: "Estimating systems of ordinary differential equations from noisy data with Gaussian Process derivative estimation and Sparse Bayesian Learning, from my M.Eng. thesis.",
		image: "/images/sbl/WideScreen_GP.jpg",
		tags: ["Python", "Bayesian Learning", "Research"]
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

<Content />