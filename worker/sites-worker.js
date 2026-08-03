/** Cloudflare Worker entry point used by OpenAI Sites. */
const securityHeaders = {
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
}

function withSecurityHeaders(response) {
  const headers = new Headers(response.headers)

  for (const [name, value] of Object.entries(securityHeaders)) {
    headers.set(name, value)
  }

  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request)

    if (response.status !== 404 || request.method !== 'GET') {
      return withSecurityHeaders(response)
    }

    const acceptsHtml = request.headers.get('accept')?.includes('text/html')
    if (!acceptsHtml) {
      return withSecurityHeaders(response)
    }

    const indexRequest = new Request(new URL('/index.html', request.url), request)
    return withSecurityHeaders(await env.ASSETS.fetch(indexRequest))
  },
}
