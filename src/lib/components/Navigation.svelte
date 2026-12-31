<script lang="ts">
	import DarkModeSelector from '$lib/components/ui/DarkModeSelector.svelte';
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import { page } from '$app/stores';

	let mobileMenuOpen = $state(false);

	const navItems = [
		{ label: 'About', href: '/#about' },
		{ label: 'Portfolio', href: '/#portfolio' },
		{ label: 'Writing', href: '/writing' },
		{ label: 'Food', href: '/food' },
		{ label: 'Contact', href: '/#contact' }
	];

	const cvHref = '/assets/Samuel-Martin-CV.pdf';

	function isCurrent(href: string, pathname: string): boolean {
		if (href.includes('#')) return false;
		return pathname === href || pathname.startsWith(`${href}/`);
	}

	function closeMobileMenu() {
		mobileMenuOpen = false;
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') mobileMenuOpen = false;
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<header class="site-header">
	<nav class="shell flex h-16 items-center justify-between gap-6" aria-label="Primary">
		<a href="/" class="site-mark" aria-label="Samuel Martin Frias, home">Samuel Martin Frias</a>

		<div class="hidden items-center gap-7 md:flex">
			<ul class="flex items-center gap-7">
				{#each navItems as item}
					<li>
						<a
							href={item.href}
							class="nav-link"
							aria-current={isCurrent(item.href, $page.url.pathname) ? 'page' : undefined}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
			<a
				href={cvHref}
				class="nav-link nav-cv"
				target="_blank"
				rel="noopener"
				aria-label="CV, PDF, opens in a new tab">CV</a
			>
			<DarkModeSelector />
		</div>

		<div class="flex items-center gap-2 md:hidden">
			<DarkModeSelector />
			<button
				type="button"
				class="nav-toggle"
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-navigation"
				aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				{#if mobileMenuOpen}
					<X class="h-5 w-5" aria-hidden="true" />
				{:else}
					<Menu class="h-5 w-5" aria-hidden="true" />
				{/if}
			</button>
		</div>
	</nav>

	{#if mobileMenuOpen}
		<div id="mobile-navigation" class="border-t border-border md:hidden">
			<ul class="shell flex flex-col py-2">
				{#each navItems as item}
					<li>
						<a
							href={item.href}
							class="mobile-link"
							aria-current={isCurrent(item.href, $page.url.pathname) ? 'page' : undefined}
							onclick={closeMobileMenu}
						>
							{item.label}
						</a>
					</li>
				{/each}
				<li class="mt-1 border-t border-border pt-1">
					<a
						href={cvHref}
						class="mobile-link nav-cv"
						target="_blank"
						rel="noopener"
						onclick={closeMobileMenu}>CV (PDF) <span aria-hidden="true">↗</span></a
					>
				</li>
			</ul>
		</div>
	{/if}
</header>
