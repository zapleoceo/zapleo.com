import { AIBROKER_URL } from "./contacts";
import type { HomeCopy } from "./types";

export const en: HomeCopy = {
	meta: {
		title: "Dmitriy Zaporozhets | AI Implementation Lead",
		description:
			"I help sales and operations teams find lost leads, connect their CRM to calls and chats, and check how well AI works in day-to-day use.",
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
		eyebrow: "Dmitriy Zaporozhets · AI Implementation Lead",
		title: "I bring AI into sales and operations",
		lead: "I find where leads get lost and where work slows down. I connect your CRM to calls and chats, train the team and measure what changes.",
		sales: "Find lost leads",
		implementation: "Discuss AI implementation",
		reply: "Remote, worldwide. For companies with 30–500 people.",
	},

	comparison: {
		caption: "How often could we identify the ad behind an enquiry?",
		linkOnly: "Link alone",
		both: "Link and image",
		context:
			"In a sample of 1,315 records, image matching identified the ad for 636 additional records.",
		details: "See how the methods compare",
	},
	problems: {
		title: "Where we can start",
		items: [
			{
				title: "Leads slip through",
				body: "I trace enquiries from the ad to the first reply and identify handoffs where nobody takes ownership.",
			},
			{
				title: "The pilot has stalled",
				body: "We choose one task, name the person responsible and work through exceptions with the team.",
			},
			{
				title: "Reports take hours",
				body: "I connect the systems and set up checks against source records. Your team sees which figures need review.",
			},
			{
				title: "AI bills keep growing",
				body: "I set spending limits by project and track the cost of each call. We then check the total against the provider’s bill.",
			},
		],
	},

	cases: {
		title: "What changed in practice",
		note: "Each example shows my role and how far the work progressed. Clients and employers remain anonymous.",
		labels: {
			task: "Problem",
			solution: "My contribution",
			more: "How it works",
		},
		items: [
			{
				id: "sales",
				title: "Matching enquiries to ads",
				role: "Analysis and implementation",
				stage: "Verified on live data",
				result:
					"Links alone matched 595 of 1,315 records to an ad. Adding image matching brought coverage to 1,231 records.",
				task: "The same ad had different links across placements. The original source disappeared from reports.",
				solution:
					"I checked which records matched an ad by link, then compared images for the remaining records. The 636 additional matches tell us more about attribution. The comparison did not measure sales growth.",
			},
			{
				id: "erp",
				title: "ERP for a branch network",
				role: "Product lead",
				stage: "Phased rollout",
				result:
					"For a network of 100+ branches, the team reconciles funnel figures with the CRM and checks for duplicates on repeat imports.",
				task: "Sales, HR and training used separate systems. Reports disagreed on the same measures.",
				solution:
					"I set module priorities and acceptance criteria. The team migrates records in stages. We reconcile totals and spot-check deal histories together.",
			},
			{
				id: "quality",
				title: "Checking AI reports",
				role: "Verification rules and acceptance testing",
				stage: "Tested in staging",
				result:
					"When a city has no salary data, the assistant labels the estimate as national.",
				task: "A report could assign a national figure to a city or include an unsupported number.",
				solution:
					"I defined how to check numbers and links against the source. A mismatch triggers a second attempt. The system drops claims that still lack evidence.",
			},
			{
				id: "gateway",
				title: "AI spend controls",
				role: "Systems architect",
				stage: "In production",
				result:
					"Checking a provider invoice revealed charges for requests that had timed out.",
				task: "A provider could charge for a request even when the application received no answer.",
				solution:
					"I routed model access through AIbroker, set project limits and added per-call tracking. The team can now trace costs back to individual requests.",
				link: {
					label: "AIbroker source on GitHub",
					href: AIBROKER_URL,
				},
			},
			{
				id: "memory",
				title: "Memory and tasks for AI agents",
				role: "Systems architect",
				stage: "In daily use",
				result:
					"Search results link to original messages. Every task has an owner, a status and a handoff history.",
				task: "Decisions were buried in conversations. Agents sometimes picked up the same task.",
				solution:
					"I connected search across mail, chats and voice notes to a shared task log. One agent claims a task for a limited time and hands the result over for review.",
			},
			{
				id: "characters",
				title: "Voice and chat characters",
				role: "Systems architect",
				stage: "In production",
				result:
					"Characters pick up a conversation across chat and calls using details from earlier exchanges.",
				task: "People had to repeat themselves when switching from messages to a call.",
				solution:
					"I connected text, voice notes and calls to a shared conversation history that carries across sessions.",
			},
		],
	},

	process: {
		title: "How I lead a rollout",
		steps: [
			{
				name: "Trace the work",
				body: "The process owner and I agree on a measure and record the baseline.",
			},
			{
				name: "Agree on limits",
				body: "We define what AI can do, who checks its answers and when a person steps in.",
			},
			{
				name: "Launch and train",
				body: "We work through real enquiries and exceptions. I show the team how to spot and correct mistakes.",
			},
			{
				name: "Review after 30 days",
				body: "With ongoing support, we check team adoption, unanswered leads and AI errors. I send a short report each week.",
			},
		],
		limit:
			"People retain control over financial decisions, commitments to customers and irreversible actions.",
	},

	formats: {
		title: "Engagements and price range",
		note: "Prices are indicative. We agree on the scope and price in writing before starting. Revenue growth is not guaranteed.",
		items: [
			{
				name: "AI diagnosis",
				price: "$6,000–10,000",
				term: "2–4 weeks, fixed price",
				body: "Where AI pays off, what to build first, what to leave alone.",
				link: { label: "Sales funnel diagnosis", path: "revenue-recovery" },
			},
			{
				name: "Build and launch",
				price: "$30,000–80,000",
				term: "8–20 weeks, project",
				body: "One system in live operation, with a measured before and after.",
			},
			{
				name: "AI lead, part-time",
				price: "$12,000–24,000 / month",
				term: "from 6 months",
				body: "I own the AI direction: priorities, architecture, team, budget and results.",
			},
		],
	},
	about: {
		title: "About me",
		paragraphs: [
			"In banking I worked on collections automation and coordinated mobile app development. I later founded a web and mobile studio serving clients in the US and Europe.",
			"I ran a service branch and coached sales staff. Today I lead an ERP product for a branch network and co-own a restaurant. I take responsibility for AI architecture, team priorities and how we verify results. I work remotely from Nha Trang, Vietnam.",
		],
	},

	contact: {
		title: "Let’s discuss your AI rollout",
		body: "Tell me what you want to change, who owns the process and how you measure the result today.",
		telegram: "Message me on Telegram",
		email: "Email me",
		reply: "I usually reply within 24 hours.",
		emailSubject: "A process that is not working",
		emailBody:
			"Hi Dmitriy,\n\nOur business: \nWhat is not working: \nWhat we have tried: \n",
	},
	footer: { tagline: "AI implementation for sales and operations." },
};
