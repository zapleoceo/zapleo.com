import { RecoveryPage } from "@/components/recovery-page";
import { recoveryMetadata } from "@/i18n/metadata";

export const metadata = recoveryMetadata("en");

export default function Page() {
	return <RecoveryPage locale="en" />;
}
