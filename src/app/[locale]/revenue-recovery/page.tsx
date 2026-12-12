import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RecoveryPage } from "@/components/recovery-page";
import { isLocale } from "@/i18n/config";
import { recoveryMetadata } from "@/i18n/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	return isLocale(locale) ? recoveryMetadata(locale) : {};
}

export default async function Page({ params }: Props) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return <RecoveryPage locale={locale} />;
}
