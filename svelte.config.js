import { mdsvex } from 'mdsvex';
import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://svelte.dev/docs/kit/integrations
	// for more information about preprocessors
	preprocess: [
		vitePreprocess(),
		mdsvex({
			extensions: ['.svx', '.md'],
			highlight: {
				alias: { rust: 'rust', toml: 'toml', bash: 'bash', js: 'javascript', ts: 'typescript' }
			}
		})
	],
	kit: {
		// Every page is prerendered to static HTML. nginx (see Dockerfile) maps
		// extensionless deep links such as /portfolio/paced to portfolio/paced.html.
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		prerender: {
			// Prerender every page plus the discovery endpoints.
			entries: ['*', '/sitemap.xml', '/rss.xml'],
			crawl: true
		}
	},
	extensions: ['.svelte', '.svx', '.md']
};

export default config;
