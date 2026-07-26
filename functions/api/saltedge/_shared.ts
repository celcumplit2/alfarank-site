export type SaltEdgeRuntimeMode = "synthetic" | "sandbox";

export type SaltEdgeEnv = {
  SALTEDGE_MODE?: string;
  SALTEDGE_BASE_URL?: string;
  SALTEDGE_APP_ID?: string;
  SALTEDGE_SECRET?: string;
  SALTEDGE_CUSTOMER_ID?: string;
  SALTEDGE_FAKE_PROVIDER_CODE?: string;
};

export type PaymentDraft = {
  id: string;
  amount: string;
  currency_code: string;
  creditor_name: string;
  creditor_iban: string;
  description: string;
  end_to_end_id: string;
  template_identifier: "SEPA";
};

type SaltEdgeListResponse<T> = {
  data: T[];
  meta: {
    next_id: string | null;
    next_page: string | null;
  };
};

type SaltEdgePayment = {
  id: string;
  customer_id: string;
  provider_code: string;
  provider_name: string;
  refresh_interval: number;
  refresh_timeout: number;
  status:
    | "initiated"
    | "initiated_info_required"
    | "authorizing"
    | "authorized"
    | "settled"
    | "executed"
    | "failed";
  raw_provider_status: string | null;
  template_identifier: string;
  payment_attributes: {
    amount: string;
    currency_code: string;
    creditor_iban: string;
    creditor_name: string;
    description: string;
    end_to_end_id: string;
    debtor_iban?: string;
    mode?: string;
  };
  last_attempt: {
    id: string;
    custom_fields: Record<string, unknown>;
  };
  created_at: string;
  updated_at: string;
  diagnostic?: {
    error_class: string;
    message: string;
    source: "synthetic_callback";
  };
};

type SaltEdgeVrpConsent = {
  id: string;
  customer_id: string;
  provider_code: string;
  provider_name: string;
  status: "initiated" | "authorizing" | "active" | "rejected" | "expired" | "canceled";
  consent_details: {
    creditor_account: string;
    creditor_name: string;
    creditor_currency_code: string;
    valid_until: string;
    max_one_time_amount: number;
    description: string;
    period_max_amount: number;
    period_type: "day" | "week" | "fortnight" | "month" | "half-year" | "year";
    period_start: "calendar" | "consent";
    valid_from: string;
    vrp_type: "sweeping" | "commercial";
  };
  created_at: string;
  updated_at: string;
};

type SaltEdgeConnection = {
  id: string;
  customer_id: string;
  customer_identifier: string;
  provider_code: string;
  provider_name: string;
  country_code: string;
  status: "active" | "inactive" | "disabled";
  categorization: "none" | "personal" | "business";
  categorization_vendor: string | null;
  automatic_refresh: boolean;
  store_credentials: boolean;
  next_refresh_possible_at: string | null;
  created_at: string;
  updated_at: string;
  last_consent_id: string;
  last_attempt: {
    id: string;
    consent_id: string;
    api_version: string;
    api_mode: "service";
    automatic_fetch: boolean;
    categorize: boolean;
    custom_fields: Record<string, unknown>;
    automatic_refresh: boolean;
    exclude_accounts: string[];
    fetch_from_date: string;
    fetch_to_date: string;
    fetch_scopes: Array<"holder_info" | "accounts" | "balance" | "transactions">;
    finished: boolean;
    finished_recent: boolean;
    include_natures: string[] | null;
    interactive: boolean;
    locale: string;
    partial: boolean;
    show_consent_confirmation: boolean;
    store_credentials: boolean;
    user_present: boolean;
    user_agent: string;
    device_type: "mobile" | "tablet" | "desktop";
    remote_ip: string;
    customer_last_logged_at: string | null;
    created_at: string;
    updated_at: string;
    success_at: string | null;
    fail_at: string | null;
    fail_error_class: string | null;
    fail_message: string | null;
    last_stage: {
      id: string;
      name: string;
      created_at: string;
      updated_at: string;
    };
  };
};

