import { TELEGRAM_URL } from "@/content/contacts";
import { HOME_COPY } from "@/content/home";
import { type Locale, localePath } from "@/i18n/config";
import { LangSwitcher } from "./lang-switcher";

export function SiteHeader({
	locale,
	path = "",
}: {
	locale: Locale;
	path?: string;
}) {
	const { nav } = HOME_COPY[locale];
	const home = localePath(locale);
	return (
		<header className="header">
			<div className="wrap header-row">
				<a className="brand" href={home}>
					zapleo<span aria-hidden="true">.</span>
				</a>
				<nav className="header-nav" aria-label="Main">
					<a href={`${home}#cases`}>{nav.cases}</a>
					<a href={`${home}#process`}>{nav.process}</a>
					<a href={`${home}#formats`}>{nav.formats}</a>
					<a href={`${home}#contact`}>{nav.contact}</a>
				</nav>
				<LangSwitcher current={locale} path={path} label={nav.language} />
				<a
					className="button button-small"
					href={TELEGRAM_URL}
					target="_blank"
					rel="noopener noreferrer"
				>
					{nav.telegram}
				</a>
			</div>
		</header>
	);
}
