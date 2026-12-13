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

test("mobile first screen shows the headline and Telegram button above the consent strip", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 812 });
	for (const route of ["/", "/ru/", "/uk/"]) {
		await page.goto(route);
		const consent = page.locator(".consent");
		await expect(consent).toBeVisible();
		const banner = await consent.boundingBox();
		const cta = await page.locator(".hero .button").first().boundingBox();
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
	await expect(first.getByText("Result.")).toBeHidden();
	await first.locator("summary").click();
	await expect(first.getByText("Result.")).toBeVisible();
	await expect(
		page.locator('#contact a[href="https://t.me/zapleosoft"]'),
	).toBeVisible();
	await expect(
		page.locator('#contact a[href^="mailto:dima@zapleo.com?subject="]'),
	).toBeVisible();
});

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
