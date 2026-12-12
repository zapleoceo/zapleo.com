import { RootDocument } from "@/components/root-document";

export default function EnglishLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <RootDocument locale="en">{children}</RootDocument>;
}
