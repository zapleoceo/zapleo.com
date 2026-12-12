/**
 * Retired URLs -> current ones. The site is a static export behind nginx we do not
 * configure from this repo, so each old path gets a tiny meta-refresh page.
 * Runs after `next build`, writes into out/.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SITE = "https://zapleo.com";
const PREFIXES = ["", "/ru", "/uk"];
const MOVED = {
	about: "#about",
	contact: "#contact",
	work: "#cases",
	"work/aibroker": "#case-gateway",
	"work/ai-sales-assistant": "#case-sales",
	now: "#about",
	journey: "#about",
	journal: "",
	colophon: "",
	"ai-dima": "",
	"ai-dima/kids": "",
	"ai-dima/playbook": "",
	"ai-dima/resources": "",
	"ai-dima/roadmap": "",
	"ai-roadmap": "",
};

function redirectPage(target) {
	const url = SITE + target;
	return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>Moved · zapleo</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${url.split("#")[0]}">
<meta http-equiv="refresh" content="0; url=${target}"></head>
<body><p><a href="${target}">Moved here</a></p></body></html>
`;
}

export function redirects() {
	const list = [];
	for (const prefix of PREFIXES)
		for (const [from, anchor] of Object.entries(MOVED))
			list.push([`${prefix}/${from}/`, `${prefix}/${anchor}`]);
	// Indonesian version retired.
	for (const from of ["", "revenue-recovery", ...Object.keys(MOVED)])
		list.push([
			from ? `/id/${from}/` : "/id/",
			from === "revenue-recovery"
				? "/revenue-recovery/"
				: `/${MOVED[from] ?? ""}`,
		]);
	return list;
}

for (const [from, target] of redirects()) {
	const dir = join("out", from);
	mkdirSync(dir, { recursive: true });
	writeFileSync(join(dir, "index.html"), redirectPage(target));
}
