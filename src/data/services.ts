import type indexableCases from "@/data/indexable-cases.json";
import { localizePath, type Locale } from "@/data/i18n";

type CaseRoute = keyof typeof indexableCases;
type LocalText = Record<Locale, string>;

type CommercialService = {
  slug: string;
  path: string;
  icon: string;
  title: LocalText;
  description: LocalText;
  projects: readonly CaseRoute[];
};

export const commercialServices = [
  {
    slug: "web-product-development", path: "/capabilities/web-product-development/", icon: "web",
    title: { en: "Business websites", ro: "Creare site-uri web", ru: "Создание сайтов" },
    description: {
      en: "Company websites and catalogues with mobile layouts, content management and enquiry forms.",
      ro: "Site-uri de prezentare și cataloage, cu versiune mobilă, administrarea conținutului și formulare.",
      ru: "Корпоративные сайты и каталоги с мобильной версией, управлением контентом и формами заявок."
    },
    projects: ["/cases/public-platforms/reper-real-estate-website/"]
  },
  {
    slug: "ecommerce-systems", path: "/capabilities/ecommerce-systems/", icon: "commerce",
    title: { en: "Online stores", ro: "Creare magazine online", ru: "Создание интернет-магазинов" },
    description: {
      en: "Product catalogues, baskets and orders, connected to the tools you use for inventory and delivery.",
      ro: "Cataloage, coș și comenzi, conectate la sistemele folosite pentru stocuri și livrare.",
      ru: "Каталог, корзина и заказы с подключением учёта остатков и доставки по задаче магазина."
    },
    projects: ["/cases/commerce-systems/mobila-moldova/"]
  },
  {
    slug: "automate-lead-processing", path: "/solutions/automate-lead-processing/", icon: "lead",
    title: { en: "CRM and sales automation", ro: "Automatizare CRM și vânzări", ru: "Автоматизация продаж в CRM" },
    description: {
      en: "Capture enquiries, assign owners and keep the next action visible to your sales team.",
      ro: "Colectarea cererilor, repartizarea către responsabili și urmărirea următoarei acțiuni.",
      ru: "Сбор заявок, назначение ответственных и контроль следующих действий отдела продаж."
    },
    projects: ["/cases/workflow-systems/sales-tracker/", "/cases/workflow-systems/real-estate-crm/"]
  },
  {
    slug: "build-internal-tools", path: "/solutions/build-internal-tools/", icon: "tools",
    title: { en: "Internal business applications", ro: "Aplicații interne pentru firme", ru: "Внутренние приложения для бизнеса" },
    description: {
      en: "Workspaces for staff who handle records, documents or approvals every day.",
      ro: "Aplicații de lucru pentru echipe care gestionează zilnic date, documente sau aprobări.",
      ru: "Рабочие приложения для сотрудников, которые ведут записи, проверяют документы или согласуют работу."
    },
    projects: ["/cases/content-systems/pdfka-document-studio/", "/cases/content-systems/bella-desktop/", "/cases/figma-design/fido/"]
  },
  {
    slug: "build-data-monitoring-system", path: "/solutions/build-data-monitoring-system/", icon: "monitor",
    title: { en: "Data monitoring and alerts", ro: "Monitorizare date și alerte", ru: "Мониторинг данных и оповещения" },
    description: {
      en: "Track changes, apply thresholds and notify the people who need to respond.",
      ro: "Urmărirea schimbărilor, stabilirea pragurilor și alerte pentru persoanele responsabile.",
      ru: "Отслеживание изменений, проверка порогов и оповещения для сотрудников, которые принимают решения."
    },
    projects: ["/cases/data-to-page/anomaly-ticket/", "/cases/data-to-page/expired-domains-monitor/"]
  },
  {
    slug: "wordpress-api-integrations", path: "/capabilities/wordpress-api-integrations/", icon: "api",
    title: { en: "WordPress plugins and integrations", ro: "Module și integrări WordPress", ru: "Плагины и интеграции WordPress" },
    description: {
      en: "Extend WordPress with editorial tools, custom forms and connections to services your team uses.",
      ro: "Module pentru redacție, formulare personalizate și conexiuni cu serviciile folosite de echipă.",
      ru: "Редакционные инструменты, формы и подключение WordPress к сервисам вашей команды."
    },
    projects: ["/cases/wp-plugins/checontai-content-checker/"]
  },
  {
    slug: "seo-content-infrastructure", path: "/capabilities/seo-content-infrastructure/", icon: "content",
    title: { en: "Technical SEO and multilingual content", ro: "SEO tehnic și conținut multilingv", ru: "Техническое SEO и многоязычные сайты" },
    description: {
      en: "Page structures, language versions and publishing workflows for sites with growing content.",
      ro: "Structura paginilor, versiuni în mai multe limbi și procese de publicare pentru site-uri în creștere.",
      ru: "Структура страниц, языковые версии и редакционный процесс для сайтов с растущим объёмом материалов."
    },
    projects: ["/cases/content-systems/lang-localization/", "/cases/content-systems/moldstud-editorial-release/"]
  },
  {
    slug: "3d", path: "/3d/", icon: "product",
    title: { en: "Interactive 3D development", ro: "Dezvoltare 3D interactivă", ru: "Интерактивная 3D-разработка" },
    description: {
      en: "Interactive product views, training simulations and games that run in the browser.",
      ro: "Prezentări interactive de produse, simulări de instruire și jocuri care rulează în browser.",
      ru: "Интерактивные витрины, тренажёры и игры, которые можно открыть прямо в браузере."
    },
    projects: ["/cases/public-platforms/banki/", "/cases/public-platforms/port07/", "/cases/public-platforms/terra-return/"]
  }
] as const satisfies readonly CommercialService[];

