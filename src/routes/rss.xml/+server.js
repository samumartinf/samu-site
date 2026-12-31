import { writingPosts } from '$lib/content';
import { absoluteUrl, canonicalUrl, RSS_PATH, SITE_NAME } from '$lib/seo';

export const prerender = true;

const FEED_DESCRIPTION = 'Technical notes by Samuel Martin Frias on building software.';

/** @param {unknown} value */
function escapeXml(value) {
	return String(value)
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');
}

/** @param {string} date */
function rfc822(date) {
	const parsed = new Date(`${date}T00:00:00Z`);
	return Number.isNaN(parsed.getTime()) ? new Date(0).toUTCString() : parsed.toUTCString();
}

export function GET() {
	// Only public writing articles belong in the feed. External links and
	// personal routes are excluded.
	const posts = writingPosts
		.filter((post) => post.href.startsWith('/writing/'))
		.sort(
			(a, b) =>
				new Date(`${b.date}T00:00:00Z`).getTime() - new Date(`${a.date}T00:00:00Z`).getTime()
		);

	const items = posts
		.map((post) => {
			const link = canonicalUrl(post.href);
			const categories = post.tags
				.map((tag) => `      <category>${escapeXml(tag)}</category>`)
				.join('\n');

			return [
				'    <item>',
				`      <title>${escapeXml(post.title)}</title>`,
				`      <link>${escapeXml(link)}</link>`,
				`      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
				`      <pubDate>${rfc822(post.date)}</pubDate>`,
				`      <description>${escapeXml(post.description)}</description>`,
				...(categories ? [categories] : []),
				'    </item>'
			].join('\n');
		})
		.join('\n');

	const lastBuildDate = posts.length ? `\n    <lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>` : '';

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)} — Writing</title>
    <link>${escapeXml(canonicalUrl('/writing'))}</link>
    <atom:link href="${escapeXml(absoluteUrl(RSS_PATH))}" rel="self" type="application/rss+xml" />
    <description>${escapeXml(FEED_DESCRIPTION)}</description>
    <language>en-gb</language>${lastBuildDate}
${items}
  </channel>
</rss>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/rss+xml; charset=utf-8',
			'Cache-Control': 'public, max-age=0, must-revalidate'
		}
	});
}
