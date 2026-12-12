export const EMAIL = "dima@zapleo.com";
export const TELEGRAM_URL = "https://t.me/zapleosoft";
export const WHATSAPP_URL = "https://wa.me/380994811889";
export const LINKEDIN_URL =
	"https://www.linkedin.com/in/dmitriy-zaporozhets-83b15375/";
export const GITHUB_URL = "https://github.com/zapleoceo";
export const AIBROKER_URL = "https://github.com/zapleoceo/AIbroker";

export function mailtoHref(subject: string, body: string): string {
	return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