const SYNTHETIC_CUSTOMER_ID = "100000000000000001";
const LIST_META = { next_id: null, next_page: null };

const isoDaysFromNow = (days: number) =>
  new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const syntheticPayments = (): SaltEdgeListResponse<SaltEdgePayment> => ({
  data: [
    {
      id: "900000000000310001",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      provider_code: "fake_client_xf",
      provider_name: "Fake Bank with Client Keys",
      refresh_interval: 1800,
      refresh_timeout: 172800,
      status: "failed",
      raw_provider_status: "RJCT",
      template_identifier: "SEPA",
      payment_attributes: {
        amount: "1240.00",
        currency_code: "EUR",
        creditor_iban: "DE89370400440532013000",
        creditor_name: "Synthetic Demo Supplier GmbH",
        description: "Synthetic invoice AP-1042",
        end_to_end_id: "ALFA-DEMO-1042",
        debtor_iban: "DE75512108001245126199",
        mode: "NORMAL"
      },
      last_attempt: {
        id: "910000000000310001",
        custom_fields: { source: "alfa-pulse-concept", ticket: "INC-DEMO-24" }
      },
      diagnostic: {
        error_class: "ProviderUnavailable",
        message: "The synthetic provider was unavailable during authorization.",
        source: "synthetic_callback"
      },
      created_at: isoDaysFromNow(-2),
      updated_at: isoDaysFromNow(-2)
    },
    {
      id: "900000000000310002",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      provider_code: "fake_client_xf",
      provider_name: "Fake Bank with Client Keys",
      refresh_interval: 1800,
      refresh_timeout: 172800,
      status: "executed",
      raw_provider_status: "ACSC",
      template_identifier: "SEPA",
      payment_attributes: {
        amount: "460.00",
        currency_code: "EUR",
        creditor_iban: "NL91ABNA0417164300",
        creditor_name: "Synthetic Hosting B.V.",
        description: "Synthetic infrastructure invoice",
        end_to_end_id: "ALFA-DEMO-1038",
        mode: "NORMAL"
      },
      last_attempt: {
        id: "910000000000310002",
        custom_fields: { source: "alfa-pulse-concept" }
      },
      created_at: isoDaysFromNow(-5),
      updated_at: isoDaysFromNow(-4)
    }
  ],
  meta: LIST_META
});

const syntheticVrpConsents = (): SaltEdgeListResponse<SaltEdgeVrpConsent> => ({
  data: [
    {
      id: "920000000000410001",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      provider_code: "fake_vrp_xf",
      provider_name: "Fake VRP Bank",
      status: "active",
      consent_details: {
        creditor_account: "GB29NWBK60161331926819",
        creditor_name: "Synthetic Treasury Sweep",
        creditor_currency_code: "GBP",
        valid_from: isoDaysFromNow(-82),
        valid_until: isoDaysFromNow(8),
        max_one_time_amount: 2500,
        description: "Synthetic weekly treasury sweep",
        period_max_amount: 7500,
        period_type: "week",
        period_start: "consent",
        vrp_type: "sweeping"
      },
      created_at: isoDaysFromNow(-84),
      updated_at: isoDaysFromNow(-1)
    },
    {
      id: "920000000000410002",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      provider_code: "fake_vrp_xf",
      provider_name: "Fake VRP Bank",
      status: "active",
      consent_details: {
        creditor_account: "GB82WEST12345698765432",
        creditor_name: "Synthetic Subscription Services",
        creditor_currency_code: "GBP",
        valid_from: isoDaysFromNow(-63),
        valid_until: isoDaysFromNow(22),
        max_one_time_amount: 900,
        description: "Synthetic commercial VRP",
        period_max_amount: 3600,
        period_type: "month",
        period_start: "calendar",
        vrp_type: "commercial"
      },
      created_at: isoDaysFromNow(-65),
      updated_at: isoDaysFromNow(-3)
    },
    {
      id: "920000000000410003",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      provider_code: "fake_vrp_xf",
      provider_name: "Fake VRP Bank",
      status: "active",
      consent_details: {
        creditor_account: "GB33BUKB20201555555555",
        creditor_name: "Synthetic Long-term Consent",
        creditor_currency_code: "GBP",
        valid_from: isoDaysFromNow(-20),
        valid_until: isoDaysFromNow(128),
        max_one_time_amount: 1200,
        description: "Synthetic long-term consent",
        period_max_amount: 5000,
        period_type: "month",
        period_start: "consent",
        vrp_type: "sweeping"
      },
      created_at: isoDaysFromNow(-22),
      updated_at: isoDaysFromNow(-2)
    }
  ],
  meta: LIST_META
});

