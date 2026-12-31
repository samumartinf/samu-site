/**
 * Site-wide SEO constants and URL helpers.
 *
 * The canonical origin defaults to https://samuelmf.com and can be overridden
 * at build time with VITE_SITE_URL (for example in the Docker build or a
 * preview deployment). Every generated URL must come from here so sitemap,
 * RSS, canonical tags and Open Graph tags stay in agreement.
 */

const configuredOrigin = import.meta.env.VITE_SITE_URL as string | undefined;
const trimmedOrigin = typeof configuredOrigin === 'string' ? configuredOrigin.trim() : '';
const rawOrigin = trimmedOrigin || 'https://samuelmf.com';

export const SITE_URL = rawOrigin.replace(/\/+$/, '');
export const SITE_NAME = 'Samuel Martin Frias';
export const SITE_DESCRIPTION =
	'Samuel Martin Frias is a London engineer building trading systems, with a background in biomedical engineering from Imperial and earlier work on Orchestrade.';

export const RSS_PATH = '/rss.xml';
export const SITEMAP_PATH = '/sitemap.xml';

export const DEFAULT_OG_IMAGE = '/images/paced/paced-hero.png';
export const DEFAULT_OG_IMAGE_ALT =
	'Paced, a habit tracking and task management app built by Samuel Martin Frias';

/** Public social profiles that already appear on the homepage. */
export const GITHUB_URL = 'https://github.com/samumartinf';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/samuelmartinfrias/';

/**
 * Personal or family routes. They stay prerendered but are marked noindex and
 * are kept out of the sitemap and RSS feed. Do not list these in a public
 * robots.txt: that would disclose the paths.
 */
export const PRIVATE_ROUTE_PREFIXES = ['/reyes-ale', '/cumple-mama', '/food'];

export function normalizePath(pathname: string): string {
	let path = (pathname || '/').split(/[?#]/)[0];
	if (!path.startsWith('/')) path = `/${path}`;
	if (path.length > 1) path = path.replace(/\/+$/, '');
	return path || '/';
}

export function absoluteUrl(pathOrUrl: string): string {
	if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
	const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
	return `${SITE_URL}${path}`;
}

export function canonicalUrl(pathname: string): string {
	const path = normalizePath(pathname);
	return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function isPrivatePath(pathname: string): boolean {
	const path = normalizePath(pathname);
	return PRIVATE_ROUTE_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}

export function formatReadableDate(date: string): string {
	const parsed = new Date(`${date}T00:00:00Z`);
	if (Number.isNaN(parsed.getTime())) return date;
	return parsed.toLocaleDateString('en-GB', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		timeZone: 'UTC'
	});
}
