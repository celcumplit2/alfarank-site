import indexableCases from "@/data/indexable-cases.json";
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
