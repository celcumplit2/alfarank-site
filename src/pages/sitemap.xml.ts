import programPages from "@/data/program-pages.json";
import { allBaseRoutes, alternatePaths, allLocalizedRoutes } from "@/data/i18n";

import indexableCases from "@/data/indexable-cases.json";

const indexableCaseRoutes = new Set(Object.keys(indexableCases));
const baseUrl = "https://alfarank.com";
const excludedSitemapRoutes = new Set([
  "/start-project/thank-you/",
  "/ro/start-project/thank-you/",
  "/ru/start-project/thank-you/"
]);

const isCuratedPublicRoute = (route: string) => {
  const baseRoute = route.replace(/^\/(ro|ru)(?=\/)/, "");
  return indexableCaseRoutes.has(baseRoute) || !/^\/cases\/[^/]+\/[^/]+\/$/.test(baseRoute);
};

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const localizedRouteXml = () => {
  const routes = allLocalizedRoutes().filter(
    (route) => !excludedSitemapRoutes.has(route) && isCuratedPublicRoute(route)
  );
  return routes
    .map(
      (route) => {
        const baseRoute = allBaseRoutes().find((candidate) => alternatePaths(candidate).some((entry) => entry.href === route)) ?? route;
        const alternates = alternatePaths(baseRoute)
          .map((entry) => `    <xhtml:link rel="alternate" hreflang="${entry.locale}" href="${baseUrl}${entry.href}" />`)
          .join("\n");

        return `  <url>
    <loc>${baseUrl}${route}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${baseUrl}${baseRoute}" />
  </url>`;
      }
    )
    .join("\n");
};

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${localizedRouteXml()}
${programPages.map(({href}) => `  <url><loc>${baseUrl}${href}</loc></url>`).join("\n")}
</urlset>
`;

  return new Response(xml, {
    headers: {
      "content-type": "application/xml; charset=utf-8"
    }
  });
}
