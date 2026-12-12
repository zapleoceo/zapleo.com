import { Manrope } from "next/font/google";
import type { Locale } from "@/i18n/config";
import { AnalyticsConsent } from "./analytics-consent";
import { JsonLd } from "./json-ld";
import "@/app/globals.css";

/** One variable family with Cyrillic, so RU/UK headings are not set in a fallback font. */
const manrope = Manrope({
	variable: "--font-sans",
	subsets: ["latin", "cyrillic"],
	display: "swap",
});

export function RootDocument({
	locale,
	children,
}: {
	locale: Locale;
	children: React.ReactNode;
}) {
	return (
		<html lang={locale} className={manrope.variable} suppressHydrationWarning>
			<body>
				<JsonLd />
				{children}
				<AnalyticsConsent locale={locale} />
			</body>
		</html>
	);
}
