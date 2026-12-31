import { expect, test } from "@playwright/test";

const PAGES = [
	"/",
	"/ru/",
	"/uk/",
	"/revenue-recovery/",
	"/ru/revenue-recovery/",
	"/uk/revenue-recovery/",
	"/privacy/",
	"/ru/privacy/",
	"/uk/privacy/",
];

for (const width of [375, 768, 1280]) {
	test(`pages fit ${width}px without errors or broken links`, async ({
		page,
	}) => {
		await page.setViewportSize({ width, height: 812 });
		const errors: string[] = [];
		page.on("pageerror", (e) => errors.push(e.message));
		page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
		const links = new Set<string>();
		for (const route of PAGES) {
			expect((await page.goto(route))?.status(), route).toBe(200);
			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			expect(
				await page.evaluate(
					() => document.documentElement.scrollWidth - innerWidth,
				),
				route,
			).toBeLessThanOrEqual(0);
			for (const href of await page
				.locator('a[href^="/"]')
				.evaluateAll((a) => a.map((x) => x.getAttribute("href") ?? "")))
				links.add(href.split("#")[0]);
		}
		for (const href of links)
			expect((await page.request.get(href)).status(), href).toBe(200);
		expect(errors).toEqual([]);
	});
}

test("both mobile paths stay above the consent strip", async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	for (const route of ["/", "/ru/", "/uk/"]) {
		await page.goto(route);
		const consent = page.locator(".consent");
		await expect(consent).toBeVisible();
		const banner = await consent.boundingBox();
		const cta = await page.locator(".hero .button").last().boundingBox();
		if (!banner || !cta) throw new Error("missing layout boxes");
		expect(banner.height, `${route} consent height`).toBeLessThanOrEqual(170);
		expect(cta.y + cta.height, `${route} CTA hidden`).toBeLessThan(banner.y);
	}
});

test("mobile home page stays short", async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto("/ru/");
	expect(
		await page.evaluate(() => document.body.scrollHeight),
	).toBeLessThanOrEqual(5600);
});

test("case details open and the contact links are real", async ({ page }) => {
	await page.goto("/");
	const first = page.locator(".case").first();
	await expect(first.locator(".case-result")).toBeVisible();
	await expect(first.getByText("My contribution.")).toBeHidden();
	await first.locator("summary").click();
	await expect(first.getByText("My contribution.")).toBeVisible();
	await expect(
		page.locator('#contact a[href="https://t.me/zapleosoft"]'),
	).toBeVisible();
	await expect(
		page.locator('#contact a[href^="mailto:dima@zapleo.com?subject="]'),
	).toBeVisible();
});

for (const prefix of ["/", "/ru/", "/uk/"]) {
	test(`both offers, evidence and case stages work in ${prefix}`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto(prefix);
		await page.locator(".consent button").nth(1).click();
		await expect(page.locator(".consent-closed")).toHaveCSS(
			"position",
			"static",
		);
		const bars = page.locator(".comparison dd:not(.bar)");
		await expect(bars).toHaveText([/45[.,]2\s*%/, /93[.,]6\s*%/]);
		await page.locator(".comparison a").click();
		await expect(page).toHaveURL(/#case-sales$/);
		const cards = page.locator(".case");
		expect(
			await cards.evaluateAll((items) => items.map((item) => item.id)),
		).toEqual([
			"case-sales",
			"case-erp",
			"case-quality",
			"case-gateway",
			"case-memory",
			"case-characters",
		]);
		for (const card of await cards.all()) {
			for (const part of [".case-stage", ".case-role", ".case-result"]) {
				await expect(card.locator(part)).toBeVisible();
			}
		}
		await expect(page.locator("#formats .price")).toHaveText([
			/\$6[ ,]000–10[ ,]000/,
			/\$30[ ,]000–80[ ,]000/,
			/\$12[ ,]000–24[ ,]000/,
		]);
		await expect(page.locator("#formats")).toContainText(/2–4/);
		await expect(page.locator("#formats")).toContainText(/8–20/);
		await expect(page.locator("#formats")).toContainText(
			/from 6 months|от 6 месяцев|від 6 місяців/,
		);
		const schema = await page
			.locator('script[type="application/ld+json"]')
			.textContent();
		expect(schema).toContain("$6,000–10,000, 2–4 weeks");
		expect(schema).toContain("$30,000–80,000, 8–20 weeks");
		expect(schema).toContain("$12,000–24,000 / month, from 6 months");
		await expect(page.locator("#process")).toContainText("30");
		await page.locator(".hero .button").last().click();
		await expect(page).toHaveURL(/#contact$/);
		await expect(
			page.locator("#contact a.button[href^='mailto:']"),
		).toBeInViewport();
		await page.locator(".hero .button").first().click();
		await expect(page).toHaveURL(
			new URL(prefix + "revenue-recovery/", page.url()).href,
		);
		await expect(page.getByTestId("service-terms")).toContainText(
			/\$10[ ,]000/,
		);
		await expect(page.locator(".eyebrow")).toContainText("20");
		await expect(page).toHaveTitle(/20/);
		await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
			"content",
			/20/,
		);
		await expect(
			page.getByTestId("service-terms").locator(".note"),
		).toContainText(/\$5[ ,]000.*\$5[ ,]000/);
		await expect(page.locator("main")).toContainText(/93[.,]6\s*%/);
	});
}

test("language switch keeps the page", async ({ page }) => {
	await page.goto("/revenue-recovery/");
	await page.locator('.langs a[hreflang="ru"]').click();
	await expect(page).toHaveURL(/\/ru\/revenue-recovery\/$/);
	await expect(page.locator("html")).toHaveAttribute("lang", "ru");
});

test("a retired URL lands on the current page", async ({ page }) => {
	await page.goto("/ru/work/");
	await expect(page).toHaveURL(/\/ru\/#cases$/);
});

test("sitemap lists only live routes", async ({ request }) => {
	const xml = await (await request.get("/sitemap.xml")).text();
	const locs = [
		...xml.matchAll(/<loc>https:\/\/zapleo\.com([^<]*)<\/loc>/g),
	].map((m) => m[1]);
	expect(locs.sort()).toEqual([...PAGES].sort());
});

test("AI summary publishes the current commercial terms", async ({
	request,
}) => {
	const response = await request.get("/llms.txt");
	expect(response.status()).toBe(200);
	const text = await response.text();
	for (const offer of [
		"US$6,000–10,000, 2–4 weeks",
		"US$10,000, twenty business days",
		"US$30,000–80,000, 8–20 weeks",
		"US$12,000–24,000 per month, from 6 months",
	]) {
		expect(text).toContain(offer);
	}
});
