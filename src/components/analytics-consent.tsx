"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

const ID = "G-DKW7C84LRB";
const KEY = "zapleo-analytics-consent-v1";
/** Cloudflare Web Analytics site tag: public by design. */
const CF_BEACON_TOKEN = "f95849a088f0436aac2e3c202f12f256";
const MAX_AGE = 180 * 24 * 60 * 60 * 1000;
type Choice = "granted" | "denied";
type AnalyticsWindow = Window & {
	dataLayer?: unknown[];
	gtag?: (...args: unknown[]) => void;
	"ga-disable-G-DKW7C84LRB"?: boolean;
};
let initialized = false;
let lastPage = "";
const copy: Record<
	Locale,
	readonly [string, string, string, string, string, string]
> = {
	en: [
		"Optional analytics",
		"Allow Google Analytics (cookies) and Cloudflare Web Analytics to count visits and contact clicks? No ad profiles. Saved 180 days.",
		"Allow analytics",
		"Reject analytics",
		"Analytics settings",
		"Close",
	],
	ru: [
		"Необязательная аналитика",
		"Разрешить Google Analytics (cookies) и Cloudflare Web Analytics считать визиты и клики по контактам? Без рекламных профилей. Выбор на 180 дней.",
		"Разрешить аналитику",
		"Отклонить аналитику",
		"Настройки аналитики",
		"Закрыть",
	],
	uk: [
		"Необов’язкова аналітика",
		"Дозволити Google Analytics (cookies) і Cloudflare Web Analytics рахувати візити та натискання на контакти? Без рекламних профілів. Вибір на 180 днів.",
		"Дозволити аналітику",
		"Відхилити аналітику",
		"Налаштування аналітики",
		"Закрити",
	],
};

/** Contact links that are counted, by href prefix. The link target itself is never sent. */
const CONTACT_EVENTS = [
	["mailto:", "contact_email_click"],
	["https://t.me/", "contact_telegram_click"],
	["https://wa.me/", "contact_whatsapp_click"],
] as const;

function readChoice(): Choice | null {
	try {
		const value = JSON.parse(localStorage.getItem(KEY) || "null");
		if (
			value &&
			(value.choice === "granted" || value.choice === "denied") &&
			typeof value.at === "number" &&
			value.at <= Date.now() &&
			Date.now() - value.at < MAX_AGE
		)
			return value.choice;
	} catch {
		/* Storage unavailable: default to no collection. */
	}
	return null;
}

function stopAnalytics() {
	const w = window as AnalyticsWindow;
	w["ga-disable-G-DKW7C84LRB"] = true;
	// Disable before deletion/reload; do not send a denied-consent ping.
	const domains = ["", location.hostname, ".zapleo.com"];
	for (const cookie of document.cookie.split(";")) {
		const name = cookie.trim().split("=")[0];
		if (name !== "_ga" && !name.startsWith("_ga_")) continue;
		for (const domain of domains)
			document.cookie =
				name + "=; Max-Age=0; Path=/" + (domain ? "; Domain=" + domain : "");
	}
}

/** Cookieless page-view and performance beacon; loaded only after consent. */
function loadCloudflareBeacon() {
	const script = document.createElement("script");
	script.id = "zapleo-cf-beacon";
	script.type = "module";
	script.src = "https://static.cloudflareinsights.com/beacon.min.js";
	script.dataset.cfBeacon = JSON.stringify({ token: CF_BEACON_TOKEN });
	document.head.appendChild(script);
}

