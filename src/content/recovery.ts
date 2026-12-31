import type { Locale } from "@/i18n/config";

type RecoveryCopy = {
	service: {
		eyebrow: string;
		title: string;
		intro: string;
		fitTitle: string;
		fitBody: string;
		fit: readonly string[];
		leaksTitle: string;
		leaks: readonly { title: string; body: string }[];
		deliverTitle: string;
		deliver: readonly { title: string; body: string }[];
		processTitle: string;
		process: readonly { title: string; body: string }[];
		proofTitle: string;
		proofBody: string;
		termsTitle: string;
		terms: readonly string[];
		fee: string;
		feeNote: string;
		cta: string;
		ctaNote: string;
		emailSubject: string;
		emailBody: string;
	};
};

export const RECOVERY_COPY = {
	en: {
		service: {
			eyebrow: "Revenue recovery sprint · 20 business days",
			title: "Find the sales your current funnel is missing.",
			intro:
				"I examine one inbound path from source to CRM, first response, calls and handoff. You receive a measured diagnosis and a buildable first fix, based on your own data.",
			fitTitle: "Who this is for",
			fitBody:
				"Teams already buying or generating leads, with enough history to diagnose a pattern.",
			fit: [
				"Roughly 100+ inbound leads a month",
				"A CRM plus message or call history",
				"An owner or sales lead who can explain deal value and grant lawful access",
			],
			leaksTitle: "What we look for",
			leaks: [
				{
					title: "Slow or missing first response",
					body: "How long real people waited, and which leads got no useful reply.",
				},
				{
					title: "Calls and handoffs that died",
					body: "Missed calls, unanswered callbacks and leads passed between people without ownership.",
				},
				{
					title: "Marketing without a joined outcome",
					body: "Where campaign source disappears before the sale, so spend cannot be compared with results.",
				},
			],
			deliverTitle: "What you receive",
			deliver: [
				{
					title: "A loss map",
					body: "Counts and examples for each break in the funnel, with a clear data-quality note.",
				},
				{
					title: "An opportunity model",
					body: "A range, not an invented revenue promise: assumptions, deal economics and what would change the result.",
				},
				{
					title: "A first-fix blueprint",
					body: "Prioritized actions, owner, effort, cost and an implementation specification for one pilot.",
				},
			],
			processTitle: "The twenty-business-day sequence",
			process: [
				{
					title: "01 · Scope and access",
					body: "Agree one funnel and one primary channel. Review exports and remove data we do not need.",
				},
				{
					title: "02 · Reconstruct and test",
					body: "Follow a sample of leads across the systems, quantify the gaps and validate findings with your team.",
				},
				{
					title: "03 · Decide what to fix",
					body: "Review the numbers together. Leave with an ordered plan and a demonstration on sanitized examples.",
				},
			],
			proofTitle: "Why I can do this",
			proofBody:
				"For a service business I traced enquiries from ads to the CRM, reviewed calls and measured response times for messages that received a reply. On one sample of 1,315 records, links alone identified the ad for 45.2%. Adding image matching identified it for 93.6%. This comparison measured attribution coverage. It did not measure sales growth.",
			termsTitle: "A bounded engagement",
			terms: [
				"One funnel, one CRM, one primary messaging or call channel, up to 30 days of history.",
				"Requires usable exports and a responsible person to answer operational questions.",
				"This sprint diagnoses and specifies a pilot. Production integration, ongoing operation and guaranteed revenue are outside its scope.",
			],
			fee: "$10,000 fixed project fee",
			feeNote:
				"$5,000 to start, $5,000 after the agreed deliverables are reviewed. Final scope is written down before payment.",
			cta: "Ask for a fit call",
			ctaNote:
				"Email me your company, monthly lead volume, CRM and the gap you suspect. If this service is not a fit, I will say so.",
			emailSubject: "Revenue recovery sprint — fit call",
			emailBody:
				"Company:\nMonthly inbound leads:\nCRM and main channel:\nWhat seems to be going wrong:\nYour time zone:",
		},
	},
	uk: {
		service: {
			eyebrow: "Діагностика втрат · 20 робочих днів",
			title: "Знайдіть продажі, які губить ваша поточна воронка.",
			intro:
				"Я перевіряю один шлях ліда від джерела до CRM, першої відповіді, дзвінків і передачі менеджеру. Ви отримуєте виміряну проблему та план першого виправлення.",
			fitTitle: "Кому це підходить",
			fitBody:
				"Командам, які вже залучають лідів і мають достатньо історії для аналізу.",
			fit: [
				"Приблизно 100+ вхідних лідів на місяць",
				"CRM та історія повідомлень або дзвінків",
				"Власник чи керівник продажів, який знає цінність угоди та надасть законний доступ",
			],
			leaksTitle: "Що перевіряємо",
			leaks: [
				{
					title: "Повільна або відсутня відповідь",
					body: "Скільки чекали люди та хто так і не отримав змістовної відповіді.",
				},
				{
					title: "Зірвані дзвінки й передачі",
					body: "Пропущені дзвінки, повернення без відповіді та заявки без відповідального.",
				},
				{
					title: "Реклама без зв’язку з продажем",
					body: "Де губиться джерело кампанії й чому витрати не зіставити з результатом.",
				},
			],
			deliverTitle: "Що ви отримуєте",
			deliver: [
				{
					title: "Карту втрат",
					body: "Кількість і приклади збоїв, а також застереження щодо якості даних.",
				},
				{
					title: "Модель можливостей",
					body: "Діапазон із припущеннями та економікою угоди замість вигаданої обіцянки доходу.",
				},
				{
					title: "План першого виправлення",
					body: "Пріоритети, відповідальні, зусилля, вартість і технічне завдання для пілота.",
				},
			],
			processTitle: "Як проходять двадцять робочих днів",
			process: [
				{
					title: "01 · Межі й доступ",
					body: "Погоджуємо одну воронку й основний канал. Перевіряємо експорт і прибираємо зайві дані.",
				},
				{
					title: "02 · Відновлення шляху",
					body: "Проходимо вибірку лідів через системи, рахуємо втрати й звіряємо висновки з командою.",
				},
				{
					title: "03 · Рішення",
					body: "Разом переглядаємо цифри. Ви отримуєте план і демонстрацію на знеособлених прикладах.",
				},
			],
			proofTitle: "Мій досвід",
			proofBody:
				"У сервісній компанії я перевірив шлях від реклами до CRM, проаналізував дзвінки й виміряв час очікування для повідомлень, на які надійшла відповідь. На одній вибірці з 1 315 записів вдалося визначити джерело для 45,2% за посиланням і для 93,6% за посиланням і зображенням. Це частка записів із відомим джерелом. Зростання виторгу тут не вимірювали.",
			termsTitle: "Чіткі межі",
			terms: [
				"Одна воронка, одна CRM, один основний канал, до 30 днів історії.",
				"Потрібні придатні експорти й людина, яка відповість на питання про процес.",
				"Повноцінне впровадження, подальша підтримка та гарантія доходу не входять у діагностику.",
			],
			fee: "Фіксована вартість — $10 000",
			feeNote:
				"$5 000 на старті й $5 000 після перегляду погоджених результатів. Обсяг роботи фіксуємо до оплати.",
			cta: "Обговорити відповідність задачі",
			ctaNote:
				"Напишіть назву компанії, кількість лідів, CRM і підозрювану проблему. Якщо формат не підійде, скажу прямо.",
			emailSubject: "Діагностика втрат лідів — розмова",
			emailBody:
				"Компанія:\nВхідних лідів на місяць:\nCRM та основний канал:\nЩо, на вашу думку, не працює:\nЧасовий пояс:",
		},
	},
	ru: {
		service: {
			eyebrow: "Диагностика потерь · 20 рабочих дней",
			title: "Найдите продажи, которые теряет ваша текущая воронка.",
			intro:
				"Я проверяю один путь лида от источника до CRM, первого ответа, звонков и передачи менеджеру. Вы получаете измеренную проблему и план первого исправления.",
			fitTitle: "Кому подходит",
			fitBody:
				"Командам, которые уже получают лидов и накопили достаточно истории для анализа.",
			fit: [
				"Примерно 100+ входящих лидов в месяц",
				"CRM и история сообщений или звонков",
				"Владелец или руководитель продаж, который знает экономику сделки и может дать законный доступ",
			],
			leaksTitle: "Что проверяем",
			leaks: [
				{
					title: "Медленный или пропущенный ответ",
					body: "Сколько ждали люди и кто так и не получил полезного ответа.",
				},
				{
					title: "Сорванные звонки и передачи",
					body: "Пропущенные звонки, неудачные перезвоны и заявки без ответственного.",
				},
				{
					title: "Реклама без связи с продажей",
					body: "Где теряется источник кампании и почему расходы не сопоставить с результатом.",
				},
			],
			deliverTitle: "Что вы получаете",
			deliver: [
				{
					title: "Карту потерь",
					body: "Количество и примеры сбоев, а также оговорку о качестве данных.",
				},
				{
					title: "Модель возможностей",
					body: "Диапазон с допущениями и экономикой сделки вместо выдуманного обещания выручки.",
				},
				{
					title: "План первого исправления",
					body: "Приоритеты, ответственные, усилия, стоимость и техническое задание для пилота.",
				},
			],
			processTitle: "Как проходят двадцать рабочих дней",
			process: [
				{
					title: "01 · Границы и доступ",
					body: "Согласуем одну воронку и основной канал. Проверяем выгрузку и убираем лишние данные.",
				},
				{
					title: "02 · Восстановление пути",
					body: "Проходим выборку лидов по системам, считаем потери и сверяем выводы с командой.",
				},
				{
					title: "03 · Решение",
					body: "Вместе разбираем цифры. Вы получаете план и демонстрацию на обезличенных примерах.",
				},
			],
			proofTitle: "Мой опыт",
			proofBody:
				"В сервисной компании я проверил путь от рекламы до CRM, разобрал звонки и измерил время ожидания для сообщений, получивших ответ. На одной выборке из 1 315 записей удалось установить источник для 45,2% по ссылке и для 93,6% по ссылке и изображению. Это доля записей с известным источником. Рост выручки в этом сравнении не измерялся.",
			termsTitle: "Чёткие границы",
			terms: [
				"Одна воронка, одна CRM, один основной канал, до 30 дней истории.",
				"Нужны пригодные выгрузки и человек, который ответит на вопросы о процессе.",
				"Полное внедрение, дальнейшая поддержка и гарантия выручки не входят в диагностику.",
			],
			fee: "Фиксированная стоимость — $10 000",
			feeNote:
				"$5 000 на старте и $5 000 после рассмотрения согласованных результатов. Объём работы закрепляем до оплаты.",
			cta: "Обсудить задачу",
			ctaNote:
				"Напишите название компании, количество лидов, CRM и предполагаемую проблему. Если формат не подойдёт, скажу прямо.",
			emailSubject: "Диагностика потерь лидов — разговор",
			emailBody:
				"Компания:\nВходящих лидов в месяц:\nCRM и основной канал:\nЧто, по вашему мнению, не работает:\nЧасовой пояс:",
		},
	},
} satisfies Record<Locale, RecoveryCopy>;
