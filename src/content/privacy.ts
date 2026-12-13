import type { Locale } from "@/i18n/config";
import { EMAIL } from "./contacts";

type Section = { title: string; body: readonly string[] };

export type PrivacyCopy = {
	title: string;
	description: string;
	updated: string;
	link: string;
	sections: readonly Section[];
};

const PERMISSIONS_URL = "myaccount.google.com/permissions";

export const PRIVACY_COPY: Record<Locale, PrivacyCopy> = {
	en: {
		title: "Privacy Policy",
		description:
			"How zapleo.com and the personal assistant app “vera” handle data, including Google user data.",
		updated: "Last updated: 13 December 2026",
		link: "Privacy",
		sections: [
			{
				title: "Who is responsible",
				body: [
					"Dmitriy Zaporozhets runs zapleo.com and “vera”, a personal assistant used only by its owner to read their own Gmail mailboxes.",
				],
			},
			{
				title: "What Google data vera reads",
				body: [
					"With read-only access (scope gmail.readonly), vera reads the messages in the owner's own Gmail accounts: sender, recipients, subject, date and message text. It also reads the account's email address. It does not send, change or delete mail.",
				],
			},
			{
				title: "Why",
				body: [
					"Only to build the owner's personal archive, search it and answer the owner's questions about it.",
				],
			},
			{
				title: "Where it is stored and who can see it",
				body: [
					"The data is kept on a private server operated by the owner. Only the owner and tools the owner has authorised can access it. Google access tokens are stored encrypted.",
				],
			},
			{
				title: "Sharing",
				body: [
					"Message text is sent to third-party AI model providers through their APIs, only to classify, index and search the archive and to answer the owner's questions. Data also resides with the server hosting provider.",
					"Google user data is not sold, not used for advertising and not transferred to anyone else, unless the law requires it.",
				],
			},
			{
				title: "Google API Limited Use",
				body: [
					"vera's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
				],
			},
			{
				title: "Revoking access and deletion",
				body: [
					`Access can be revoked at any time at ${PERMISSIONS_URL}. Revoking stops further reading. Data already copied is kept until the owner deletes it.`,
				],
			},
			{
				title: "Website visitors",
				body: [
					"Google Analytics and Cloudflare Web Analytics load only if you allow analytics in the banner. If you write to us, we use your message only to reply.",
				],
			},
			{ title: "Contact", body: [EMAIL] },
		],
	},
	ru: {
		title: "Политика конфиденциальности",
		description:
			"Как zapleo.com и личный ассистент «vera» обращаются с данными, включая данные Google.",
		updated: "Обновлено: 13 декабря 2026",
		link: "Конфиденциальность",
		sections: [
			{
				title: "Кто отвечает за данные",
				body: [
					"Дмитрий Запорожец ведёт zapleo.com и «vera» — личного ассистента, которым пользуется только его владелец для чтения собственных ящиков Gmail.",
				],
			},
			{
				title: "Какие данные Google читает vera",
				body: [
					"С доступом только на чтение (gmail.readonly) vera читает письма в собственных ящиках Gmail владельца: отправителя, получателей, тему, дату и текст. Также читается адрес аккаунта. Письма не отправляются, не изменяются и не удаляются.",
				],
			},
			{
				title: "Зачем",
				body: [
					"Только для личного архива владельца, поиска по нему и ответов на вопросы владельца.",
				],
			},
			{
				title: "Где хранится и у кого есть доступ",
				body: [
					"Данные хранятся на частном сервере под управлением владельца. Доступ есть только у владельца и у инструментов, которым он его разрешил. Токены доступа Google хранятся в зашифрованном виде.",
				],
			},
			{
				title: "Передача данных",
				body: [
					"Текст писем передаётся сторонним поставщикам ИИ-моделей через их API — только чтобы разбирать, индексировать и искать по архиву и отвечать на вопросы владельца. Данные также находятся у хостинг-провайдера сервера.",
					"Данные Google не продаются, не используются для рекламы и никому больше не передаются, если этого не требует закон.",
				],
			},
			{
				title: "Google API Limited Use",
				body: [
					"Использование и передача информации, полученной через Google API, соответствуют Google API Services User Data Policy, включая требования Limited Use.",
				],
			},
			{
				title: "Отзыв доступа и удаление",
				body: [
					`Доступ можно отозвать в любой момент на ${PERMISSIONS_URL}. После этого новые письма не читаются. Уже скопированные данные хранятся, пока владелец их не удалит.`,
				],
			},
			{
				title: "Посетители сайта",
				body: [
					"Google Analytics и Cloudflare Web Analytics загружаются, только если вы разрешили аналитику в баннере. Если вы нам пишете, письмо используется только для ответа.",
				],
			},
			{ title: "Контакт", body: [EMAIL] },
		],
	},
	uk: {
		title: "Політика конфіденційності",
		description:
			"Як zapleo.com та особистий асистент «vera» поводяться з даними, зокрема даними Google.",
		updated: "Оновлено: 13 грудня 2026",
		link: "Конфіденційність",
		sections: [
			{
				title: "Хто відповідає за дані",
				body: [
					"Дмитро Запорожець веде zapleo.com та «vera» — особистого асистента, яким користується лише його власник для читання власних скриньок Gmail.",
				],
			},
			{
				title: "Які дані Google читає vera",
				body: [
					"З доступом лише на читання (gmail.readonly) vera читає листи у власних скриньках Gmail власника: відправника, одержувачів, тему, дату й текст. Також читається адреса акаунта. Листи не надсилаються, не змінюються й не видаляються.",
				],
			},
			{
				title: "Навіщо",
				body: [
					"Лише для особистого архіву власника, пошуку в ньому та відповідей на запитання власника.",
				],
			},
			{
				title: "Де зберігається і хто має доступ",
				body: [
					"Дані зберігаються на приватному сервері під керуванням власника. Доступ мають лише власник та інструменти, яким він його дозволив. Токени доступу Google зберігаються зашифрованими.",
				],
			},
			{
				title: "Передавання даних",
				body: [
					"Текст листів передається стороннім постачальникам ШІ-моделей через їхні API — лише щоб розбирати, індексувати й шукати в архіві та відповідати на запитання власника. Дані також перебувають у хостинг-провайдера сервера.",
					"Дані Google не продаються, не використовуються для реклами й нікому іншому не передаються, якщо цього не вимагає закон.",
				],
			},
			{
				title: "Google API Limited Use",
				body: [
					"Використання та передавання інформації, отриманої через Google API, відповідають Google API Services User Data Policy, зокрема вимогам Limited Use.",
				],
			},
			{
				title: "Відкликання доступу та видалення",
				body: [
					`Доступ можна відкликати будь-коли на ${PERMISSIONS_URL}. Після цього нові листи не читаються. Уже скопійовані дані зберігаються, доки власник їх не видалить.`,
				],
			},
			{
				title: "Відвідувачі сайту",
				body: [
					"Google Analytics та Cloudflare Web Analytics завантажуються, лише якщо ви дозволили аналітику в банері. Якщо ви нам пишете, лист використовується лише для відповіді.",
				],
			},
			{ title: "Контакт", body: [EMAIL] },
		],
	},
};
