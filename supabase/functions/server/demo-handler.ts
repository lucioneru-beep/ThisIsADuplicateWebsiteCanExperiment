import { demoCatalog } from "./demo-catalog.ts";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
};

export function handleDemoRequest(request: Request): Response {
  const path = new URL(request.url).pathname.replace(/^(?:\/functions\/v1)?\/(?:server|make-server-63cffc09)(?=\/)/, "");
  const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: cors });

  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (request.method !== "GET") {
    return Response.json({ error: "NexaBox demo is read-only" }, {
      status: 405,
      headers: { ...cors, Allow: "GET, OPTIONS" },
    });
  }
  if (path === "/health") return reply({ status: "ok", mode: "nexabox-demo" });
  if (path === "/demo-catalog") return reply({ mode: "nexabox-demo", products: demoCatalog });
  return reply({ error: "Not found" }, 404);
}
