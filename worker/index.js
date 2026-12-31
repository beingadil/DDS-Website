// Freebuff Sites supplies the ASSETS binding for the built website.
const HASHED_IMAGE_PREFIX = "/sites/digital-dental-solution/images/opt/";

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const { pathname } = new URL(request.url);
    if (response.status === 200 && pathname.startsWith(HASHED_IMAGE_PREFIX)) {
      const headers = new Headers(response.headers);
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }
    return response;
  },
}
