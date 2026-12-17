// Keep legacy articles in their original language and avoid a second redirect.
export function newsDestination(path) {
  if (path === "/news/") return "/cases/#directions";
  if (!/^\/news\/(?:authors\/)?[a-z0-9_-]+\/$/i.test(path)) return;
  if (/\/(about|authors\/[^/]+|editorial-policy)\/$/.test(path)) return "/about/";
  if (/testing|quality-engineering/.test(path)) return "/programs/wow-qa/";
  if (/video|creative-operations/.test(path)) return "/programs/vidorix/";
  if (/voice-agents|unified-api/.test(path)) return "/programs/salesanswer-live/";
  if (/marketing|revops|engagement-b2b/.test(path)) return "/programs/adrevenue-loop/";
  if (/customer-engagement|b2b-workflow|-cx-/.test(path)) return "/solutions/automate-lead-processing/";
  if (/data-plane|streaming-data|databricks|data-foundations|data-exception/.test(path)) return "/solutions/build-data-monitoring-system/";
  if (/content-|editorial/.test(path)) return "/capabilities/seo-content-infrastructure/";
  if (/coaching/.test(path)) return "/programs/brieftospeak/";
  if (/web-mobile|cloudflare-/.test(path)) return "/capabilities/web-product-development/";
  return "/solutions/build-internal-tools/";
}
