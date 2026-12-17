import type { Locale } from "@/data/i18n";
import { getPriorityServiceSeo } from "@/data/priority-service-seo";

type LocalizedCopy = Record<Locale, readonly [heading: string, description: string]>;

const serviceCopy: Partial<Record<string, LocalizedCopy>> = {
  "ai-automation": {
    en: ["AI automation for business workflows", "Connect AI classification, enrichment and drafting to the tools your team already uses, with clear approval steps and action rules."],
    ro: ["Automatizarea proceselor cu inteligență artificială", "Conectăm clasificarea, completarea datelor și redactarea asistată la instrumentele echipei, cu reguli de acțiune și pași de aprobare."],
    ru: ["Автоматизация рабочих процессов с ИИ", "Подключаем классификацию, обогащение данных и подготовку черновиков к рабочим инструментам команды. Настраиваем правила действий и этапы проверки."]
  },
  "seo-content-infrastructure": {
    en: ["Technical SEO audits and implementation", "Audit and fix indexing, internal links and language versions. Get an implementation plan for catalogues, multilingual sites and page templates."],
    ro: ["Audit SEO tehnic și implementare", "Audităm indexarea, legăturile interne și versiunile lingvistice. Pregătim și implementăm corecțiile pentru cataloage, șabloane și site-uri multilingve."],
    ru: ["Техническое SEO: аудит и исправления", "Проверяем индексацию, внутренние ссылки и языковые версии. Готовим и внедряем исправления для каталогов, шаблонов и многоязычных сайтов."]
  },
  "data-systems-scraping": {
    en: ["Web data extraction and processing systems", "Collect data from websites and APIs, validate and normalize records, and deliver structured outputs to databases or business tools."],
    ro: ["Colectarea și prelucrarea datelor de pe web", "Colectăm date din site-uri și API-uri, verificăm și normalizăm înregistrările, apoi le transmitem către baze de date sau aplicații interne."],
    ru: ["Сбор и обработка данных с сайтов и API", "Разрабатываем системы сбора данных с сайтов и API. Проверяем и нормализуем записи, передаём структурированные данные в базы и рабочие приложения."]
  },
  "video-media-automation": {
    en: ["Video and media production automation", "Connect briefs, source assets, variant generation, editorial review and exports for repeatable video and media production."],
    ro: ["Automatizarea producției video și media", "Punem briefurile, materialele sursă, generarea variantelor, verificarea editorială și exportul într-un proces de producție repetabil."],
    ru: ["Автоматизация производства видео и медиаматериалов", "Связываем брифы, исходники, выпуск вариантов, редакторскую проверку и экспорт в повторяемый процесс производства видео и медиа."]
  },
  "wordpress-api-integrations": {
    en: ["WordPress plugin development and API integration", "Build custom WordPress plugins, connect external APIs, and link content administration with forms, CRM and publishing workflows."],
    ro: ["Dezvoltare de module WordPress și integrări API", "Dezvoltăm module WordPress personalizate, conectăm API-uri externe și legăm administrarea conținutului de formulare, CRM și publicare."],
    ru: ["Разработка плагинов WordPress и интеграция с API", "Разрабатываем плагины WordPress, подключаем внешние API и связываем управление контентом с формами, CRM и публикацией."]
  },
  "generate-more-content": {
    en: ["Editorial workflow automation", "Increase publishing capacity with structured briefs, assisted drafting, human review and a repeatable handoff to your CMS."],
    ro: ["Automatizarea fluxurilor editoriale", "Creștem capacitatea de publicare prin briefuri structurate, redactare asistată, verificare editorială și predare controlată în CMS."],
    ru: ["Автоматизация редакционных процессов", "Помогаем выпускать больше материалов: собираем брифы, подготовку черновиков, редакторскую проверку и передачу в CMS в один процесс."]
  },
  "build-internal-tools": {
    en: ["Custom internal tools and business applications", "Replace scattered spreadsheets and manual handoffs with a business application built around your records, roles and daily tasks."],
    ro: ["Dezvoltare de aplicații interne pentru firme", "Înlocuim fișierele de calcul dispersate și transferurile manuale cu o aplicație construită în jurul datelor, rolurilor și sarcinilor echipei."],
    ru: ["Разработка внутренних приложений для бизнеса", "Переносим работу из разрозненных таблиц в приложение под данные компании, роли сотрудников и задачи, которые они выполняют каждый день."]
  },
  "launch-digital-product": {
    en: ["MVP development for digital products", "Define and build the first usable version of a web application, portal or platform, with a clear user journey and the integrations it needs."],
    ro: ["Dezvoltare MVP pentru produse digitale", "Definim și construim prima versiune utilizabilă a unei aplicații, a unui portal sau a unei platforme, cu un parcurs clar și integrările necesare."],
    ru: ["Разработка MVP цифрового продукта", "Определяем и создаём первую рабочую версию приложения, портала или платформы с понятным пользовательским сценарием и нужными интеграциями."]
  },
  "upgrade-existing-website": {
    en: ["Website redesign and modernization", "Improve an existing site's structure, mobile experience, performance and integrations. Plan the transition around its current content and URLs."],
    ro: ["Modernizarea și refacerea unui site existent", "Îmbunătățim structura, versiunea mobilă, viteza și integrările, cu un plan de tranziție care ține cont de conținutul și adresele existente."],
    ru: ["Модернизация и редизайн существующего сайта", "Улучшаем структуру, мобильную версию, скорость и интеграции. Планируем переход с учётом действующих страниц и адресов."]
  },
  "build-data-monitoring-system": {
    en: ["Data monitoring systems and alerts", "Track changes in prices, availability, catalogues or other data. Check unusual results and notify the people who need to act."],
    ro: ["Sisteme de monitorizare a datelor și alerte", "Urmărim modificări de prețuri, disponibilitate și cataloage, verificăm rezultatele neobișnuite și transmitem alerte celor care trebuie să intervină."],
    ru: ["Разработка систем мониторинга и оповещений", "Настраиваем отслеживание цен, наличия, каталогов и других данных. Проверяем аномалии и отправляем уведомления сотрудникам, которые принимают решения."]
  },
  "scale-seo-infrastructure": {
    en: ["SEO migration planning for large catalogues", "Plan how a growing site handles categories, filters and new page groups. Control indexing, internal links and URL changes before rollout."],
    ro: ["Planificarea migrării SEO pentru cataloage mari", "Planificăm structura categoriilor, filtrelor și paginilor noi. Verificăm indexarea, legăturile interne și schimbările de adrese înainte de lansare."],
    ru: ["SEO при переносе крупных каталогов", "Планируем категории, фильтры и новые группы страниц. Проверяем индексацию, внутренние ссылки и изменения URL перед запуском."]
  }
};

export function getServiceIntent(slug: string, locale: Locale) {
  const priority = getPriorityServiceSeo(slug, locale);
  if (priority) return priority;

  const copy = serviceCopy[slug]?.[locale];
  if (!copy) return undefined;

  const [heading, description] = copy;
  return {
    heading,
    title: heading,
    description,
    summary: description,
    intro: undefined,
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: heading,
      description,
      provider: { "@type": "Organization", name: "AlfaRank", url: "https://alfarank.com/" }
    }
  };
}
