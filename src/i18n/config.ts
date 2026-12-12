export const LOCALES = ["en", "ru", "uk"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE = "en" satisfies Locale;
/** Locales served under a `/<locale>/` prefix; the default locale lives at the root. */
export const PREFIXED_LOCALES = [
	"ru",
	"uk",
] as const satisfies readonly Locale[];

export function isLocale(s: string): s is Locale {
	return (LOCALES as readonly string[]).includes(s);
}

export const LOCALE_LABEL: Record<Locale, { label: string; native: string }> = {
	en: { label: "EN", native: "English" },
	ru: { label: "RU", native: "Русский" },
	uk: { label: "UA", native: "Українська" },
};

/** `/`, `/ru/`, `/uk/revenue-recovery/` … */
export function localePath(locale: Locale, path = ""): string {
	const prefix = locale === DEFAULT_LOCALE ? "" : `/${locale}`;
	return path ? `${prefix}/${path}/` : `${prefix}/`;
}
