import { LOCALE_LABEL, LOCALES, type Locale, localePath } from "@/i18n/config";

/** Links to the same route in every language. `path` has no leading slash. */
export function LangSwitcher({
	current,
	path,
	label,
}: {
	current: Locale;
	path: string;
	label: string;
}) {
	return (
		<nav aria-label={label} className="langs">
			{LOCALES.map((l) => (
				<a
					key={l}
					href={localePath(l, path)}
					hrefLang={l}
					lang={l}
					title={LOCALE_LABEL[l].native}
					aria-current={l === current ? "page" : undefined}
				>
					{LOCALE_LABEL[l].label}
				</a>
			))}
		</nav>
	);
}
