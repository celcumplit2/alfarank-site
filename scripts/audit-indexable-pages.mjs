import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const redirects = JSON.parse(await readFile(new URL("../src/ru/redirects.json", import.meta.url), "utf8"));
const retained = JSON.parse(await readFile(new URL("../src/ru/retained.json", import.meta.url), "utf8"));
const indexedCases = JSON.parse(await readFile(new URL("../src/data/indexable-cases.json", import.meta.url), "utf8"));
const indexedCaseRoutes = new Set(Object.keys(indexedCases).flatMap((route) => [route, "/ro" + route, "/ru" + route]));
const studioRoutes = ["", "/ru", "/ro"].flatMap(prefix => [prefix + "/3d/", prefix + "/3d/furniture/"]);
const programs = JSON.parse(await readFile(new URL("../src/data/program-pages.json", import.meta.url), "utf8"));
const programRoutes = new Set(programs.map(item => item.href));
const workPaths = Object.keys(JSON.parse(await readFile("src/ru/works/summaries.json","utf8"))).map(slug=>"/ru/cases/works/"+slug+"/");
if(workPaths.length!==36) throw Error("Expected 36 Russian works");
for(const path of workPaths) programRoutes.add(path);
const expectedIndexablePages = programRoutes.size + 180 + studioRoutes.length + indexedCaseRoutes.size;

async function listHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory()
      ? listHtmlFiles(entryPath)
      : entry.isFile() && entry.name.endsWith(".html")
        ? [entryPath]
        : [];
  }));
  return nested.flat();
}

function routeFromFile(file) {
  const relative = path.relative(distDir, file).replaceAll(path.sep, "/");
  if (relative === "index.html") return "/";
  if (relative.endsWith("/index.html")) return `/${relative.slice(0, -"index.html".length)}`;
  return `/${relative}`;
}

