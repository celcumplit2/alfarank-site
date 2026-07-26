import { answerAssistant, redactSensitive, type SaltEdgeEnv } from "./_shared";

export const onRequestPost: PagesFunction<SaltEdgeEnv> = async ({ request, env }) => {
  try {
    const body = (await request.json()) as { message?: string };
    const result = await answerAssistant(body.message || "", env);
    return Response.json(result, {
      headers: { "cache-control": "no-store" }
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unexpected assistant error";
    return Response.json({ error: redactSensitive(message) }, { status: 400 });
  }
};

export const onRequest: PagesFunction<SaltEdgeEnv> = async (context) => {
  if (context.request.method === "POST") return onRequestPost(context);
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "POST" }
  });
};
