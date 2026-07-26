import { getPublicRuntimeInfo, redactSensitive, type SaltEdgeEnv } from "./_shared";

export const onRequestGet: PagesFunction<SaltEdgeEnv> = async ({ env }) =>
  Response.json(redactSensitive(getPublicRuntimeInfo(env)), {
    headers: { "cache-control": "no-store" }
  });

export const onRequest: PagesFunction<SaltEdgeEnv> = async (context) => {
  if (context.request.method === "GET") return onRequestGet(context);
  return new Response("Method Not Allowed", {
    status: 405,
    headers: { Allow: "GET" }
  });
};
