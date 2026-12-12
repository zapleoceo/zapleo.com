import { LOCALES, type Locale, localePath } from "./config";

export const SITE = "https://zapleo.com";

/** All hreflang alternates for a route (no leading slash). */
export function hreflang(path: string): Record<string, string> {
	const entries = LOCALES.map((l) => [l, SITE + localePath(l, path)] as const);
	return {
		...Object.fromEntries(entries),
		"x-default": SITE + localePath("en", path),
	};
}

export function alternates(locale: Locale, path: string) {
	return {
		canonical: SITE + localePath(locale, path),
		languages: hreflang(path),
	};
}
