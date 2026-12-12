import { AIBROKER_URL } from "./contacts";
import type { HomeCopy } from "./types";

export const en: HomeCopy = {
	meta: {
		title: "Dmitriy Zaporozhets — AI systems architect and AI lead",
		description:
			"I put AI systems into production: agents, memory, LLM gateway and cost control, ERP products and sales automation. AI lead for companies of 30–500 people, remote.",
	},
	nav: {
		cases: "Work",
		process: "Process",
		formats: "Engagements",
		contact: "Contact",
		telegram: "Telegram",
		language: "Language",
	},
	hero: {
		eyebrow: "Dmitriy Zaporozhets · AI systems architect · AI lead",
		title: "I put AI systems into production, not just into demos.",
		lead: "I run AI programmes for operating companies of 30–500 people: agents, memory and cost control, the team that builds them, and the step into a real working process.",
		ctaTelegram: "Message me on Telegram",
		ctaDescribe: "Describe your problem",
		reply: "I usually reply within 24 hours. Remote, worldwide.",
	},
	metrics: [
		{
			value: "100+",
			label: "branches in the ERP network I run the product for",
		},
		{ value: "580k+", label: "events searchable in the memory system I built" },
		{ value: "8,700+", label: "AI agent tasks in 14 days, 97% completed" },
		{ value: "2010", label: "building digital products since" },
	],
	problems: {
		title: "What I fix",
		items: [
			{
				title: "AI never left the pilot",
				body: "Demos exist, the process has not changed. I take one system into daily use, with checks and people where judgement is needed.",
			},
			{
				title: "AI spend is out of control",
				body: "Every tool has its own keys, limits and bill. I put one gateway in front, with quotas, failover and a cost for every call.",
			},
			{
				title: "Operations run on manual routine",
				body: "Spreadsheets, copy-paste, late reports. I connect the systems, automate the hand-offs and keep the decisions with people.",
			},
			{
				title: "Leads get lost",
				body: "Between ad, chat, call and CRM. I trace the funnel end to end and add an AI agent with a clean hand-over to your team.",
			},
		],
	},
	cases: {
		title: "Six systems I built or lead",
		note: "Client and employer names are left out. Numbers describe the work, not a promise about yours.",
		labels: {
			task: "Task",
			solution: "Solution",
			result: "Result",
			more: "Solution and result",
		},
		items: [
			{
				id: "erp",
				title: "ERP for a network of branches",
				role: "Product lead",
				metric: "100+",
				metricLabel: "branches",
				task: "Sales, learning and HR lived in separate systems with figures nobody trusted.",
				solution:
					"I lead the product: requirements, priorities and architecture of the CRM, HR and learning modules, the development team’s work, migration from the old systems and reconciliation of analytics with the CRM.",
				result:
					"Funnel analytics across 100+ branches is recalculated and checked against the CRM, so gaps are visible and get fixed. Modules are migrated and rolled out in stages.",
			},
			{
				id: "memory",
				title: "A memory for all working correspondence",
				role: "Architect and builder",
				metric: "1–4 s",
				metricLabel: "to find anything, with its source",
				task: "Work knowledge was scattered across mail, chats, trackers and voice notes.",
				solution:
					"Sources are indexed into one store with people and their links; search works by meaning and by words; speech is transcribed locally on an NPU.",
				result:
					"580,000+ events and 13,000+ people and organisations in the graph. Answers in 1–4 seconds, each with a link to the source.",
			},
			{
				id: "office",
				title: "A task office for AI agents",
				role: "Architect and builder",
				metric: "270+",
				metricLabel: "tasks in two months",
				task: "Parallel agents duplicated each other and lost tasks.",
				solution:
					"A shared room and task registry: leases with fencing tokens, a dispatcher, deadlines, hand-offs, confirmed completion and questions back to a person.",
				result:
					"270+ tasks and 8,000+ agent messages in two months. Every task has an owner, a status and a history.",
			},
			{
				id: "gateway",
				title: "One gateway for every LLM provider",
				role: "Architect and builder",
				metric: "12",
				metricLabel: "providers behind one entry point",
				task: "Every service had its own keys, limits and bill. Nobody could check the spend.",
				solution:
					"Keys and subscriptions in one place, per-project quotas, dead keys taken out of rotation, an estimated cost on every call, reconciled with invoices.",
				result:
					"16,000+ successful calls and 8,700+ agent tasks in 14 days. Reconciliation caught a $122 gap against a provider invoice.",
				link: { label: "Source on GitHub", href: AIBROKER_URL },
			},
			{
				id: "characters",
				title: "AI characters with voice and memory",
				role: "Architect and builder",
				metric: "Voice",
				metricLabel: "calls that remember past talks",
				task: "A companion that remembers a person and speaks aloud.",
				solution:
					"Characters in Telegram with personality, day-by-day and week-by-week memory, text, voice messages and live calls; every model call is logged.",
				result:
					"Three characters run in production and hold text and voice conversations that build on what was said before.",
			},
			{
				id: "sales",
				title: "Sales and e-commerce automation",
				role: "Audit and implementation",
				metric: "45→94%",
				metricLabel: "leads with a known source",
				task: "Paid leads vanished unanswered; cafés and shops needed order bots.",
				solution:
					"Ad-to-lead attribution, a review of 1,956 calls, an AI sales agent on Instagram and WhatsApp with hand-over to a manager and checks on every claim; sites and bots for cafés and online shops.",
				result:
					"Attribution rose from 45.2% to 93.6% of 1,335 ad leads. About 40% of calls never connected: the loss was located. The agent handled about 80 conversations a day. Analysis finds the loss; it does not raise sales by itself.",
			},
		],
		also: "Also built: a collector that turned 800,000+ chat messages into 200,000+ structured listings, plus sites, bots and reporting.",
	},
	process: {
		title: "How I work",
		steps: [
			{
				name: "Discovery",
				body: "One to two weeks. I trace the process and the money and find where time and revenue leak.",
			},
			{
				name: "Written boundaries",
				body: "What we automate, what stays with people, how we measure success.",
			},
			{
				name: "Build and launch",
				body: "Architecture, team or agents, release into the real process, checks on what the AI claims.",
			},
			{
				name: "Run and report",
				body: "Quality, spend and incidents, with a short report every week.",
			},
		],
		limit:
			"I do not automate what you cannot check: money decisions, promises to customers and irreversible actions keep a person in the loop.",
	},
	formats: {
		title: "Engagements and price range",
		note: "Indicative ranges. The exact price follows discovery, with the scope written down before we start. I guarantee measurement and transparency, not revenue growth.",
		items: [
			{
				name: "AI diagnosis",
				price: "$3,000–5,000",
				term: "1–2 weeks, fixed price",
				body: "Where AI pays off, what to build first, what to leave alone.",
				link: { label: "Sales funnel diagnosis", path: "revenue-recovery" },
			},
			{
				name: "Build and launch",
				price: "$15,000–40,000",
				term: "4–10 weeks, project",
				body: "One system in live operation, with a measured before and after.",
			},
			{
				name: "AI lead, part-time",
				price: "$6,000–12,000 / month",
				term: "from 3 months",
				body: "I own the AI direction: priorities, architecture, team, budget and results.",
			},
		],
	},
	about: {
		title: "About me",
		paragraphs: [
			"For 16 years I have worked between business problems and the teams that solve them. In 2010 I founded a web and mobile development company serving clients in the US and Europe.",
			"Since then I have carried the P&L of a service branch, led an ERP product for a branch network and become co-owner of a restaurant. I build the AI systems I need myself and run my own work on them. Based in Nha Trang, Vietnam, working remotely.",
		],
	},
	contact: {
		title: "Which process hurts the most?",
		body: "Two or three sentences: what the business does, what is not working, what you have tried.",
		telegram: "Message me on Telegram",
		email: "Email me",
		reply: "I usually reply within 24 hours.",
		emailSubject: "A process that is not working",
		emailBody:
			"Hi Dmitriy,\n\nOur business: \nWhat is not working: \nWhat we have tried: \n",
	},
	footer: { tagline: "AI systems that work in production." },
};
