import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { mailtoHref } from "@/content/contacts";
import { RECOVERY_COPY } from "@/content/recovery";
import type { Locale } from "@/i18n/config";

type Item = { title: string; body: string };

function CardSection({
	title,
	items,
}: {
	title: string;
	items: readonly Item[];
}) {
	return (
		<section className="section">
			<div className="wrap">
				<h2>{title}</h2>
				<div className="grid grid-three">
					{items.map((item) => (
						<article key={item.title}>
							<h3>{item.title}</h3>
							<p>{item.body}</p>
						</article>
					))}
				</div>
			</div>
		</section>
	);
}

export function RecoveryPage({ locale }: { locale: Locale }) {
	const c = RECOVERY_COPY[locale].service;
	return (
		<>
			<SiteHeader locale={locale} path="revenue-recovery" />
			<main>
				<section className="hero">
					<div className="wrap">
						<p className="eyebrow">{c.eyebrow}</p>
						<h1>{c.title}</h1>
						<p className="lead">{c.intro}</p>
					</div>
				</section>
				<section className="section" data-testid="service-fit">
					<div className="wrap narrow">
						<h2>{c.fitTitle}</h2>
						<p>{c.fitBody}</p>
						<ul>
							{c.fit.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>
				</section>
				<CardSection title={c.leaksTitle} items={c.leaks} />
				<CardSection title={c.deliverTitle} items={c.deliver} />
				<CardSection title={c.processTitle} items={c.process} />
				<section className="section">
					<div className="wrap narrow">
						<h2>{c.proofTitle}</h2>
						<p>{c.proofBody}</p>
					</div>
				</section>
				<section className="section" data-testid="service-terms">
					<div className="wrap narrow">
						<h2>{c.termsTitle}</h2>
						<p className="price">{c.fee}</p>
						<p className="note">{c.feeNote}</p>
						<ul>
							{c.terms.map((term) => (
								<li key={term}>{term}</li>
							))}
						</ul>
					</div>
				</section>
				<section className="section">
					<div className="wrap narrow">
						<h2>{c.cta}</h2>
						<p>{c.ctaNote}</p>
						<a
							className="button"
							data-testid="service-cta"
							href={mailtoHref(c.emailSubject, c.emailBody)}
						>
							{c.cta}
						</a>
					</div>
				</section>
			</main>
			<SiteFooter locale={locale} />
		</>
	);
}
