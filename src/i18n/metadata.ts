import type { Metadata } from "next";
import { HOME_COPY } from "@/content/home";
import { PRIVACY_COPY } from "@/content/privacy";
import { RECOVERY_COPY } from "@/content/recovery";
import type { Locale } from "./config";
import { alternates, SITE } from "./seo";

const OG_LOCALE: Record<Locale, string> = {
	en: "en_US",
	ru: "ru_RU",
	uk: "uk_UA",
};

function buildMetadata(
	locale: Locale,
	path: string,
	title: string,
	description: string,
): Metadata {
	const links = alternates(locale, path);
	const image = {
		url: `${SITE}/og.png`,
		width: 1200,
		height: 630,
		alt: HOME_COPY.en.meta.title,
	};
	return {
		metadataBase: new URL(SITE),
		title,
		description,
		alternates: links,
		authors: [{ name: "Dmitriy Zaporozhets", url: SITE }],
		openGraph: {
			type: "website",
			siteName: "zapleo",
			locale: OG_LOCALE[locale],
			url: links.canonical,
			title,
			description,
			images: [image],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [image.url],
		},
		robots: { index: true, follow: true },
		manifest: "/manifest.webmanifest",
	};
}

export function homeMetadata(locale: Locale): Metadata {
	const { title, description } = HOME_COPY[locale].meta;
	return buildMetadata(locale, "", title, description);
}

export function recoveryMetadata(locale: Locale): Metadata {
	const { eyebrow, intro } = RECOVERY_COPY[locale].service;
	return buildMetadata(
		locale,
		"revenue-recovery",
		`${eyebrow} · zapleo`,
		intro,
	);
}

export function privacyMetadata(locale: Locale): Metadata {
	const { title, description } = PRIVACY_COPY[locale];
	return buildMetadata(locale, "privacy", `${title} · zapleo`, description);
}
