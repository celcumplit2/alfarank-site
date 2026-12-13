import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const distDir = path.resolve("dist");
const indexedCases = JSON.parse(await readFile(new URL("../src/data/indexable-cases.json", import.meta.url), "utf8"));
const indexedCaseRoutes = new Set(Object.keys(indexedCases).flatMap((route) => [route, "/ro" + route, "/ru" + route]));
const studioRoutes = ["", "/ru", "/ro"].flatMap(prefix => [prefix + "/3d/", prefix + "/3d/furniture/"]);
const noindexCaseDirections = JSON.parse(await readFile(new URL("../src/data/noindex-case-directions.json", import.meta.url), "utf8"));
const noindexDirectionRoutes = noindexCaseDirections.flatMap((route) => [route, "/ro" + route, "/ru" + route]);
const expectedIndexablePages = 192 + studioRoutes.length + indexedCaseRoutes.size - noindexDirectionRoutes.length;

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

function hreflangLinks(markup, tagName) {
  const tags = markup.match(new RegExp(`<${tagName}\\s+[^>]*>`, "gi")) ?? [];
  return tags.flatMap((tag) => {
    if (!/\brel=["']alternate["']/.test(tag)) return [];
    const locale = tag.match(/\bhreflang=["']([^"']+)["']/)?.[1];
    const href = tag.match(/\bhref=["']([^"']+)["']/)?.[1];
    return locale && href ? [[locale, href.replaceAll("&amp;", "&")]] : [];
  });
}

function alternateSignature(links) {
  return JSON.stringify([...links].sort(([a], [b]) => a.localeCompare(b)));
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
    robots: robotsContent(html),
    title: elementContent(html, /<title>([^<]*)<\/title>/i),
    description: attributeContent(html, /<meta\s+[^>]*name=["']description["'][^>]*>/i, "content"),
    canonical: attributeContent(html, /<link\s+[^>]*rel=["']canonical["'][^>]*>/i, "href"),
    h1Count: html.match(/<h1\b/gi)?.length ?? 0,
    alternates: hreflangLinks(html, "link")
  };
}));
const indexable = pages.filter((page) => !page.robots.includes("noindex"));
const pagesByUrl = new Map(indexable.map((page) => [`https://alfarank.com${page.route}`, page]));

const requiredIndexable = ["/", "/cases/", "/news/", "/ru/alfa-pulse/", ...studioRoutes, ...indexedCaseRoutes];
const newsHubRoutes = new Set([
  "/news/about/",
  "/news/editorial-policy/",
  "/ro/news/about/",
  "/ro/news/editorial-policy/",
  "/ru/news/about/",
  "/ru/news/editorial-policy/"
]);
const requiredNoindexPatterns = [
  /^\/news\/[^/]+\/$/,
  /^\/(?:ro|ru)\/news\/[^/]+\/$/,
  /^\/cases\/[^/]+\/[^/]+\/$/,
  /^\/(?:ro|ru)\/cases\/[^/]+\/[^/]+\/$/
];
const failures = [];

for (const route of requiredIndexable) {
  const page = pages.find((candidate) => candidate.route === route);
  if (!page) failures.push(`Missing required page: ${route}`);
  else if (page.robots.includes("noindex")) failures.push(`Required page is noindex: ${route}`);
}

for (const route of noindexDirectionRoutes) {
  const page = pages.find((candidate) => candidate.route === route);
  if (!page || !page.robots.includes("noindex")) failures.push(`Expected accessible noindex case direction: ${route}`);
}

for (const pattern of requiredNoindexPatterns) {
  const matching = pages.filter((page) => pattern.test(page.route) && !newsHubRoutes.has(page.route) && !indexedCaseRoutes.has(page.route));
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
  const relative = page.route.replace(/^\/(ro|ru)(?=\/)/, "");
  const base = `https://alfarank.com${relative}`;
  const expectedAlternates = [
    ["en", base],
    ["ro", `https://alfarank.com/ro${relative}`],
    ["ru", `https://alfarank.com/ru${relative}`],
    ["x-default", base]
  ];
  if (alternateSignature(page.alternates) !== alternateSignature(expectedAlternates)) {
    failures.push(`Invalid HTML hreflang set on ${page.route}`);
  }
  for (const [, href] of page.alternates) {
    if (!pagesByUrl.has(href)) failures.push(`HTML hreflang on ${page.route} points outside the indexable pages: ${href}`);
  }
}

for (const filename of ["sitemap.xml", "priority-sitemap.xml"]) {
  const xml = await readFile(path.join(distDir, filename), "utf8");
  const seen = new Set();
  for (const [, entry] of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const url = elementContent(entry, /<loc>([^<]*)<\/loc>/).replaceAll("&amp;", "&");
    if (seen.has(url)) failures.push(`Duplicate URL in ${filename}: ${url}`);
    seen.add(url);
    const page = pagesByUrl.get(url);
    if (!page) failures.push(`${filename} contains a non-indexable or missing URL: ${url}`);
    else if (alternateSignature(hreflangLinks(entry, "xhtml:link")) !== alternateSignature(page.alternates)) {
      failures.push(`${filename} and HTML hreflang differ for ${url}`);
    }
  }
  if (!seen.size) failures.push(`No URLs in ${filename}`);
  if (filename === "sitemap.xml") {
    for (const url of pagesByUrl.keys()) {
      if (!seen.has(url)) failures.push(`Indexable URL missing from ${filename}: ${url}`);
    }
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
