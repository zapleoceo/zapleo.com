import { GITHUB_URL, LINKEDIN_URL } from "@/content/contacts";
import { HOME_COPY } from "@/content/home";
import { LOCALES } from "@/i18n/config";
import { SITE } from "@/i18n/seo";

const PERSON_ID = `${SITE}/#person`;

/** Shared identity and service schema. Only stable, supportable facts belong here. */
export function JsonLd() {
	const data = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Person",
				"@id": PERSON_ID,
				name: "Dmitriy Zaporozhets",
				url: SITE,
				jobTitle: "AI Implementation Lead",
				description: HOME_COPY.en.meta.description,
				knowsAbout: [
					"AI systems architecture",
					"AI response verification",
					"AI agents",
					"LLM infrastructure",
					"AI memory and retrieval",
					"Product management",
					"ERP",
					"Sales automation",
				],
				sameAs: [
					LINKEDIN_URL,
					GITHUB_URL,
					"https://www.instagram.com/ai_dimaz/",
				],
			},
			{
				"@type": "ProfessionalService",
				"@id": `${SITE}/#service`,
				name: "Zapleo",
				url: SITE,
				founder: { "@id": PERSON_ID },
				areaServed: "Worldwide",
				hasOfferCatalog: {
					"@type": "OfferCatalog",
					name: HOME_COPY.en.formats.title,
					itemListElement: HOME_COPY.en.formats.items.map((format) => ({
						"@type": "Offer",
						name: format.name,
						description: `${format.price}, ${format.term}. ${format.body}`,
					})),
				},
			},
			{
				"@type": "WebSite",
				"@id": `${SITE}/#website`,
				url: SITE,
				name: "zapleo",
				publisher: { "@id": PERSON_ID },
				inLanguage: LOCALES,
			},
		],
	};
	return (
		<script
			type="application/ld+json"
			// biome-ignore lint/security/noDangerouslySetInnerHtml: static build-time JSON from our own content
			dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
		/>
	);
}
