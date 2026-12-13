import { readFile } from "node:fs/promises";

const args = process.argv.slice(2);

function argValue(name, fallback = "") {
  const index = args.indexOf(name);
  if (index >= 0 && args[index + 1]) return args[index + 1];
  const inline = args.find((arg) => arg.startsWith(`${name}=`));
  return inline ? inline.slice(name.length + 1) : fallback;
}

const baseUrl = argValue("--base-url", "https://alfarank.com").replace(/\/$/, "");
const failures = [];
const passed = [];

function check(label, condition, detail = label) {
  if (condition) passed.push(label);
  else failures.push(detail);
}

async function fetchCritical(pathname, options = {}) {
  const { allowPartial = false, headers = {}, ...fetchOptions } = options;
  const response = await fetch(`${baseUrl}${pathname}`, {
    redirect: "manual",
    headers: {
      "cache-control": "no-cache",
      "user-agent": "AlfaRank-Production-QA/1.0",
      ...headers
    },
    ...fetchOptions
  });
  const acceptedStatus = response.status === 200 || (allowPartial && response.status === 206);
  check(`${pathname} returns a successful response`, acceptedStatus, `${pathname} returned HTTP ${response.status}.`);
  check(`${pathname} does not redirect`, response.status < 300, `${pathname} redirects to ${response.headers.get("location") || "unknown"}.`);
  return response;
}

for (const localePath of ["", "/ro", "/ru"]) {
  const pathname = `${localePath}/alfa-pulse/`;
  const response = await fetchCritical(pathname);
  const html = await response.text();
  const title = html.match(/<title>(.*?)<\/title>/i)?.[1] || "";
  check(`${pathname} is Alfa Pulse`, title.includes("ALFA Pulse"), `${pathname} fell back to the home page (title: ${title || "missing"}).`);

  const homePath = `${localePath}/`;
  const homeResponse = await fetchCritical(homePath);
  const homeHtml = await homeResponse.text();
  check(
    `${homePath} links to Alfa Pulse`,
    homeHtml.includes(`href="${pathname}"`),
    `${homePath} does not provide a crawlable link to ${pathname}.`
  );
}

for (const locale of ["en", "ro", "ru"]) {
  const pathname = `/offers/alfa-pulse/alfa-pulse-offer-${locale}.pdf`;
  const response = await fetchCritical(pathname, { allowPartial: true, headers: { range: "bytes=0-4" } });
  const contentType = response.headers.get("content-type") || "";
  const bytes = new Uint8Array(await response.arrayBuffer());
  const signature = String.fromCharCode(...bytes.slice(0, 5));
  check(`${pathname} has PDF content type`, contentType.startsWith("application/pdf"), `${pathname} returned ${contentType || "no content type"}.`);
  check(`${pathname} has PDF signature`, signature === "%PDF-", `${pathname} does not start with a PDF signature.`);
}

for (const slug of ["automate-lead-processing", "ai-content-workflow", "ecommerce-feed-system", "wordpress-crm-integration"]) {
  const pathname = `/lp/${slug}/`;
  const response = await fetchCritical(pathname);
  const html = await response.text();
  check(`${pathname} is a landing offer`, html.includes(`landing_offer`) && !html.includes("Digital systems that connect, automate, and perform."), `${pathname} fell back to the home page.`);
}

for (const pathname of [
  "/essential-pixel-search-tool-for-android-users/",
  "/fortnite-chapter-7-season-1-new-features-updates/",
  "/digital-marketing-manager-opportunity-at-the-orchard/"
]) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    redirect: "manual",
    headers: {
      "cache-control": "no-cache",
      "user-agent": "AlfaRank-Production-QA/1.0"
    }
  });
  check(`${pathname} is permanently removed`, response.status === 410, `${pathname} returned HTTP ${response.status} instead of 410.`);
  check(
    `${pathname} blocks indexing`,
    (response.headers.get("x-robots-tag") || "").includes("noindex"),
    `${pathname} is missing the X-Robots-Tag noindex directive.`
  );
}

