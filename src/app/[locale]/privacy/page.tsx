import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PrivacyPage } from "@/components/privacy-page";
import { isLocale } from "@/i18n/config";
import { privacyMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	return isLocale(locale) ? privacyMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return <PrivacyPage locale={locale} />;
}
