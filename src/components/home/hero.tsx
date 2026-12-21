import type { HomeCopy } from "@/content/types";
import { type Locale, localePath } from "@/i18n/config";

export function Hero({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
	const { hero, comparison } = copy;
	const percent = new Intl.NumberFormat(locale, {
		style: "percent",
		minimumFractionDigits: 1,
		maximumFractionDigits: 1,
	});
	// Same sample, two matching methods. This is coverage, not a time series.
	const methods = [
		{ name: comparison.linkOnly, coverage: 595 / 1315 },
		{ name: comparison.both, coverage: 1231 / 1315 },
	];

	return (
		<section className="hero" aria-labelledby="hero-title">
			<div className="wrap hero-layout">
				<div>
					<p className="eyebrow">{hero.eyebrow}</p>
					<h1 id="hero-title">{hero.title}</h1>
					<p className="lead">{hero.lead}</p>
					<div className="actions">
						<a className="button" href={localePath(locale, "revenue-recovery")}>
							{hero.sales}
						</a>
						<a className="button button-ghost" href="#contact">
							{hero.implementation}
						</a>
					</div>
					<p className="note">{hero.reply}</p>
				</div>
				<figure className="comparison">
					<figcaption>{comparison.caption}</figcaption>
					<dl>
						{methods.map(({ name, coverage }) => (
							<div key={name}>
								<dt>{name}</dt>
								<dd>{percent.format(coverage)}</dd>
								<dd className="bar" aria-hidden="true">
									<span style={{ width: `${coverage * 100}%` }} />
								</dd>
							</div>
						))}
					</dl>
					<p className="note">{comparison.context}</p>
					<a href="#case-sales">
						{comparison.details} <span aria-hidden="true">↓</span>
					</a>
				</figure>
			</div>
		</section>
	);
}
