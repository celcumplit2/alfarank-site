import type { Locale } from "@/data/i18n";

const projectNames: Readonly<Partial<Record<string, string>>> = {
  "web-product-development": "REPER",
  "ecommerce-systems": "Mobila Moldova",
  "automate-lead-processing": "Sales Tracker",
  "build-internal-tools": "PDFKA",
  "build-data-monitoring-system": "Anomaly Ticket",
  "wordpress-api-integrations": "ChecontAI",
  "seo-content-infrastructure": "LANG",
  "3d": "Port 07"
};

const projectLabel = { en: "Example", ro: "Exemplu", ru: "Пример" } satisfies Record<Locale, string>;

export function getServiceShareCard(slug: string, locale: Locale, title: string) {
  const project = projectNames[slug];
  if (!project) return undefined;

  return {
    image: `/images/social/services/${slug}-${locale}.jpg`,
    imageMeta: {
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: `${title}. ${projectLabel[locale]} — ${project}.`
    }
  };
}