export const servicesCopy = {
  en: { services: "Services", projects: "Projects", request: "Discuss your project", resources: "Resources", examples: "Project examples", service: "Related service", brief: "Tell us what you need", catalogue: "Browse all services", relevant: "See the related service" },
  ro: { services: "Servicii", projects: "Proiecte", request: "Discută proiectul", resources: "Resurse", examples: "Exemple de proiecte", service: "Serviciu asociat", brief: "Spune-ne ce vrei să construiești", catalogue: "Vezi toate serviciile", relevant: "Vezi serviciul asociat" },
  ru: { services: "Услуги", projects: "Проекты", request: "Обсудить проект", resources: "Материалы", examples: "Примеры работ", service: "Связанная услуга", brief: "Расскажите о своей задаче", catalogue: "Все услуги", relevant: "Посмотреть связанную услугу" }
} satisfies Record<Locale, Record<string, string>>;

export function getServiceCatalogueBreadcrumb(locale: Locale, heading: string, site?: URL) {
  const href = locale==="ru" ? "/ru/cases/#directions" : localizePath("/capabilities/", locale);
  const label = servicesCopy[locale].services;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: label, item: new URL(href, site ?? "https://alfarank.com").href },
      { "@type": "ListItem", position: 2, name: heading }
    ]
  };
  return { href, label, structuredData };
}

export function getCommercialService(slug: string): CommercialService | undefined {
  return commercialServices.find((service) => service.slug === slug);
}

export function getProjectService(route: string): CommercialService | undefined {
  return commercialServices.find((service) => (service.projects as readonly string[]).includes(route));
}

const supportingServices: Partial<Record<string, string>> = {
  "/capabilities/ai-automation/": "automate-lead-processing",
  "/capabilities/data-systems-scraping/": "build-data-monitoring-system",
  "/capabilities/video-media-automation/": "seo-content-infrastructure",
  "/solutions/generate-more-content/": "seo-content-infrastructure",
  "/solutions/launch-digital-product/": "build-internal-tools",
  "/solutions/upgrade-existing-website/": "web-product-development",
  "/solutions/scale-seo-infrastructure/": "seo-content-infrastructure",
  "/systems/business-workflow-system/": "automate-lead-processing",
  "/systems/ai-media-production-system/": "seo-content-infrastructure",
  "/systems/content-automation-workflows/": "seo-content-infrastructure",
  "/systems/ecommerce-system/": "ecommerce-systems",
  "/systems/wordpress-tools/": "wordpress-api-integrations",
  "/systems/data-audit-ranking-systems/": "build-data-monitoring-system",
  "/industries/service-businesses/": "web-product-development",
  "/industries/ecommerce/": "ecommerce-systems",
  "/industries/media-content-projects/": "seo-content-infrastructure",
  "/industries/travel/": "build-data-monitoring-system",
  "/industries/local-business/": "web-product-development",
  "/industries/saas-mvp/": "build-internal-tools",
  "/industries/agencies/": "wordpress-api-integrations",
  "/industries/data-heavy-businesses/": "build-data-monitoring-system",
  "/lp/automate-lead-processing/": "automate-lead-processing",
  "/lp/ai-content-workflow/": "seo-content-infrastructure",
  "/lp/ecommerce-feed-system/": "ecommerce-systems",
  "/lp/wordpress-crm-integration/": "wordpress-api-integrations",
  "/3d/furniture/": "3d"
};

export function getSupportingService(route: string) {
  return getCommercialService(supportingServices[route] ?? "");
}

export const serviceGuides: Partial<Record<string, { path: string; title: LocalText }>> = {
  "automate-lead-processing": {
    path: "/lp/automate-lead-processing/",
    title: { en: "Routing new enquiries", ro: "Repartizarea solicitărilor noi", ru: "Приём и распределение новых заявок" }
  },
  "seo-content-infrastructure": {
    path: "/lp/ai-content-workflow/",
    title: { en: "Automating an editorial workflow", ro: "Automatizarea procesului editorial", ru: "Автоматизация редакционного процесса" }
  },
  "ecommerce-systems": {
    path: "/lp/ecommerce-feed-system/",
    title: { en: "Synchronising product data and feeds", ro: "Sincronizarea datelor despre produse", ru: "Синхронизация товарных данных и фидов" }
  },
  "wordpress-api-integrations": {
    path: "/lp/wordpress-crm-integration/",
    title: { en: "Connecting WordPress forms to a CRM", ro: "Conectarea formularelor WordPress la CRM", ru: "Подключение форм WordPress к CRM" }
  }
};
