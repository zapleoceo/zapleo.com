import type { HomeCopy } from "@/content/types";
import { type Locale, localePath } from "@/i18n/config";

export function Problems({ copy }: { copy: HomeCopy }) {
	return (
		<section className="section" aria-labelledby="problems-title">
			<div className="wrap">
				<h2 id="problems-title">{copy.problems.title}</h2>
				<div className="grid grid-four">
					{copy.problems.items.map((item) => (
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

export function Process({ copy }: { copy: HomeCopy }) {
	return (
		<section className="section" id="process" aria-labelledby="process-title">
			<div className="wrap">
				<h2 id="process-title">{copy.process.title}</h2>
				<ol className="grid grid-four steps">
					{copy.process.steps.map((step) => (
						<li key={step.name}>
							<h3>{step.name}</h3>
							<p>{step.body}</p>
						</li>
					))}
				</ol>
				<p className="note">{copy.process.limit}</p>
			</div>
		</section>
	);
}

export function Formats({ copy, locale }: { copy: HomeCopy; locale: Locale }) {
	return (
		<section className="section" id="formats" aria-labelledby="formats-title">
			<div className="wrap">
				<h2 id="formats-title">{copy.formats.title}</h2>
				<div className="grid grid-three">
					{copy.formats.items.map((format) => (
						<article className="format" key={format.name}>
							<h3>{format.name}</h3>
							<p className="price">{format.price}</p>
							<p className="case-role">{format.term}</p>
							<p>{format.body}</p>
							{format.link && (
								<p>
									<a href={localePath(locale, format.link.path)}>
										{format.link.label} →
									</a>
								</p>
							)}
						</article>
					))}
				</div>
				<p className="note">{copy.formats.note}</p>
			</div>
		</section>
	);
}
