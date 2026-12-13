import type indexableCases from "@/data/indexable-cases.json";
import { localizePath } from "@/data/i18n";
import type { Locale } from "@/data/i18n";

type CaseRoute = keyof typeof indexableCases;

const serviceCases = {
  "web-product-development": {
    path: "/capabilities/web-product-development/",
    label: { en: "Business website development", ro: "Creare site-uri web pentru firme", ru: "Создание сайтов для бизнеса" },
    projects: ["/cases/public-platforms/reper-real-estate-website/", "/cases/figma-design/fido/"]
  },
  "ecommerce-systems": {
    path: "/capabilities/ecommerce-systems/",
    label: { en: "Online store development", ro: "Creare magazine online", ru: "Разработка интернет-магазинов" },
    projects: ["/cases/commerce-systems/mobila-moldova/"]
  },
  "automate-lead-processing": {
    path: "/solutions/automate-lead-processing/",
    label: { en: "CRM and lead automation", ro: "Automatizarea cererilor în CRM", ru: "Автоматизация заявок в CRM" },
    projects: ["/cases/workflow-systems/sales-tracker/", "/cases/workflow-systems/real-estate-crm/"]
  },
  "build-internal-tools": {
    path: "/solutions/build-internal-tools/",
    label: { en: "Custom internal tools", ro: "Dezvoltare de aplicații interne", ru: "Разработка внутренних инструментов" },
    projects: ["/cases/content-systems/pdfka-document-studio/", "/cases/content-systems/bella-desktop/"]
  },
  "build-data-monitoring-system": {
    path: "/solutions/build-data-monitoring-system/",
    label: { en: "Data monitoring and alerts", ro: "Sisteme de monitorizare și alerte", ru: "Разработка систем мониторинга и оповещений" },
    projects: ["/cases/data-to-page/anomaly-ticket/", "/cases/data-to-page/expired-domains-monitor/"]
  },
  "wordpress-api-integrations": {
    path: "/capabilities/wordpress-api-integrations/",
    label: { en: "WordPress plugin development and integrations", ro: "Dezvoltare de module și integrări WordPress", ru: "Разработка плагинов и интеграций WordPress" },
    projects: ["/cases/wp-plugins/checontai-content-checker/"]
  },
  "seo-content-infrastructure": {
    path: "/capabilities/seo-content-infrastructure/",
    label: { en: "Multilingual content infrastructure", ro: "Infrastructură de conținut multilingv", ru: "Многоязычная контент-инфраструктура" },
    projects: ["/cases/content-systems/lang-localization/"]
  },
  "generate-more-content": {
    path: "/solutions/generate-more-content/",
    label: { en: "Editorial workflow automation", ro: "Automatizarea fluxurilor editoriale", ru: "Автоматизация редакционных процессов" },
    projects: ["/cases/content-systems/moldstud-editorial-release/"]
  },
  "3d": {
    path: "/3d/",
    label: { en: "Interactive 3D development", ro: "Dezvoltare 3D interactivă", ru: "Интерактивная 3D-разработка" },
    projects: ["/cases/public-platforms/banki/", "/cases/public-platforms/port07/", "/cases/public-platforms/terra-return/"]
  }
} satisfies Record<string, { path: string; label: Record<Locale, string>; projects: CaseRoute[] }>;

type ServiceSlug = keyof typeof serviceCases;

export const serviceProjectHeading = { en: "Project examples", ro: "Exemple de proiecte", ru: "Примеры проектов" };

export function getServiceCaseRoutes(slug: string): readonly CaseRoute[] {
  return serviceCases[slug as ServiceSlug]?.projects ?? [];
}

export function getCaseService(route: string, locale: Locale) {
  const service = Object.values(serviceCases).find((entry) => entry.projects.some((project) => project === route));
  return service && { href: localizePath(service.path, locale), label: service.label[locale] };
}
