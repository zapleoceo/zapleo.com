import type { CaseStudy, HomeCopy } from "@/content/types";

function CaseCard({
	item,
	labels,
}: {
	item: CaseStudy;
	labels: HomeCopy["cases"]["labels"];
}) {
	return (
		<article className="case" id={`case-${item.id}`}>
			<p className="case-stage">{item.stage}</p>
			<h3 id={item.id === "memory" ? "case-office" : undefined}>
				{item.title}
			</h3>
			<p className="case-role">{item.role}</p>
			<p className="case-result">{item.result}</p>
			<details>
				<summary>{labels.more}</summary>
				<p>
					<span className="label">{labels.task}. </span>
					{item.task}
				</p>
				<p>
					<span className="label">{labels.solution}. </span>
					{item.solution}
				</p>
				{item.link && (
					<p>
						<a href={item.link.href} target="_blank" rel="noopener noreferrer">
							{item.link.label} ↗
						</a>
					</p>
				)}
			</details>
		</article>
	);
}

export function Cases({ copy }: { copy: HomeCopy }) {
	const { cases } = copy;
	return (
		<section className="section" id="cases" aria-labelledby="cases-title">
			<div className="wrap">
				<h2 id="cases-title">{cases.title}</h2>
				<p className="note">{cases.note}</p>
				<div className="grid grid-cases">
					{cases.items.map((item) => (
						<CaseCard key={item.id} item={item} labels={cases.labels} />
					))}
				</div>
			</div>
		</section>
	);
}
