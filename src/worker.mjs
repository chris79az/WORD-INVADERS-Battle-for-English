const routes = new Map([
  ["/api/vocabulary", ["/v1/words", ["GET"]]],
  ["/api/catalog", ["/v1/word-invaders/catalog", ["GET"]]],
  ["/api/session", ["/v1/word-invaders/session", ["GET", "POST", "DELETE"]]],
  ["/api/answers", ["/v1/word-invaders/answers", ["POST"]]],
  ["/api/sync", ["/v1/word-invaders/sync", ["POST"]]],
]);
const cookie = "__Host-word-invaders";
const noCache = { "Cache-Control": "no-store" };
const fail = (error, status) => Response.json({ error }, { status, headers: noCache });
const sessionCookie = (token, age) => `${cookie}=${token}; Max-Age=${age}; Path=/; HttpOnly; Secure; SameSite=Strict`;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/profile-options") {
      if (request.method !== "GET") return new Response(null, { status: 405, headers: { Allow: "GET" } });
      if (url.hostname !== env.PROFILE_OPTIONS_HOST) return Response.json({ names: [] }, { headers: noCache });
      try {
        const names = JSON.parse(env.PROFILE_OPTIONS ?? "[]");
        if (!Array.isArray(names) || !names.every(name => typeof name === "string" && name.length > 0 && name.length <= 40)) {
          return fail("temporary_unavailable", 503);
        }
        return Response.json({ names }, { headers: noCache });
      } catch {
        return fail("temporary_unavailable", 503);
      }
    }
    const route = routes.get(url.pathname);
    if (!route) return env.ASSETS.fetch(request);
    const [path, methods] = route;
    if (!methods.includes(request.method)) {
      return new Response(null, { status: 405, headers: { Allow: methods.join(", ") } });
    }
    if (request.method !== "GET" && request.headers.get("origin") !== url.origin) {
      return fail("invalid_origin", 403);
    }
    if (!env.LEARNING_BACKEND) return fail("temporary_unavailable", 503);
    const headers = new Headers();
    const token = request.headers.get("cookie")?.match(/(?:^|;\s*)__Host-word-invaders=([0-9a-f]{64})(?:;|$)/)?.[1];
    if (token) headers.set("Authorization", "Bearer " + token);
    let body;
    if (request.method === "POST") {
      if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
        return fail("invalid_request", 415);
      }
      const reader = request.body?.getReader();
      if (!reader) return fail("invalid_request", 400);
      const buffer = new Uint8Array(url.pathname === "/api/sync" ? 24000 : 2000);
      let offset = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (offset + value.length > buffer.length) {
          await reader.cancel();
          return fail("invalid_request", 413);
        }
        buffer.set(value, offset);
        offset += value.length;
      }
      body = buffer.subarray(0, offset);
      headers.set("Content-Type", "application/json");
    }
    if (url.pathname === "/api/session" && request.method === "POST") {
      headers.set("X-Word-Invaders-Client", request.headers.get("CF-Connecting-IP") ?? "local");
    }
    try {
      const result = await env.LEARNING_BACKEND.fetch("https://learning-backend" + path, {
        method: request.method, headers, body,
      });
      if (url.pathname === "/api/session") {
        if (request.method === "POST" && result.ok) {
          const { token: issued } = await result.json();
          if (!/^[0-9a-f]{64}$/.test(issued)) return fail("temporary_unavailable", 503);
          return new Response(null, { status: 204, headers: {
            ...noCache, "Set-Cookie": sessionCookie(issued, 30 * 24 * 60 * 60),
          } });
        }
        if (request.method === "DELETE" && (result.ok || result.status === 401)) {
          return new Response(null, { status: 204, headers: { ...noCache, "Set-Cookie": sessionCookie("", 0) } });
        }
      }
      const responseHeaders = new Headers(noCache);
      const contentType = result.headers.get("content-type");
      if (contentType) responseHeaders.set("Content-Type", contentType);
      return new Response(result.body, { status: result.status, headers: responseHeaders });
    } catch {
      return fail("temporary_unavailable", 503);
    }
  },
};
