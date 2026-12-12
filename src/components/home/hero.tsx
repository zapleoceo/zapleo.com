import { mailtoHref, TELEGRAM_URL } from "@/content/contacts";
import type { HomeCopy } from "@/content/types";

export function Hero({ copy }: { copy: HomeCopy }) {
	const { hero, contact, metrics } = copy;
	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="wrap">
				<p className="eyebrow">{hero.eyebrow}</p>
				<h1 id="hero-title">{hero.title}</h1>
				<p className="lead">{hero.lead}</p>
				<div className="actions">
					<a
						className="button"
						href={TELEGRAM_URL}
						target="_blank"
						rel="noopener noreferrer"
					>
						{hero.ctaTelegram}
					</a>
					<a
						className="button button-ghost"
						href={mailtoHref(contact.emailSubject, contact.emailBody)}
					>
						{hero.ctaDescribe}
					</a>
				</div>
				<p className="note">{hero.reply}</p>
				<dl className="metrics">
					{metrics.map((m) => (
						<div key={m.value}>
							<dt>{m.label}</dt>
							<dd>{m.value}</dd>
						</div>
					))}
				</dl>
			</div>
		</section>
	);
}