const connectionAttempt = (
  id: string,
  errorClass: string | null,
  message: string | null,
  stage: string
): SaltEdgeConnection["last_attempt"] => ({
  id,
  consent_id: `consent-${id}`,
  api_version: "6",
  api_mode: "service",
  automatic_fetch: true,
  categorize: false,
  custom_fields: { source: "alfa-pulse-concept" },
  automatic_refresh: true,
  exclude_accounts: [],
  fetch_from_date: isoDaysFromNow(-90),
  fetch_to_date: isoDaysFromNow(0),
  fetch_scopes: ["accounts", "balance", "transactions"],
  finished: true,
  finished_recent: true,
  include_natures: null,
  interactive: false,
  locale: "en",
  partial: false,
  show_consent_confirmation: true,
  store_credentials: true,
  user_present: false,
  user_agent: "ALFA Pulse synthetic agent",
  device_type: "desktop",
  remote_ip: "203.0.113.42",
  customer_last_logged_at: null,
  created_at: isoDaysFromNow(-1),
  updated_at: isoDaysFromNow(-1),
  success_at: errorClass ? null : isoDaysFromNow(-1),
  fail_at: errorClass ? isoDaysFromNow(-1) : null,
  fail_error_class: errorClass,
  fail_message: message,
  last_stage: {
    id: `stage-${id}`,
    name: stage,
    created_at: isoDaysFromNow(-1),
    updated_at: isoDaysFromNow(-1)
  }
});

const syntheticConnections = (): SaltEdgeListResponse<SaltEdgeConnection> => ({
  data: [
    {
      id: "930000000000510001",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      customer_identifier: "ops-demo@synthetic.invalid",
      provider_code: "fake_client_xf",
      provider_name: "Fake Bank with Client Keys",
      country_code: "DE",
      status: "inactive",
      categorization: "business",
      categorization_vendor: null,
      automatic_refresh: true,
      store_credentials: true,
      next_refresh_possible_at: isoDaysFromNow(1),
      created_at: isoDaysFromNow(-46),
      updated_at: isoDaysFromNow(-1),
      last_consent_id: "consent-demo-501",
      last_attempt: connectionAttempt(
        "940000000000510001",
        "ProviderUnavailable",
        "Synthetic provider returned a temporary availability error.",
        "fetch"
      )
    },
    {
      id: "930000000000510002",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      customer_identifier: "finance-demo@synthetic.invalid",
      provider_code: "fake_oauth_xf",
      provider_name: "Fake OAuth Bank",
      country_code: "GB",
      status: "disabled",
      categorization: "business",
      categorization_vendor: null,
      automatic_refresh: false,
      store_credentials: false,
      next_refresh_possible_at: null,
      created_at: isoDaysFromNow(-71),
      updated_at: isoDaysFromNow(-4),
      last_consent_id: "consent-demo-502",
      last_attempt: connectionAttempt(
        "940000000000510002",
        "InvalidCredentials",
        "Synthetic credentials were rejected by the fake provider.",
        "authorize"
      )
    },
    {
      id: "930000000000510003",
      customer_id: SYNTHETIC_CUSTOMER_ID,
      customer_identifier: "treasury-demo@synthetic.invalid",
      provider_code: "fake_client_xf",
      provider_name: "Fake Bank with Client Keys",
      country_code: "NL",
      status: "active",
      categorization: "business",
      categorization_vendor: null,
      automatic_refresh: true,
      store_credentials: true,
      next_refresh_possible_at: isoDaysFromNow(1),
      created_at: isoDaysFromNow(-30),
      updated_at: isoDaysFromNow(-1),
      last_consent_id: "consent-demo-503",
      last_attempt: connectionAttempt("940000000000510003", null, null, "finish")
    }
  ],
  meta: LIST_META
});

