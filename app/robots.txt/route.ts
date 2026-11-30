const robotsTxt = `User-agent: *
Allow: /
Disallow: /dashboard
Disallow: /builder
Disallow: /auth

Sitemap: https://my-cv.logicstack.tech/sitemap.xml
Content-Signal: search=yes, ai-train=no
`

export function GET() {
  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
