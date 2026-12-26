export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== "/api/vocabulary") {
      return env.ASSETS.fetch(request);
    }

    if (request.method !== "GET") {
      return new Response(null, { status: 405, headers: { Allow: "GET" } });
    }

    if (env.LEARNING_BACKEND) {
      try {
        const response = await env.LEARNING_BACKEND.fetch("https://learning-backend/v1/words");
        if (response.ok) return response;
      } catch {
        // The game can use its bundled example words while the catalog is unavailable.
      }
    }

    return Response.json({ error: "vocabulary_unavailable" }, {
      status: 503,
      headers: { "Cache-Control": "no-store" },
    });
  },
};
