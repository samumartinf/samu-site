import { writingPosts } from '$lib/content';
import { canonicalUrl, isPrivatePath } from '$lib/seo';

export const prerender = true;

// Enumerate public detail routes at build time so a new portfolio or writing
// page is discovered even before it is added to a hand-maintained list.
const detailPages = import.meta.glob('/src/routes/{portfolio,writing}/*/+page.{svx,svelte,md}');

/** @param {unknown} value */
function escapeXml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

function publicPaths() {
	const paths = new Set(['/', '/portfolio', '/writing']);

	for (const key of Object.keys(detailPages)) {
		const match = key.match(/^\/src\/routes(\/.+)\/\+page\.(?:svx|svelte|md)$/);
		if (match) paths.add(match[1]);
	}

	return [...paths].filter((path) => !isPrivatePath(path)).sort((a, b) => {
		if (a === '/') return -1;
		if (b === '/') return 1;
		return a.localeCompare(b);
	});
}

export function GET() {
	const dates = new Map(writingPosts.map((post) => [post.href, post.date]));

	const urls = publicPaths()
		.map((path) => {
			const loc = escapeXml(canonicalUrl(path));
			const lastmod = dates.get(path);
			return [
				'  <url>',
				`    <loc>${loc}</loc>`,
				...(lastmod ? [`    <lastmod>${escapeXml(lastmod)}</lastmod>`] : []),
				'  </url>'
			].join('\n');
		})
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=0, must-revalidate'
		}
	});
}
