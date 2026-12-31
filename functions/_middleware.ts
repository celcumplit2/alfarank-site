import ruRedirects from "../src/ru/redirects.json";
import {newsDestination} from "../src/ru/news-destination.mjs";
import releaseKey from "../.astro/private-release.json";
type Env = {
  PRIVATE_PROJECTS_ACCESS_CODE?: string;
  PRIVATE_PROJECTS_COOKIE_SECRET?: string;
  [key: string]: string | undefined;
};

const COOKIE_NAME = "alfa_private_access";
const PROJECT_COOKIE_PREFIX = "alfa_project_";
const DEFAULT_ACCESS_CODE = "AlfaProjects-2026!";

const isProtectedProjectPath = (pathname: string) =>
  /^\/projects(?:\/|$)/.test(pathname) || /^\/(ro|ru)\/projects(?:\/|$)/.test(pathname);

async function privateDocument(request: Request, next: (request: Request)=>Promise<Response>) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
  url.pathname = "/sealed" + path + "page.bin";
  url.search = "";
  const asset = await next(new Request(url.href));
  if (!asset.ok) return new Response(null,{status:404});
  const payload = new Uint8Array(await asset.arrayBuffer());
  const raw = Uint8Array.from(atob(releaseKey),c=>c.charCodeAt(0));
  const key = await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
  const clear = await crypto.subtle.decrypt({
    name:"AES-GCM", iv:payload.slice(0,12), additionalData:new TextEncoder().encode(path)
  },key,payload.slice(12));
  const headers = new Headers(asset.headers);
  for(const name of ["content-length","content-encoding","etag","last-modified","accept-ranges","content-disposition"])headers.delete(name);
  headers.set("content-type","text/html; charset=utf-8");
  headers.set("cache-control","private, no-store");
  headers.set("x-robots-tag","noindex, nofollow");
  return new Response(request.method==="HEAD" ? null : clear,{headers});
}

const slashRedirects = new Set([
  "/alfa-pulse",
  "/ro/alfa-pulse",
  "/ru/alfa-pulse",
  "/saltedge"
]);

const SALTEDGE_HOST = "saltedge.alfarank.com";

const isPublicPageRequest = (request: Request, pathname: string) => {
  if (request.method !== "GET" && request.method !== "HEAD") return false;
  if (pathname.startsWith("/api/")) return false;

  const lastSegment = pathname.split("/").filter(Boolean).at(-1) ?? "";
  return pathname.endsWith("/") || !lastSegment.includes(".");
};

const goneResponse = (request: Request) =>
  new Response(request.method === "HEAD" ? null : "Gone", {
    status: 410,
    headers: {
      "cache-control": "public, max-age=300",
      "content-type": "text/plain; charset=utf-8",
      "x-robots-tag": "noindex, nofollow"
    }
  });

const localeFromPath = (pathname: string) => {
  const match = pathname.match(/^\/(ro|ru)(?=\/|$)/);
  return match?.[1] ?? "en";
};

const accessPathFor = (pathname: string) => {
  const locale = localeFromPath(pathname);
  return locale === "en" ? "/access/" : `/${locale}/access/`;
};

const configuredCode = (env: Env) => env.PRIVATE_PROJECTS_ACCESS_CODE || DEFAULT_ACCESS_CODE;

const configuredSecret = (env: Env) => env.PRIVATE_PROJECTS_COOKIE_SECRET || configuredCode(env);

const projectSlugFromPath = (pathname: string) => {
  const match = pathname.match(/^\/(?:(?:ro|ru)\/)?projects\/([^/]+)(?:\/|$)/);
  return match?.[1]?.toLowerCase() ?? "";
};

const projectEnvNameFor = (projectSlug: string) => {
  const key = projectSlug.toUpperCase().replace(/[^A-Z0-9]+/g, "_").replace(/^_+|_+$/g, "");
  return key ? `PRIVATE_PROJECT_${key}_ACCESS_CODE` : "";
};

const projectCookieNameFor = (projectSlug: string) =>
  `${PROJECT_COOKIE_PREFIX}${projectSlug.replace(/[^a-z0-9-]+/g, "_")}_access`;

const configuredProjectCode = (env: Env, projectSlug: string) => {
  const envName = projectEnvNameFor(projectSlug);
  return envName ? String(env[envName] ?? "").trim() : "";
};

