export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);

    if (env.NOINDEX !== "true") return response;

    const headers = new Headers(response.headers);
    headers.set("X-Robots-Tag", "noindex, nofollow");

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};
