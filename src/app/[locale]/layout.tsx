import { notFound } from "next/navigation";
import { RootDocument } from "@/components/root-document";
import { isLocale, PREFIXED_LOCALES } from "@/i18n/config";

export const dynamicParams = false;

export function generateStaticParams() {
	return PREFIXED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	if (!isLocale(locale)) notFound();
	return <RootDocument locale={locale}>{children}</RootDocument>;
}
