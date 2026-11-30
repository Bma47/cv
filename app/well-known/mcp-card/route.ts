const legacyServerCard = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
  version: '1.0',
  protocolVersion: '2025-06-18',
  serverInfo: {
    name: 'logicstack.tech/my-cv-builder',
    title: 'CV Builder public site tools',
    version: '1.0.0',
  },
  description: 'Read-only public information and page discovery for the Arabic and English CV Builder.',
  websiteUrl: 'https://my-cv.logicstack.tech/',
  transport: {
    type: 'streamable-http',
    endpoint: 'https://my-cv.logicstack.tech/api/mcp',
  },
  capabilities: {
    tools: { listChanged: false },
  },
}

export function GET() {
  return new Response(JSON.stringify(legacyServerCard), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
