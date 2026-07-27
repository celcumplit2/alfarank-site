# Salt Edge AI Operations Concept

Демонстрационный sandbox-ready прототип ALFA Pulse публикуется на:

```text
https://saltedge.alfarank.com
```

Это не официальный продукт Salt Edge и не production banking application. По
умолчанию приложение работает только на синтетических данных, повторяющих
используемый поднабор публичных Salt Edge API v6 contracts.

Визуальный язык прототипа опирается на актуальные публичные паттерны Salt Edge:
геометрическую плотную типографику, navy/cobalt/coral палитру, холодные светлые
поверхности и компактные радиусы. Логотип Salt Edge, брендовые иллюстрации и
официальные product assets не копируются; маркировка ALFA Pulse и статус
неофициального synthetic concept остаются видимыми на каждом экране.

## Архитектура

```text
saltedge.alfarank.com
  -> Cloudflare Pages /saltedge/
  -> /api/saltedge/*
  -> synthetic adapter (default)
  -> Salt Edge sandbox HTTP adapter (only after test credentials)
```

Основные файлы:

- `src/pages/saltedge/index.astro` — продуктовый экран, AI Assistant, review card и Audit Log;
- `functions/api/saltedge/assistant.ts` — read-only assistant orchestration;
- `functions/api/saltedge/payment.ts` — единственная write-action;
- `functions/api/saltedge/runtime.ts` — безопасная публичная runtime-информация;
- `functions/api/saltedge/_shared.ts` — контракты, synthetic fixtures, masking,
  guardrails и server-side adapter;
- `tests/saltedge-guardrails.test.ts` — проверки критических ограничений;
- `config/saltedge-sandbox.env.example` — шаблон server-side variables без секретов.

Внешний LLM в прототипе не вызывается. Естественные запросы разбираются
детерминированным intent layer, поэтому Salt Edge credentials не могут попасть
в model prompt.

## Доступные сценарии

1. Поиск платежа и объяснение `status`, `raw_provider_status` и synthetic
   callback error.
2. Активные VRP consents с `consent_details.valid_until` в пределах 30 дней.
3. Проблемные Connections по `status`, `last_attempt.fail_error_class`,
   `fail_message` и `last_stage`.
4. Payment review с обязательным checkbox и server-side подтверждением перед
   `POST /payments/create`.
5. Session Audit Log запросов, guardrail-решений, подтверждений и результатов.

## Guardrails

- `SALTEDGE_MODE` принимает только `synthetic` или `sandbox`;
- `live`, `production` и другие значения завершаются ошибкой;
- payment endpoint требует `confirmed: true` и proof, связанный с просмотренным draft;
- provider code обязан содержать `fake`, `sandbox` или оканчиваться на `_xf`;
- `App-id` и `Secret` читаются только Cloudflare Pages Function;
- аккаунты/IBAN, email и IP маскируются до отображения и Audit Log;
- sandbox action всегда передаёт `provider.include_sandboxes: true`;
- реальные платежи и Live Providers намеренно не поддерживаются.

Проверка:

```bash
npm run qa:saltedge
npm run build
npx astro check
```

## Переключение на Salt Edge Fake/Sandbox Providers

После получения Pending/Test access потребуются:

- API v6 service `App-id`;
- API v6 service `Secret`;
- `customer_id` синтетического Test Customer;
- код доступного Fake/Sandbox Provider;
- при необходимости HTTPS callback/return URLs в Salt Edge Client Dashboard.

Далее:

1. Скопировать имена из `config/saltedge-sandbox.env.example` в encrypted
   Cloudflare Pages production variables.
2. Установить `SALTEDGE_MODE=sandbox`.
3. Задать `SALTEDGE_APP_ID`, `SALTEDGE_SECRET`, `SALTEDGE_CUSTOMER_ID` и
   `SALTEDGE_FAKE_PROVIDER_CODE`.
4. Оставить `SALTEDGE_BASE_URL=https://www.saltedge.com/api/v6`.
5. Через server-side adapter проверить:
   - `GET /payments?customer_id=...`;
   - `GET /vrp_consents?customer_id=...`;
   - `GET /connections?customer_id=...`;
   - `POST /payments/create` только с Fake/Sandbox Provider.
6. Настроить и проверить signed callbacks для асинхронных статусов.
7. Не включать Live Providers. Production banking требует отдельного
   security/compliance review и находится вне scope прототипа.

Источник истины:

- <https://docs.saltedge.com/v6/>
- <https://docs.saltedge.com/v6/api_reference/>
