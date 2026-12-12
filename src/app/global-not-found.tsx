import type { Metadata } from "next";
import { RootDocument } from "@/components/root-document";

export const metadata: Metadata = {
	title: "Page not found · zapleo",
	robots: { index: false },
};

export default function GlobalNotFound() {
	return (
		<RootDocument locale="en">
			<main className="section">
				<div className="wrap narrow">
					<h1>Page not found</h1>
					<p>
						<a href="/">Go to the home page →</a>
					</p>
				</div>
			</main>
		</RootDocument>
	);
}