export const assertSafeMode = (value?: string): SaltEdgeRuntimeMode => {
  const mode = String(value || "synthetic").trim().toLowerCase();
  if (mode === "synthetic" || mode === "sandbox") return mode;
  throw new Error("Salt Edge live/production mode is disabled in this concept prototype.");
};

export const assertSandboxProvider = (providerCode: string) => {
  const normalized = providerCode.trim().toLowerCase();
  if (!normalized.includes("fake") && !normalized.includes("sandbox") && !normalized.endsWith("_xf")) {
    throw new Error("Only Salt Edge Fake/Sandbox Providers are allowed.");
  }
};

export const maskAccount = (value: string) => {
  const compact = String(value || "").replace(/\s+/g, "");
  if (compact.length <= 8) return "••••";
  return `${compact.slice(0, 4)}••••••••${compact.slice(-4)}`;
};

export const maskText = (value: string) =>
  String(value || "")
    .replace(
      /\b[A-Z]{2}\d{2}[A-Z0-9]{10,30}\b/gi,
      (account) => maskAccount(account)
    )
    .replace(
      /\b([A-Z0-9._%+-])[A-Z0-9._%+-]*@([A-Z0-9.-]+\.[A-Z]{2,})\b/gi,
      "$1***@$2"
    )
    .replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, "***.***.***.***");

const SECRET_KEY_PATTERN =
  /(secret|app[_-]?id|authorization|api[_-]?key|token|password|payment_url)/i;

export const redactSensitive = (value: unknown): unknown => {
  if (typeof value === "string") return maskText(value);
  if (Array.isArray(value)) return value.map(redactSensitive);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, nested]) => [
        key,
        SECRET_KEY_PATTERN.test(key) && key !== "confirmation_token"
          ? "[REDACTED]"
          : redactSensitive(nested)
      ])
    );
  }
  return value;
};

const canonicalDraft = (draft: PaymentDraft) =>
  JSON.stringify({
    id: draft.id,
    amount: draft.amount,
    currency_code: draft.currency_code,
    creditor_name: draft.creditor_name,
    creditor_iban: draft.creditor_iban,
    description: draft.description,
    end_to_end_id: draft.end_to_end_id,
    template_identifier: draft.template_identifier
  });

export const paymentReviewToken = async (draft: PaymentDraft) => {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`alfa-pulse-review:${canonicalDraft(draft)}`)
  );
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const amountFromMessage = (message: string) => {
  const match = message.replace(",", ".").match(/\b(\d{1,7}(?:\.\d{1,2})?)\b/);
  return match?.[1] ?? "850.00";
};

const currencyFromMessage = (message: string) => {
  const match = message.toUpperCase().match(/\b(EUR|GBP|USD|MDL)\b/);
  return match?.[1] ?? "EUR";
};

const makePaymentDraft = (message: string): PaymentDraft => ({
  id: `draft-${Date.now()}`,
  amount: amountFromMessage(message),
  currency_code: currencyFromMessage(message),
  creditor_name: "Synthetic Demo Supplier S.R.L.",
  creditor_iban: "DE89370400440532013000",
  description: "Synthetic sandbox payment requested in ALFA Pulse concept",
  end_to_end_id: `ALFA-DEMO-${String(Date.now()).slice(-6)}`,
  template_identifier: "SEPA"
});

