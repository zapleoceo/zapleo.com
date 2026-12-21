import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { HOME_COPY } from "@/content/home";
import type { Locale } from "@/i18n/config";
import { Cases } from "./cases";
import { About, Contact } from "./closing";
import { Hero } from "./hero";
import { Formats, Problems, Process } from "./offer";

export function HomePage({ locale }: { locale: Locale }) {
	const copy = HOME_COPY[locale];
	return (
		<>
			<SiteHeader locale={locale} />
			<main>
				<Hero copy={copy} locale={locale} />
				<Cases copy={copy} />
				<Problems copy={copy} />
				<Process copy={copy} />
				<Formats copy={copy} locale={locale} />
				<About copy={copy} />
				<Contact copy={copy} />
			</main>
			<SiteFooter locale={locale} />
		</>
	);
}
