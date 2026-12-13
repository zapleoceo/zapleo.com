import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { PRIVACY_COPY } from "@/content/privacy";
import type { Locale } from "@/i18n/config";

export function PrivacyPage({ locale }: { locale: Locale }) {
	const c = PRIVACY_COPY[locale];
	return (
		<>
			<SiteHeader locale={locale} path="privacy" />
			<main>
				<section className="hero legal">
					<div className="wrap narrow">
						<h1>{c.title}</h1>
						<p>{c.updated}</p>
					</div>
				</section>
				{c.sections.map((section) => (
					<section className="section" key={section.title}>
						<div className="wrap narrow">
							<h3>{section.title}</h3>
							{section.body.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</section>
				))}
			</main>
			<SiteFooter locale={locale} />
		</>
	);
}