function robotsContent(html) {
  const meta = html.match(/<meta\s+[^>]*name=["']robots["'][^>]*>/i)?.[0] ?? "";
  return meta.match(/content=["']([^"']*)["']/i)?.[1]?.toLowerCase() ?? "";
}

function elementContent(html, pattern) {
  return html.match(pattern)?.[1]?.trim() ?? "";
}

function attributeContent(html, elementPattern, attribute) {
  const element = html.match(elementPattern)?.[0] ?? "";
  return element.match(new RegExp(`${attribute}=["']([^"']*)["']`, "i"))?.[1]?.trim() ?? "";
}

function duplicateValues(pages, field) {
  const values = new Map();
  for (const page of pages) {
    if (!page[field]) continue;
    const locale = page.route.match(/^\/(ro|ru)(?:\/|$)/)?.[1] ?? "en";
    const key = `${locale}\u0000${page[field]}`;
    const routes = values.get(key) ?? [];
    routes.push(page.route);
    values.set(key, routes);
  }
  return [...values.entries()]
    .filter(([, routes]) => routes.length > 1)
    .map(([key, routes]) => [key.split("\u0000", 2)[1], routes]);
}

const files = await listHtmlFiles(distDir);
const pages = await Promise.all(files.map(async (file) => {
  const html = await readFile(file, "utf8");
  return {
    route: routeFromFile(file),
    programLinks: programRoutes.has(routeFromFile(file)) ? [...html.matchAll(/<link\s+[^>]*rel="alternate"[^>]*hreflang="([^"]+)"[^>]*href="([^"]+)"/gi)].map(match => match[1] + "=" + match[2]) : [],
    robots: robotsContent(html),
    title: elementContent(html, /<title>([^<]*)<\/title>/i),
    description: attributeContent(html, /<meta\s+[^>]*name=["']description["'][^>]*>/i, "content"),
    canonical: attributeContent(html, /<link\s+[^>]*rel=["']canonical["'][^>]*>/i, "href"),
    h1Count: html.match(/<h1\b/gi)?.length ?? 0,
    alternateCount: html.match(/<link\s+[^>]*rel=["']alternate["'][^>]*hreflang=/gi)?.length ?? 0
  };
}));
const indexable = pages.filter((page) => !page.robots.includes("noindex"));

const requiredIndexable = ["/", "/cases/", "/ru/alfa-pulse/", ...studioRoutes, ...indexedCaseRoutes, ...programRoutes];
const requiredNoindexPatterns = [
  /^\/cases\/[^/]+\/[^/]+\/$/,
  /^\/(?:ro|ru)\/cases\/[^/]+\/[^/]+\/$/
];
const failures = [];
if (pages.some(page=>/^\/(?:ro\/|ru\/)?news\//.test(page.route))) failures.push("Retired news URLs must only be served by redirects");
// Keep the four original campaign assets intact behind the public service redirects.
for (const slug of ["automate-lead-processing","ai-content-workflow","ecommerce-feed-system","wordpress-crm-integration"]) {
  const html = await readFile(path.join(distDir,"lp",slug,"index.html"),"utf8");
  if(!html.includes("landing_offer") || html.includes("Digital systems that connect, automate, and perform.")) failures.push("Missing original offer "+slug);
}

if (retained.length !== 36 || new Set(retained).size !== 36) failures.push("Expected 36 unique RU routes");
for (const route of retained) {
  if (route in redirects || !pages.some(page => page.route === route)) failures.push("Missing active page "+route);
}
for (const [from,to] of Object.entries(redirects)) {
  if (!pages.some(page => page.route === to.split("#")[0]) || to.split("#")[0] in redirects) failures.push("Invalid redirect "+from);
}
for (const route of requiredIndexable) {
  const page = pages.find((candidate) => candidate.route === route);
  if (!page) failures.push(`Missing required page: ${route}`);
  else if (page.robots.includes("noindex")) failures.push(`Required page is noindex: ${route}`);
}

for (const pattern of requiredNoindexPatterns) {
  const matching = pages.filter((page) => pattern.test(page.route) && !indexedCaseRoutes.has(page.route) && !workPaths.includes(page.route));
  if (matching.length === 0) failures.push(`No pages matched expected noindex pattern: ${pattern}`);
  const incorrectlyIndexable = matching.filter((page) => !page.robots.includes("noindex"));
  if (incorrectlyIndexable.length > 0) {
    failures.push(`Expected noindex pages are indexable: ${incorrectlyIndexable.slice(0, 5).map((page) => page.route).join(", ")}`);
  }
}

if (indexable.length !== expectedIndexablePages) {
  failures.push(`Indexable HTML count is ${indexable.length}; expected exactly ${expectedIndexablePages}`);
}

for (const page of indexable) {
  const expectedCanonical = `https://alfarank.com${page.route}`;
  if (!page.title) failures.push(`Missing title: ${page.route}`);
  if (!page.description) failures.push(`Missing description: ${page.route}`);
  if (page.canonical !== expectedCanonical) {
    failures.push(`Invalid canonical on ${page.route}: ${page.canonical || "(missing)"}`);
  }
  if (page.h1Count !== 1) failures.push(`Expected one H1 on ${page.route}; found ${page.h1Count}`);
  if (programRoutes.has(page.route)) {
    if (page.alternateCount !== 2 || !["ru", "x-default"].every(lang => page.programLinks.includes(lang + "=" + expectedCanonical))) {
      failures.push("Expected self-referencing ru and x-default on " + page.route);
    }
  } else {
    const base = page.route.replace(/^\/(ru|ro)\//, "/");
    const expected = ("/ru"+base in redirects) ? 3 : 4;
    if (page.alternateCount !== expected) failures.push("Incorrect alternate count on "+page.route+" got "+page.alternateCount+" expected "+expected);
  }
}

for (const [value, routes] of duplicateValues(indexable, "title")) {
  failures.push(`Duplicate title "${value}" on ${routes.join(", ")}`);
}

for (const [value, routes] of duplicateValues(indexable, "description")) {
  failures.push(`Duplicate description "${value}" on ${routes.join(", ")}`);
}

if (failures.length > 0) {
  console.error("Indexability audit failed:\n- " + failures.join("\n- "));
  process.exit(1);
}

console.log(`Indexability audit passed: ${indexable.length}/${pages.length} HTML pages are indexable (expected ${expectedIndexablePages}).`);
