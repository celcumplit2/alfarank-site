import test from "node:test";
import assert from "node:assert/strict";
import { applyOrganicSearchEntry, classifyLeadChannel, resolveOrganicSearchEntry } from "../src/lib/lead-search-attribution.ts";

const now = 1_800_000_000_000;
const landing = new URL("https://alfarank.com/ro/capabilities/ecommerce-systems/");
const form = new URL("https://alfarank.com/ro/start-project/?offer=shop");
const search = "https://www.google.md/search?q=magazin";
const source = {
  source_path: "/ro/start-project/", landing_page: "/ro/capabilities/ecommerce-systems/", landing_offer: "shop",
  referrer: "https://www.google.md", partner_ref: "", utm_source: "", utm_medium: "", lead_channel: "referral"
};

test("keeps the search landing and referrer origin across an internal transition", () => {
  const entry = resolveOrganicSearchEntry(landing, search, null, now);
  assert.equal(entry?.referrer, "https://www.google.md");
  assert.equal(entry?.landing, landing.pathname);
  const continued = resolveOrganicSearchEntry(form, landing.href, entry, now + 1000);
  assert.deepEqual(continued, entry);
  assert.ok(continued);
  const data = new FormData();
  data.set("landing_offer", "shop");
  data.set("source_path", form.pathname);
  data.set("landing_page", form.pathname);
  applyOrganicSearchEntry(data, continued, now + 1000);
  assert.equal(data.get("lead_channel"), "organic");
  assert.equal(data.get("landing_page"), landing.pathname);
  assert.equal(data.get("referrer"), "https://www.google.md");
  assert.equal(data.get("source_path"), form.pathname);
  assert.equal(data.get("landing_offer"), "shop");
});

test("does not reuse stale or untrusted context, or replace a newer source", () => {
  const entry = resolveOrganicSearchEntry(landing, search, null, now);
  assert.ok(entry);
  for (const referrer of ["", "https://www.google.md.example.com/", "https://another-site.example/", "https://preview.alfarank.com/"]) {
    assert.equal(resolveOrganicSearchEntry(form, referrer, entry, now + 1000), undefined);
  }
  assert.equal(resolveOrganicSearchEntry(form, landing.href, entry, entry.expiresAt), undefined);
  assert.equal(resolveOrganicSearchEntry(form, landing.href, { ...entry, landing: "//outside.example/" }, now + 1000), undefined);
  for (const query of ["gclid=test", "utm_source=campaign", "ref=partner", "offer=partner-program", "fbclid=social"])
    assert.equal(resolveOrganicSearchEntry(new URL(`/start-project/?${query}`, form), search, entry, now), undefined);
  const data = new FormData();
  data.set("landing_offer", "partner-program");
  applyOrganicSearchEntry(data, entry, now);
  assert.equal(data.get("lead_channel"), null);
});

test("accepts purchase attribution signals before converting a search referral to organic", () => {
  assert.equal(classifyLeadChannel(source), "organic");
  assert.equal(classifyLeadChannel({ ...source, source_path: `${source.source_path}?gclid=test` }), "paid");
  assert.equal(classifyLeadChannel({ ...source, lead_channel: "paid" }), "paid");
  assert.equal(classifyLeadChannel({ ...source, partner_ref: "affiliate" }), "partner");
  assert.equal(classifyLeadChannel({ ...source, utm_source: "email", lead_channel: "campaign" }), "campaign");
  assert.equal(classifyLeadChannel({ ...source, referrer: "https://othersite.example", lead_channel: "organic" }), "referral");
  assert.equal(classifyLeadChannel({ ...source, referrer: "", lead_channel: "direct" }), "direct");
});
