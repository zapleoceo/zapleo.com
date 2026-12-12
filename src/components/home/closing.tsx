import { EMAIL, mailtoHref, TELEGRAM_URL } from "@/content/contacts";
import type { HomeCopy } from "@/content/types";

export function About({ copy }: { copy: HomeCopy }) {
	return (
		<section className="section" id="about" aria-labelledby="about-title">
			<div className="wrap narrow">
				<h2 id="about-title">{copy.about.title}</h2>
				{copy.about.paragraphs.map((text) => (
					<p key={text}>{text}</p>
				))}
			</div>
		</section>
	);
}

export function Contact({ copy }: { copy: HomeCopy }) {
	const { contact } = copy;
	return (
		<section className="section" id="contact" aria-labelledby="contact-title">
			<div className="wrap narrow">
				<h2 id="contact-title">{contact.title}</h2>
				<p className="lead">{contact.body}</p>
				<div className="actions">
					<a
						className="button"
						href={TELEGRAM_URL}
						target="_blank"
						rel="noopener noreferrer"
					>
						{contact.telegram}
					</a>
					<a
						className="button button-ghost"
						href={mailtoHref(contact.emailSubject, contact.emailBody)}
					>
						{contact.email}
					</a>
				</div>
				<p className="note">
					{contact.reply} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
				</p>
			</div>
		</section>
	);
}
