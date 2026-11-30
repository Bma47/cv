const serverCard = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'logicstack.tech/my-cv-builder',
  version: '1.0.0',
  title: 'CV Builder public site tools',
  description: 'Read-only tools for public CV Builder information and page discovery.',
  websiteUrl: 'https://my-cv.logicstack.tech/',
  remotes: [
    {
      type: 'streamable-http',
      url: 'https://my-cv.logicstack.tech/api/mcp',
      supportedProtocolVersions: ['2025-06-18'],
    },
  ],
}

export function GET() {
  const body = JSON.stringify(serverCard)
  const etag = `"${Buffer.from(body).toString('base64url')}"`

  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'application/mcp-server-card+json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET',
      'Access-Control-Allow-Headers': 'Content-Type, If-None-Match',
      'Access-Control-Expose-Headers': 'ETag',
      'Cache-Control': 'public, max-age=3600',
      ETag: etag,
    },
  })
}