export function AnalyticsConsent({ locale }: { locale: Locale }) {
	const pathname = usePathname() || "/";
	const text = copy[locale];
	const [choice, setChoice] = useState<Choice | null>(null);
	const [ready, setReady] = useState(false);
	const [open, setOpen] = useState(false);
	// Restrict measurement to the public commercial routes.
	const cleanPath =
		pathname.replace(/^\/(ru|uk)(?=\/|$)/, "").replace(/\/$/, "") || "/";
	const measurable = /^\/(?:revenue-recovery)?$/.test(cleanPath);
	const pageLocation = "https://zapleo.com" + pathname.replace(/\/$/, "") + "/";

	useEffect(() => {
		const saved = readChoice();
		setChoice(saved);
		setOpen(saved === null);
		setReady(true);
		const sync = (event: StorageEvent) => {
			if (
				(event.key === KEY || event.key === null) &&
				readChoice() !== "granted"
			) {
				stopAnalytics();
				location.reload();
			}
		};
		window.addEventListener("storage", sync);
		return () => window.removeEventListener("storage", sync);
	}, []);

	useEffect(() => {
		const w = window as AnalyticsWindow;
		if (
			!ready ||
			choice !== "granted" ||
			!measurable ||
			readChoice() !== "granted"
		) {
			w["ga-disable-G-DKW7C84LRB"] = true;
			lastPage = "";
			return;
		}
		w["ga-disable-G-DKW7C84LRB"] = false;
		if (!initialized) {
			initialized = true;
			w.dataLayer = w.dataLayer || [];
			w.gtag = function () {
				w.dataLayer!.push(arguments);
			};
			w.gtag("consent", "default", {
				analytics_storage: "granted",
				ad_storage: "denied",
				ad_user_data: "denied",
				ad_personalization: "denied",
			});
			w.gtag("js", new Date());
			w.gtag("config", ID, {
				send_page_view: false,
				allow_google_signals: false,
				allow_ad_personalization_signals: false,
				cookie_expires: 15552000,
				cookie_update: false,
				page_location: pageLocation,
				page_referrer: "",
				page_title: cleanPath,
			});
			const script = document.createElement("script");
			script.id = "zapleo-ga4";
			script.async = true;
			script.referrerPolicy = "origin";
			script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
			document.head.appendChild(script);
			loadCloudflareBeacon();
		}
		if (lastPage !== pageLocation) {
			lastPage = pageLocation;
			w.gtag?.("event", "page_view", {
				send_to: ID,
				page_location: pageLocation,
				page_referrer: "",
				page_title: cleanPath,
			});
		}
		const click = (event: MouseEvent) => {
			if (readChoice() !== "granted" || w["ga-disable-G-DKW7C84LRB"]) return;
			const anchor =
				event.target instanceof Element ? event.target.closest("a") : null;
			const href = anchor?.getAttribute("href") ?? "";
			const match = CONTACT_EVENTS.find(([prefix]) => href.startsWith(prefix));
			if (match) {
				w.gtag?.("event", match[1], {
					send_to: ID,
					page_location: pageLocation,
					page_referrer: "",
					page_title: cleanPath,
				});
			}
		};
		document.addEventListener("click", click);
		return () => document.removeEventListener("click", click);
	}, [choice, ready, measurable, pageLocation, cleanPath]);

	useEffect(() => {
		if (choice !== "granted") return;
		let timer: ReturnType<typeof setTimeout>;
		const check = () => {
			clearTimeout(timer);
			if (readChoice() !== "granted") {
				stopAnalytics();
				location.reload();
				return;
			}
			try {
				const saved = JSON.parse(localStorage.getItem(KEY) || "null");
				const remaining = saved.at + MAX_AGE - Date.now();
				timer = setTimeout(check, Math.max(1, Math.min(remaining, 2147483647)));
			} catch {
				stopAnalytics();
				location.reload();
			}
		};
		check();
		window.addEventListener("focus", check);
		document.addEventListener("visibilitychange", check);
		return () => {
			clearTimeout(timer);
			window.removeEventListener("focus", check);
			document.removeEventListener("visibilitychange", check);
		};
	}, [choice]);

	function choose(next: Choice) {
		try {
			localStorage.setItem(
				KEY,
				JSON.stringify({ choice: next, at: Date.now() }),
			);
		} catch {
			stopAnalytics();
			setChoice("denied");
			setOpen(false);
			return;
		}
		if (next === "denied" && initialized) {
			stopAnalytics();
			location.reload();
			return;
		}
		setChoice(next);
		setOpen(false);
	}
	if (!ready) return null;
	return (
		<aside
			aria-label={text[0]}
			className={open ? "consent consent-open" : "consent consent-closed"}
		>
			{open ? (
				<>
					<p>
						{text[1]}{" "}
						<a
							href="https://policies.google.com/privacy"
							target="_blank"
							rel="noopener noreferrer"
						>
							Google Privacy
						</a>{" "}
						·{" "}
						<a
							href="https://www.cloudflare.com/privacypolicy/"
							target="_blank"
							rel="noopener noreferrer"
						>
							Cloudflare Privacy
						</a>
					</p>
					<div className="consent-actions">
						<button type="button" onClick={() => choose("granted")}>
							{text[2]}
						</button>
						<button type="button" onClick={() => choose("denied")}>
							{text[3]}
						</button>
						{choice && (
							<button type="button" onClick={() => setOpen(false)}>
								{text[5]}
							</button>
						)}
					</div>
				</>
			) : (
				<button type="button" onClick={() => setOpen(true)}>
					{text[4]}
				</button>
			)}
		</aside>
	);
}
