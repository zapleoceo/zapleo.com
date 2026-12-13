import { PrivacyPage } from "@/components/privacy-page";
import { privacyMetadata } from "@/i18n/metadata";

export const metadata = privacyMetadata("en");

export default function Page() {
	return <PrivacyPage locale="en" />;
}