{
  const response = await fetchCritical("/sitemap.xml");
  const xml = await response.text();
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const approvedCases = JSON.parse(await readFile(new URL("../src/data/indexable-cases.json", import.meta.url), "utf8"));
  const approvedCasePaths = new Set(Object.keys(approvedCases).flatMap((route) => [route, "/ro" + route, "/ru" + route]));
  const paths = urls.map((url) => new URL(url).pathname);
  const caseDetailPaths = paths.filter((route) => /^\/cases\/[^/]+\/[^/]+\/$/.test(route.replace(/^\/(ro|ru)/, "")));
  const unapprovedCases = caseDetailPaths.filter((route) => !approvedCasePaths.has(route));
  const missingCases = [...approvedCasePaths].filter((route) => !caseDetailPaths.includes(route));
  const nonCaseCount = paths.length - caseDetailPaths.length;
  check("Sitemap stays within the curated crawl set", nonCaseCount <= 200, `Sitemap advertises ${nonCaseCount} non-case URLs.`);
  check("Sitemap excludes unapproved detailed cases", unapprovedCases.length === 0, `Sitemap advertises unapproved detailed cases: ${unapprovedCases.join(", ")}.`);
  check("Sitemap includes approved detailed cases", missingCases.length === 0, `Sitemap omits approved detailed cases: ${missingCases.join(", ")}.`);
  check("Sitemap has no duplicate paths", new Set(paths).size === paths.length, "Sitemap contains duplicate paths.");
  check("Sitemap does not fake last-modified dates", !xml.includes("<lastmod>"), "Sitemap contains blanket lastmod values.");
}

{
  const pathname = "/sales/";
  const response = await fetchCritical(pathname);
  const html = await response.text();
  check("Sales Tracker uses the single client form", html.includes("data-quick-add-form data-client-form"), "Production Sales Tracker is missing the single client form.");
  check("Sales Tracker removed the old details panel", !html.includes("data-client-details-panel"), "Production Sales Tracker contains the obsolete details panel.");
  check("Sales Tracker keeps XLSX export", html.includes("data-export-xlsx"), "Production Sales Tracker is missing XLSX export.");
  check("Sales Tracker keeps custom dates", html.includes("sales-date-picker") && !html.includes('type="date"'), "Production Sales Tracker has lost the custom calendar contract.");
}

for (const prefix of ["", "/ro", "/ru"]) {
  const pathname = `${prefix}/projects/`;
  const response = await fetch(`${baseUrl}${pathname}`, {
    redirect: "manual",
    headers: { "cache-control": "no-cache", "user-agent": "AlfaRank-Production-QA/1.0" }
  });
  const target = response.headers.get("location");
  const destination = target ? new URL(target, baseUrl) : null;
  check(
    `${pathname} requires authentication`,
    response.status === 302 && destination?.origin === new URL(baseUrl).origin
      && destination.pathname === `${prefix}/access/` && destination.searchParams.get("next") === pathname,
    `${pathname} returned HTTP ${response.status}; expected redirect to the localized access form.`
  );
  await response.body?.cancel();
}

{
  const pathname = "/api/start-project";
  const response = await fetch(`${baseUrl}${pathname}`, {
    redirect: "manual",
    headers: { "cache-control": "no-cache", "user-agent": "AlfaRank-Production-QA/1.0" }
  });
  check(
    `${pathname} rejects GET through the application`,
    response.status === 405,
    `${pathname} returned HTTP ${response.status}; expected the live handler to refuse GET with 405.`
  );
  await response.body?.cancel();
}

if (failures.length > 0) {
  console.error("Critical production QA failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Critical production QA passed: ${passed.length} checks.`);
  console.log(`Base URL: ${baseUrl}`);
}