interface SaltEdgeAdapter {
  mode: SaltEdgeRuntimeMode;
  listPayments(customerId: string): Promise<SaltEdgeListResponse<SaltEdgePayment>>;
  getPayment(paymentId: string): Promise<{ data: SaltEdgePayment }>;
  listVrpConsents(customerId: string): Promise<SaltEdgeListResponse<SaltEdgeVrpConsent>>;
  listConnections(customerId: string): Promise<SaltEdgeListResponse<SaltEdgeConnection>>;
  createPayment(request: Record<string, unknown>): Promise<{
    data: {
      expires_at: string;
      payment_url: string;
      customer_id: string;
      payment_id: string;
    };
  }>;
}

class SyntheticAdapter implements SaltEdgeAdapter {
  mode = "synthetic" as const;
  private payments = syntheticPayments();

  async listPayments() {
    return clone(this.payments);
  }

  async getPayment(paymentId: string) {
    const payment = this.payments.data.find((item) => item.id === paymentId);
    if (!payment) throw new Error("PaymentNotFound");
    return { data: clone(payment) };
  }

  async listVrpConsents() {
    return clone(syntheticVrpConsents());
  }

  async listConnections() {
    return clone(syntheticConnections());
  }

  async createPayment(request: Record<string, any>) {
    const data = request.data;
    assertSandboxProvider(data.provider.code);
    const now = new Date().toISOString();
    const paymentId = `${Date.now()}`.padEnd(18, "0").slice(0, 18);
    const payment: SaltEdgePayment = {
      id: paymentId,
      customer_id: data.customer_id,
      provider_code: data.provider.code,
      provider_name: "Fake Bank with Client Keys",
      refresh_interval: 1800,
      refresh_timeout: 172800,
      status: "initiated",
      raw_provider_status: "RCVD",
      template_identifier: data.template_identifier,
      payment_attributes: {
        ...data.payment_attributes,
        mode: "NORMAL"
      },
      last_attempt: {
        id: `${Number(paymentId.slice(-9)) + 1}`.padStart(18, "7"),
        custom_fields: data.attempt.custom_fields
      },
      created_at: now,
      updated_at: now
    };
    this.payments.data.push(payment);
    return {
      data: {
        expires_at: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
        payment_url: `https://synthetic.invalid/payments/connect?token=masked-${paymentId.slice(-6)}`,
        customer_id: data.customer_id,
        payment_id: paymentId
      }
    };
  }
}

class SandboxHttpAdapter implements SaltEdgeAdapter {
  mode = "sandbox" as const;
  private readonly config: {
    baseUrl: string;
    appId: string;
    secret: string;
  };

