import {
  executePayment,
  redactSensitive,
  type PaymentDraft,
  type SaltEdgeEnv
} from "./_shared";

export const onRequestPost: PagesFunction<SaltEdgeEnv> = async ({ request, env }) => {
  try {
    const body = (await request.json()) as {
      draft?: PaymentDraft;
      confirmed?: boolean;
      confirmation_token?: string;
    };
    const result = await executePayment(body, env, request.url);
    return Response.json({ data: result }, {
      status: 201,
      headers: { "cache-control": "no-store" }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected payment error";
    const status = /confirmation|required|match/i.test(message) ? 409 : 400;
    return Response.json({ error: redactSensitive(message) }, { status });
  }
};

export const onRequest: PagesFunction<SaltEdgeEnv> = async (context) => {
  if (context.request.method === "POST") return onRequestPost(context);
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "POST" }
  });
};
