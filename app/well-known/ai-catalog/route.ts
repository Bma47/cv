const catalog = {
  specVersion: '1.0',
  entries: [
    {
      identifier: 'urn:air:logicstack.tech:mcp:cv-builder',
      type: 'application/mcp-server-card+json',
      url: 'https://my-cv.logicstack.tech/api/mcp/server-card',
    },
  ],
}

export function GET() {
  return new Response(JSON.stringify(catalog), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
