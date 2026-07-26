// @ts-nocheck
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  answerAssistant,
  assertSafeMode,
  assertSandboxProvider,
  executePayment,
  getPublicRuntimeInfo,
  maskText,
  redactSensitive
} from "../functions/api/saltedge/_shared.ts";

test("payment creation is impossible without explicit confirmation", async () => {
  const review = await answerAssistant("Подготовь sandbox-платёж на 850 EUR", {});

  await assert.rejects(
    () =>
      executePayment(
        {
          draft: review.execution_draft,
          confirmed: false,
          confirmation_token: review.confirmation_token
        },
        {},
        "https://saltedge.alfarank.com/"
      ),
    /Explicit confirmation is required/
  );
});

test("payment confirmation must match the reviewed draft", async () => {
  const review = await answerAssistant("Подготовь sandbox-платёж на 850 EUR", {});

  await assert.rejects(
    () =>
      executePayment(
        {
          draft: { ...review.execution_draft, amount: "999999.00" },
          confirmed: true,
          confirmation_token: review.confirmation_token
        },
        {},
        "https://saltedge.alfarank.com/"
      ),
    /does not match/
  );
});

test("live and production modes and providers are disabled", () => {
  assert.throws(() => assertSafeMode("production"), /live\/production mode is disabled/i);
  assert.throws(() => assertSafeMode("live"), /live\/production mode is disabled/i);
  assert.throws(() => assertSandboxProvider("real-bank-provider"), /Fake\/Sandbox Providers/);
  assert.equal(assertSafeMode("synthetic"), "synthetic");
  assert.equal(assertSafeMode("sandbox"), "sandbox");
});

test("public runtime data and redaction never expose credentials", () => {
  const env = {
    SALTEDGE_MODE: "sandbox",
    SALTEDGE_APP_ID: "private-app-id",
    SALTEDGE_SECRET: "private-secret"
  };
  const runtime = getPublicRuntimeInfo(env);
  const publicJson = JSON.stringify(runtime);

  assert.equal(runtime.credentials_configured, true);
  assert.equal(runtime.live_mode, false);
  assert.equal(publicJson.includes("private-app-id"), false);
  assert.equal(publicJson.includes("private-secret"), false);
  assert.deepEqual(
    redactSensitive({ App_id: "private-app-id", Secret: "private-secret" }),
    { App_id: "[REDACTED]", Secret: "[REDACTED]" }
  );
});

test("PII is masked before display or audit", () => {
  const source =
    "ops.person@example.com used DE89370400440532013000 from 203.0.113.42";
  const masked = maskText(source);

  assert.equal(masked.includes("ops.person@example.com"), false);
  assert.equal(masked.includes("DE89370400440532013000"), false);
  assert.equal(masked.includes("203.0.113.42"), false);
  assert.match(masked, /o\*\*\*@example\.com/);
  assert.match(masked, /DE89.*3000/);
});

test("browser page never references server-side credential names", async () => {
  const page = await readFile(
    new URL("../src/pages/saltedge/index.astro", import.meta.url),
    "utf8"
  );

  assert.equal(page.includes("SALTEDGE_SECRET"), false);
  assert.equal(page.includes("SALTEDGE_APP_ID"), false);
  assert.equal(page.includes("process.env"), false);
  assert.match(page, /Not an official Salt Edge product/);
  assert.match(page, /Synthetic data/);
});
