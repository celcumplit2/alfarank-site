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

// A static fallback can serve HTML and redirects while the APIs are unavailable.
{
  const request = await fetch(baseUrl+"/api/start-project",{redirect:"manual"});
  check("Enquiry endpoint rejects GET",request.status===405,"Enquiry API returned HTTP "+request.status+" instead of 405.");
  await request.body?.cancel();
  const session = await fetch(baseUrl+"/api/sales/session",{redirect:"manual"});
  const result = await session.json().catch(()=>null);
  check("Sales session API responds",session.status===200 && result?.authenticated===false && Array.isArray(result.users),"Invalid Sales session response, HTTP "+session.status);
  for(const prefix of ["","/ro","/ru"]) {
    const page = await fetch(baseUrl+prefix+"/projects/",{method:"HEAD",redirect:"manual"});
    const target = new URL(page.headers.get("location")||"/",baseUrl);
    check("Private pages require login "+prefix,page.status===302 && target.origin===baseUrl && target.pathname===prefix+"/access/","Missing access gate "+prefix+"/projects/");
  }
}

const offers = {
  "automate-lead-processing": "/solutions/automate-lead-processing/",
  "ai-content-workflow": "/capabilities/seo-content-infrastructure/",
  "ecommerce-feed-system": "/capabilities/ecommerce-systems/",
  "wordpress-crm-integration": "/capabilities/wordpress-api-integrations/"
};
for (const prefix of ["", "/ro", "/ru"]) {
  for (const [slug, target] of Object.entries(offers)) {
    const path = prefix + "/lp/" + slug + "/";
    const response = await fetch(baseUrl + path + "?utm_source=qa", {redirect:"manual"});
    const location = response.headers.get("location");
    check(path+" redirects to the matching service",response.status===301 && location && new URL(location,baseUrl).href===baseUrl+prefix+target+"?utm_source=qa",path+" returned "+response.status+" "+location);
    await response.body?.cancel();
    const service = await fetchCritical(prefix+target);
    const html = await service.text();
    check(path+" leads to an enquiry form",html.includes('action="/api/start-project"') && html.includes("landing_offer"),target+" missing enquiry form");
  }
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
  const retained = JSON.parse(await readFile(new URL("../src/ru/retained.json", import.meta.url), "utf8"));
  const approvedCasePaths = new Set(Object.keys(approvedCases).flatMap((route) => [route, "/ro" + route, "/ru" + route]).filter(path => retained.includes("/ru"+path.replace(/^\/(ro|ru)\//,"/"))));
const workPaths = Object.keys(JSON.parse(await readFile(new URL("../src/ru/works/summaries.json",import.meta.url),"utf8"))).map(slug=>"/ru/cases/works/"+slug+"/");
if(workPaths.length!==36) throw Error("Expected 36 Russian works");
  const translatedWorks=workPaths.flatMap(path=>[path,path.slice(3),"/ro"+path.slice(3)]);
  for(const path of translatedWorks)approvedCasePaths.add(path);
  const paths = urls.map((url) => new URL(url).pathname);
  const expectedPaths = retained.filter(path=>!path.endsWith("/thank-you/")).flatMap(path=>[path,path.slice(3),"/ro"+path.slice(3)]);
  expectedPaths.push(...translatedWorks);
  check("All three public languages have the approved sitemap", paths.length===213 && expectedPaths.every(path=>paths.includes(path)));
  const ruPaths = paths.filter(path => path.startsWith("/ru/"));
  check("Russian sitemap matches the approved public pages", retained.length === 36 && ruPaths.length === 71 && ruPaths.every(path => (retained.includes(path)||workPaths.includes(path)) && path !== "/ru/start-project/thank-you/"));
  const caseDetailPaths = paths.filter((route) => /^\/cases\/[^/]+\/[^/]+\/$/.test(route.replace(/^\/(ro|ru)/, "")));
  const unapprovedCases = caseDetailPaths.filter((route) => !approvedCasePaths.has(route));
  const missingCases = [...approvedCasePaths].filter((route) => !caseDetailPaths.includes(route));
  const programs = JSON.parse(await readFile(new URL("../src/data/program-pages.json", import.meta.url), "utf8"));
  const programPaths = new Set(programs.flatMap(({href}) => [href,href.slice(3),"/ro"+href.slice(3)]));
  const publishedPrograms = paths.filter(route => /^\/(?:ro\/|ru\/)?programs\//.test(route));
  check("Sitemap lists all approved programs", publishedPrograms.length === programPaths.size && publishedPrograms.every(route => programPaths.has(route)), "Unexpected or missing program routes.");
  const nonCaseCount = paths.length - caseDetailPaths.length - publishedPrograms.length;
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

if (failures.length > 0) {
  console.error("Critical production QA failed:");
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
} else {
  console.log(`Critical production QA passed: ${passed.length} checks.`);
  console.log(`Base URL: ${baseUrl}`);
}
