export type Metric = { value: string; label: string };

export type CaseStudy = {
	id: string;
	title: string;
	role: string;
	metric: string;
	metricLabel: string;
	task: string;
	solution: string;
	result: string;
	link?: { label: string; href: string };
};

export type Format = {
	name: string;
	price: string;
	term: string;
	body: string;
	link?: { label: string; path: string };
};

export type HomeCopy = {
	meta: { title: string; description: string };
	nav: {
		cases: string;
		process: string;
		formats: string;
		contact: string;
		telegram: string;
		language: string;
	};
	hero: {
		eyebrow: string;
		title: string;
		lead: string;
		ctaTelegram: string;
		ctaDescribe: string;
		reply: string;
	};
	metrics: readonly Metric[];
	problems: {
		title: string;
		items: readonly { title: string; body: string }[];
	};
	cases: {
		title: string;
		note: string;
		labels: { task: string; solution: string; result: string; more: string };
		items: readonly CaseStudy[];
		also: string;
	};
	process: {
		title: string;
		steps: readonly { name: string; body: string }[];
		limit: string;
	};
	formats: { title: string; note: string; items: readonly Format[] };
	about: { title: string; paragraphs: readonly string[] };
	contact: {
		title: string;
		body: string;
		telegram: string;
		email: string;
		reply: string;
		emailSubject: string;
		emailBody: string;
	};
	footer: { tagline: string };
};