const cookieValueFor = async (env: Env) => {
  const input = new TextEncoder().encode(`${configuredCode(env)}:${configuredSecret(env)}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const projectCookieValueFor = async (env: Env, projectSlug: string, projectCode: string) => {
  const input = new TextEncoder().encode(`project:${projectSlug}:${projectCode}:${configuredSecret(env)}`);
  const digest = await crypto.subtle.digest("SHA-256", input);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const readCookie = (request: Request, name: string) => {
  const cookieHeader = request.headers.get("cookie") ?? "";
  const entries = cookieHeader.split(";").map((entry) => entry.trim());
  const match = entries.find((entry) => entry.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
};

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const url = new URL(request.url);
  const gamePath = "/drone-universe/";
  const gameHost = "du.alfarank.com";
  const legacyHost = "drone-universe.alfarank.com";
  const root = url.pathname === "/" || url.pathname === "/index.html";
  const gameEntry = url.pathname === "/drone-universe" || url.pathname === gamePath || url.pathname === gamePath + "index.html";
  const onGameHost = url.hostname === gameHost;
  const isRead = request.method === "GET" || request.method === "HEAD";

  if (isRead && (
    (url.hostname === legacyHost && (root || gameEntry)) ||
    (onGameHost && (gameEntry || url.pathname === "/index.html")) ||
    (url.hostname === "alfarank.com" && gameEntry)
  )) {
    return Response.redirect("https://" + gameHost + "/" + url.search, 302);
  }

  // Keep the public URL at the root. The underlying static files stay in the game directory.
  const gameRoot = onGameHost && url.pathname === "/" && isRead;
  const gameAsset = onGameHost && isRead &&
    /^\/(?:(?:fleet|command)\/[a-z0-9_.\/-]+|(?:fleet|command)\/[a-z0-9_.\/-]+|(?:packs|terrain|vfx)\/[a-z0-9_.-]+|(?:boot|game)\.js|(?:hero|pick\d+)\.webp|licenses\.txt|4(?:_\d+\.png|\.gltf|\.bin))$/i.test(url.pathname);
  if (gameRoot || gameAsset || gameEntry) {
    let page: Response;
    if (gameRoot || gameAsset) {
      url.pathname = gameRoot && (url.searchParams.has("deploy") || url.searchParams.has("vehicle")) ? gamePath + "battle/" : gamePath + url.pathname.slice(1);
      page = await next(new Request(url.toString(), request));
    } else {
      page = await next();
    }
    if (gameAsset) return page;
    const response = new Response(page.body, page);
    response.headers.set("Content-Security-Policy", "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data:; connect-src 'self' blob:; object-src 'none'; base-uri 'none'; frame-ancestors 'self'");
    return response;
  }

  if (url.hostname.toLowerCase() === SALTEDGE_HOST && (url.pathname === "/" || url.pathname === "/index.html")) {
    url.pathname = "/saltedge/";
    return Response.redirect(url.toString(), 302);
  }

  if (isRead && !onGameHost && url.hostname !== SALTEDGE_HOST) {
    const path = url.pathname.replace(/\/index\.html$/, "/").replace(/\/?$/, "/");
    const prefix = path.match(/^\/(?:ru|ro)(?=\/)/)?.[0] ?? "";
    const base = path.slice(prefix.length);
    const legacy = (ruRedirects as Record<string, string>)["/ru" + base];
    const target = base.startsWith("/news/") ? newsDestination(base) : legacy?.slice(3);
    if (target) {
      const location = new URL(prefix + target, url);
      location.search = url.search;
      return Response.redirect(location.href, 301);
    }
  }

  if (/\/feed\/?$/.test(url.pathname)) {
    return goneResponse(request);
  }

  if (slashRedirects.has(url.pathname)) {
    url.pathname = `${url.pathname}/`;
    return Response.redirect(url.toString(), 301);
  }

  if (!isProtectedProjectPath(url.pathname)) {
    const response = await next();
    return response.status === 404 && isPublicPageRequest(request, url.pathname) ? goneResponse(request) : response;
  }

  const expectedCookie = await cookieValueFor(env);
  const currentCookie = readCookie(request, COOKIE_NAME);

  if (currentCookie === expectedCookie) {
    return privateDocument(request,next);
  }

  const projectSlug = projectSlugFromPath(url.pathname);
  const projectCode = configuredProjectCode(env, projectSlug);

  if (projectSlug && projectCode) {
    const expectedProjectCookie = await projectCookieValueFor(env, projectSlug, projectCode);
    const currentProjectCookie = readCookie(request, projectCookieNameFor(projectSlug));

    if (currentProjectCookie === expectedProjectCookie) {
      return privateDocument(request,next);
    }
  }

  const loginUrl = new URL(accessPathFor(url.pathname), request.url);
  loginUrl.searchParams.set("next", `${url.pathname}${url.search}`);

  return Response.redirect(loginUrl.toString(), 302);
};
