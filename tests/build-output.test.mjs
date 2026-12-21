// Checks the static export itself: what a visitor, a crawler or an AI assistant can fetch.
// Run after `pnpm build`.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";
import { redirects } from "../scripts/redirects.mjs";

const OUT = "out";
const TEXT = /\.(html|txt|js|json|css|xml|webmanifest|svg)$/;
// Clients, employers and their products must never be published.
const BANNED = [
	/it[\s_-]?step/i,
	/stepan/i,
	/степан/i,
	/veranda/i,
	/веранд/i,
	/pasijou/i,
	/\bapcu/i,
	/aromika/i,
	/jakarta/i,
	/джакарт/i,
	/sintegrum|sintos/i,
	/синтегрум/i,
	/orbitum|totis/i,
	/traditional programmer/i,
	/не называю себя|не программист/i,
];

const files = readdirSync(OUT, { recursive: true })
	.map(String)
	.filter((f) => TEXT.test(f))
	.map((f) => ({
		name: f.replaceAll("\\", "/"),
		text: readFileSync(join(OUT, f), "utf8"),
	}));

test("no client or employer names anywhere in the export", () => {
	assert.ok(files.length > 10, "build the site first");
	const hits = files.flatMap((file) =>
		BANNED.filter((re) => re.test(file.name) || re.test(file.text)).map(
			(re) => `${file.name}: ${re}`,
		),
	);
	assert.deepEqual(hits, []);
});

test("each language page has its own lang, canonical and six cases", () => {
	for (const [path, lang] of [
		["", "en"],
		["ru/", "ru"],
		["uk/", "uk"],
	]) {
		const html = readFileSync(join(OUT, path, "index.html"), "utf8");
		assert.match(html, new RegExp(`<html lang="${lang}"`));
		assert.match(
			html,
			new RegExp(`rel="canonical" href="https://zapleo.com/${path}"`),
		);
		assert.equal(
			html.match(/<article class="case"/g)?.length,
			6,
			`${path || "/"} cases`,
		);
	}
});

test("site metadata, sales proof and AI summary agree across locales", () => {
	for (const prefix of ["", "ru/", "uk/"]) {
		const home = readFileSync(join(OUT, prefix, "index.html"), "utf8");
		assert.match(home, /AI Implementation Lead/);
		for (const text of [
			home,
			readFileSync(join(OUT, prefix, "revenue-recovery/index.html"), "utf8"),
			readFileSync(join(OUT, "llms.txt"), "utf8"),
		]) {
			assert.match(text, /1[ ,]315/);
			assert.match(text, /93[.,]6\s*%/);
			assert.doesNotMatch(
				text,
				/1[ ,]335|1[ ,]956|\$122\b|8[ ,]700\+|97%|\b2010\b/,
			);
		}
	}
});

test("every retired URL redirects to a page that exists", () => {
	for (const [from, target] of redirects()) {
		assert.match(
			readFileSync(join(OUT, from, "index.html"), "utf8"),
			/http-equiv="refresh"/,
			from,
		);
		const page = target.split("#")[0];
		const html = readFileSync(join(OUT, page, "index.html"), "utf8");
		assert.doesNotMatch(
			html,
			/http-equiv="refresh"/,
			`${from} -> ${target} chains`,
		);
		const anchor = target.split("#")[1];
		if (anchor)
			assert.ok(html.includes(`id="${anchor}"`), `${from} -> ${target} anchor`);
	}
	assert.ok(existsSync(join(OUT, "404.html")), "404 page");
});

test("the privacy policy is published in every language and linked from home", () => {
	for (const prefix of ["", "ru/", "uk/"]) {
		const html = readFileSync(join(OUT, prefix, "privacy/index.html"), "utf8");
		assert.match(html, /gmail\.readonly/);
		// Not claimed until the AI providers are confirmed not to train on inputs.
		assert.doesNotMatch(html, /Limited Use/);
		assert.match(html, /myaccount\.google\.com\/permissions/);
		assert.ok(
			readFileSync(join(OUT, prefix, "index.html"), "utf8").includes(
				`href="/${prefix}privacy/"`,
			),
			`${prefix || "/"} footer link`,
		);
	}
});
