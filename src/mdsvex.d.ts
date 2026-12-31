declare module '*.md' {
	import type { Component as SvelteComponent } from 'svelte';

	const ContentComponent: SvelteComponent<Record<string, never>>;
	export default ContentComponent;
	export const metadata: Record<string, unknown>;
}

declare module '*.svx' {
	import type { Component as SvelteComponent } from 'svelte';

	const ContentComponent: SvelteComponent<Record<string, never>>;
	export default ContentComponent;
	export const metadata: Record<string, unknown>;
}
