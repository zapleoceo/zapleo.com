import {
	EMAIL,
	GITHUB_URL,
	LINKEDIN_URL,
	TELEGRAM_URL,
	WHATSAPP_URL,
} from "@/content/contacts";
import { HOME_COPY } from "@/content/home";
import { PRIVACY_COPY } from "@/content/privacy";
import { type Locale, localePath } from "@/i18n/config";

const LINKS = [
	["Telegram", TELEGRAM_URL],
	["WhatsApp", WHATSAPP_URL],
	["LinkedIn", LINKEDIN_URL],
	["GitHub", GITHUB_URL],
] as const;

export function SiteFooter({ locale }: { locale: Locale }) {
	return (
		<footer className="footer">
			<div className="wrap footer-row">
				<p>zapleo · {HOME_COPY[locale].footer.tagline}</p>
				<ul>
					<li>
						<a href={localePath(locale, "privacy")}>
							{PRIVACY_COPY[locale].link}
						</a>
					</li>
					<li>
						<a href={`mailto:${EMAIL}`}>{EMAIL}</a>
					</li>
					{LINKS.map(([name, href]) => (
						<li key={name}>
							<a href={href} target="_blank" rel="noopener noreferrer">
								{name}
							</a>
						</li>
					))}
				</ul>
			</div>
		</footer>
	);
}
