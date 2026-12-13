import type { MetadataRoute } from "next";
import { LOCALES, localePath } from "@/i18n/config";
import { hreflang, SITE } from "@/i18n/seo";

export const dynamic = "force-static";

const ROUTES = ["", "revenue-recovery", "privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
	return ROUTES.flatMap((route) =>
		LOCALES.map((locale) => ({
			url: SITE + localePath(locale, route),
			lastModified: new Date(),
			priority: route ? 0.6 : 1,
			alternates: { languages: hreflang(route) },
		})),
	);
}
