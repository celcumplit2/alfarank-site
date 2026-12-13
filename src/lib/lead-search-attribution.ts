export const leadChannels = ["direct", "referral", "organic", "campaign", "paid", "partner"];

const searchHosts = new Set([
  "google.com", "google.md", "google.ro", "google.co.uk", "google.de", "google.fr", "google.it",
  "google.es", "google.ca", "google.com.au", "google.ie", "google.pl", "google.nl", "google.com.ua",
  "bing.com", "duckduckgo.com", "search.yahoo.com", "search.brave.com", "ecosia.org", "yandex.ru", "ya.ru"
]);
const paidMedia = new Set(["cpc", "ppc", "paid", "paid-search", "paid-social", "display", "cpm", "sem"]);
const clickIds = ["gclid", "gbraid", "wbraid", "dclid", "msclkid", "yclid", "ttclid"];
const campaignKeys = ["lead_channel", "partner_ref", "partner", "ref", "affiliate", "affiliate_id",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

function webUrl(value: string): URL | undefined {
  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url;
  } catch {
    return undefined;
  }
}

export function searchReferrerOrigin(value: string): string {
  const url = webUrl(value);
  return url && searchHosts.has(url.hostname.replace(/^www\./, "")) ? url.origin : "";
}

export function isPaidLeadSource(medium: string, ...paths: string[]): boolean {
  if (paidMedia.has(medium.toLowerCase())) return true;
  return paths.some((path) => {
    const query = path.split("?", 2)[1]?.split("#", 1)[0];
    const params = new URLSearchParams(query);
    return clickIds.some((id) => params.has(id));
  });
}

type LeadSource = {
  source_path: string;
  landing_page: string;
  landing_offer: string;
  referrer: string;
  partner_ref: string;
  utm_source: string;
  utm_medium: string;
  lead_channel: string;
};

export function classifyLeadChannel(source: LeadSource): string {
  const channel = source.lead_channel;
  if (["partner", "paid", "campaign"].includes(channel)) return channel;
  if (source.partner_ref || source.landing_offer === "partner-program") return "partner";
  if (isPaidLeadSource(source.utm_medium, source.source_path, source.landing_page)) return "paid";
  if (source.utm_medium.toLowerCase() === "organic"
    || (!source.utm_source && !source.utm_medium && searchReferrerOrigin(source.referrer))) return "organic";
  if (channel === "direct" || channel === "referral") return channel;
  if (source.utm_source) return "campaign";
  return source.referrer ? "referral" : "direct";
}

type SearchEntry = { referrer: string; landing: string; expiresAt: number };

export function resolveOrganicSearchEntry(page: URL, referrer: string, saved: unknown, now: number): SearchEntry | undefined {
  if (page.searchParams.get("offer") === "partner-program" || page.searchParams.get("landing_offer") === "partner-program"
    || campaignKeys.some((key) => page.searchParams.has(key)) || isPaidLeadSource("", page.href)) return;

  const search = searchReferrerOrigin(referrer);
  if (search) return { referrer: search, landing: page.pathname, expiresAt: now + 30 * 60 * 1000 };
  if (webUrl(referrer)?.origin !== page.origin || typeof saved !== "object" || saved === null) return;

  const entry = saved as Partial<SearchEntry>;
  if (typeof entry.landing !== "string" || !entry.landing.startsWith("/") || entry.landing.startsWith("//")
    || /[?#\\]/.test(entry.landing) || typeof entry.referrer !== "string" || searchReferrerOrigin(entry.referrer) !== entry.referrer
    || !entry.referrer || typeof entry.expiresAt !== "number" || !Number.isFinite(entry.expiresAt) || entry.expiresAt <= now) return;

  return { landing: entry.landing, referrer: entry.referrer, expiresAt: entry.expiresAt };
}

export function applyOrganicSearchEntry(data: FormData, entry: SearchEntry, now: number): void {
  if (entry.expiresAt <= now || data.get("partner_ref") || data.get("landing_offer") === "partner-program"
    || data.get("utm_source") || data.get("utm_medium")
    || ["paid", "campaign", "partner"].includes(String(data.get("lead_channel")))) return;

  data.set("landing_page", entry.landing);
  data.set("referrer", entry.referrer);
  data.set("lead_channel", "organic");
}
