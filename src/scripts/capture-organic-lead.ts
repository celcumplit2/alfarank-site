import { applyOrganicSearchEntry, resolveOrganicSearchEntry } from "@/lib/lead-search-attribution";

export function captureOrganicLead(): void {
  const storageKey = "alfarank_organic_entry";
  let saved: unknown;

  try {
    saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
  } catch {
    // A direct arrival from search can still be recognized without browser storage.
  }

  const entry = resolveOrganicSearchEntry(new URL(window.location.href), document.referrer, saved, Date.now());
  try {
    if (entry) sessionStorage.setItem(storageKey, JSON.stringify(entry));
    else sessionStorage.removeItem(storageKey);
  } catch {
    // Some browser settings disable session storage.
  }

  if (!entry) return;
  document.documentElement.dataset.organicLeadLanding = entry.landing;
  document.documentElement.dataset.organicLeadReferrer = entry.referrer;
  document.documentElement.dataset.organicLeadExpires = String(entry.expiresAt);

  document.addEventListener("formdata", (event) => {
    if (!(event.target instanceof HTMLFormElement) || !event.target.matches("form[data-conversion-form]")) return;
    applyOrganicSearchEntry(event.formData, entry, Date.now());
  }, true);
}