  constructor(config: { baseUrl: string; appId: string; secret: string }) {
    this.config = config;
  }

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${this.config.baseUrl}${path}`, {
      ...init,
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "App-id": this.config.appId,
        Secret: this.config.secret,
        ...(init?.headers ?? {})
      }
    });
    const payload = (await response.json()) as T;
    if (!response.ok) {
      throw new Error(`Salt Edge sandbox request failed with ${response.status}.`);
    }
    return payload;
  }

  listPayments(customerId: string) {
    return this.request<SaltEdgeListResponse<SaltEdgePayment>>(
      `/payments?customer_id=${encodeURIComponent(customerId)}&per_page=100`
    );
  }

  getPayment(paymentId: string) {
    return this.request<{ data: SaltEdgePayment }>(
      `/payments/${encodeURIComponent(paymentId)}`
    );
  }

  listVrpConsents(customerId: string) {
    return this.request<SaltEdgeListResponse<SaltEdgeVrpConsent>>(
      `/vrp_consents?customer_id=${encodeURIComponent(customerId)}&per_page=100`
    );
  }

  listConnections(customerId: string) {
    return this.request<SaltEdgeListResponse<SaltEdgeConnection>>(
      `/connections?customer_id=${encodeURIComponent(customerId)}&per_page=100`
    );
  }

  createPayment(request: Record<string, unknown>) {
    return this.request<{
      data: {
        expires_at: string;
        payment_url: string;
        customer_id: string;
        payment_id: string;
      };
    }>("/payments/create", {
      method: "POST",
      body: JSON.stringify(request)
    });
  }
}

const createAdapter = (env: SaltEdgeEnv): SaltEdgeAdapter => {
  const mode = assertSafeMode(env.SALTEDGE_MODE);
  if (mode === "synthetic") return new SyntheticAdapter();
  if (!env.SALTEDGE_APP_ID || !env.SALTEDGE_SECRET) {
    throw new Error("Sandbox mode requires server-side SALTEDGE_APP_ID and SALTEDGE_SECRET.");
  }
  return new SandboxHttpAdapter({
    baseUrl: env.SALTEDGE_BASE_URL || "https://www.saltedge.com/api/v6",
    appId: env.SALTEDGE_APP_ID,
    secret: env.SALTEDGE_SECRET
  });
};

export const getPublicRuntimeInfo = (env: SaltEdgeEnv) => ({
  mode: assertSafeMode(env.SALTEDGE_MODE),
  credentials_configured: Boolean(env.SALTEDGE_APP_ID && env.SALTEDGE_SECRET),
  live_mode: false,
  provider_scope: "fake-or-sandbox-only"
});

const maskPayment = (payment: SaltEdgePayment) => ({
  ...payment,
  customer_id: "synthetic-customer",
  payment_attributes: {
    ...payment.payment_attributes,
    creditor_iban: maskAccount(payment.payment_attributes.creditor_iban),
    debtor_iban: payment.payment_attributes.debtor_iban
      ? maskAccount(payment.payment_attributes.debtor_iban)
      : undefined
  }
});

const maskConnection = (connection: SaltEdgeConnection) => ({
  ...connection,
  customer_id: "synthetic-customer",
  customer_identifier: maskText(connection.customer_identifier),
  last_attempt: {
    ...connection.last_attempt,
    remote_ip: maskText(connection.last_attempt.remote_ip)
  }
});

const maskConsent = (consent: SaltEdgeVrpConsent) => ({
  ...consent,
  customer_id: "synthetic-customer",
  consent_details: {
    ...consent.consent_details,
    creditor_account: maskAccount(consent.consent_details.creditor_account)
  }
});

export const answerAssistant = async (message: string, env: SaltEdgeEnv) => {
  const prompt = maskText(message.trim());
  if (!prompt) throw new Error("message is required");

  const normalized = prompt.toLowerCase();
  const adapter = createAdapter(env);
  const customerId = env.SALTEDGE_CUSTOMER_ID || SYNTHETIC_CUSTOMER_ID;

  const paymentAction =
    /(создай|подготовь|сделай|отправь|create|prepare).*(плат|перевод|payment)/i.test(prompt) ||
    /(плат|перевод|payment).*(\d+).*(eur|gbp|usd|mdl)/i.test(prompt);

  if (paymentAction) {
    const draft = makePaymentDraft(prompt);
    return {
      kind: "payment_review",
      title: "Платёж подготовлен к review",
      summary:
        "Это sandbox/fake действие. До явного подтверждения никакой платёж не создаётся.",
      draft: {
        ...draft,
        creditor_iban: maskAccount(draft.creditor_iban)
      },
      execution_draft: draft,
      confirmation_token: await paymentReviewToken(draft),
      mode: adapter.mode
    };
  }

  if (/(vrp|consent|соглас|истека)/i.test(normalized)) {
    const all = await adapter.listVrpConsents(customerId);
    const now = Date.now();
    const expiring = all.data
      .filter((item) => item.status === "active")
      .map((item) => ({
        ...maskConsent(item),
        days_remaining: Math.ceil(
          (new Date(item.consent_details.valid_until).getTime() - now) / (24 * 60 * 60 * 1000)
        )
      }))
      .filter((item) => item.days_remaining >= 0 && item.days_remaining <= 30)
      .sort((a, b) => a.days_remaining - b.days_remaining);
    return {
      kind: "vrp_expiring",
      title: `${expiring.length} VRP consents требуют внимания`,
      summary: "Показаны активные consents со сроком действия не более 30 дней.",
      items: expiring,
      mode: adapter.mode
    };
  }

  if (/(connection|provider|подключ|провайдер|банк)/i.test(normalized)) {
    const all = await adapter.listConnections(customerId);
    const issues = all.data
      .filter(
        (item) =>
          item.status !== "active" ||
          Boolean(item.last_attempt.fail_error_class) ||
          Boolean(item.last_attempt.fail_message)
      )
      .map(maskConnection);
    return {
      kind: "connection_issues",
      title: `${issues.length} проблемных connections/providers`,
      summary:
        "Приоритет определяется по status, fail_error_class и последней стадии попытки.",
      items: issues,
      mode: adapter.mode
    };
  }

  if (/(плат|payment|статус|ошиб)/i.test(normalized)) {
    const paymentId = prompt.match(/\b\d{18}\b/)?.[0];
    const all = await adapter.listPayments(customerId);
    const payment =
      (paymentId && all.data.find((item) => item.id === paymentId)) ||
      all.data.find((item) => item.status === "failed") ||
      all.data[0];
    if (!payment) throw new Error("PaymentNotFound");
    return {
      kind: "payment_diagnostic",
      title: `Платёж ${payment.id}`,
      summary:
        payment.status === "failed"
          ? "Платёж завершился ошибкой на стороне synthetic provider. Повторять действие автоматически не следует."
          : "Платёж найден; статус приведён без инициирования каких-либо действий.",
      payment: maskPayment(payment),
      mode: adapter.mode
    };
  }

  return {
    kind: "help",
    title: "Чем я могу помочь",
    summary:
      "Спросите про статус платежа, истекающие VRP consents, проблемные connections или подготовьте sandbox-платёж.",
    mode: adapter.mode
  };
};

export const executePayment = async (
  input: {
    draft?: PaymentDraft;
    confirmed?: boolean;
    confirmation_token?: string;
  },
  env: SaltEdgeEnv,
  requestUrl: string
) => {
  if (!input.draft) throw new Error("payment draft is required");
  if (input.confirmed !== true) {
    throw new Error("Explicit confirmation is required before payment creation.");
  }

  const expectedToken = await paymentReviewToken(input.draft);
  if (!input.confirmation_token || input.confirmation_token !== expectedToken) {
    throw new Error("Payment confirmation does not match the reviewed draft.");
  }

  const adapter = createAdapter(env);
  const providerCode = env.SALTEDGE_FAKE_PROVIDER_CODE || "fake_client_xf";
  assertSandboxProvider(providerCode);

  const request = {
    data: {
      payment_attributes: {
        creditor_iban: input.draft.creditor_iban,
        creditor_name: input.draft.creditor_name,
        amount: input.draft.amount,
        currency_code: input.draft.currency_code,
        description: input.draft.description,
        end_to_end_id: input.draft.end_to_end_id
      },
      template_identifier: input.draft.template_identifier,
      customer_id: env.SALTEDGE_CUSTOMER_ID || SYNTHETIC_CUSTOMER_ID,
      provider: {
        code: providerCode,
        include_sandboxes: true
      },
      return_error_class: true,
      return_payment_id: true,
      widget: {
        theme: "dark",
        skip_provider_selection: true,
        show_consent_confirmation: true
      },
      attempt: {
        custom_fields: { source: "alfa-pulse-concept" },
        locale: "en",
        return_to: new URL("/saltedge/", requestUrl).toString()
      }
    }
  };

  const created = await adapter.createPayment(request);
  const payment = await adapter.getPayment(created.data.payment_id);

  return redactSensitive({
    session: created.data,
    payment: maskPayment(payment.data),
    synthetic: adapter.mode === "synthetic",
    live_mode: false
  });
};
