import { NextResponse } from 'next/server'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const protocolVersion = '2025-06-18'

const tools = [
  {
    name: 'get_public_site_info',
    description: 'Get public information about the Arabic and English CV Builder.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: 'list_public_pages',
    description: 'List public informational and legal pages on the CV Builder website.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
]

const pages = [
  { title: 'Home', url: 'https://my-cv.logicstack.tech/' },
  { title: 'About', url: 'https://my-cv.logicstack.tech/about' },
  { title: 'Contact', url: 'https://my-cv.logicstack.tech/contact' },
  { title: 'Privacy', url: 'https://my-cv.logicstack.tech/privacy' },
  { title: 'Terms', url: 'https://my-cv.logicstack.tech/terms' },
  { title: 'Cookies', url: 'https://my-cv.logicstack.tech/cookies' },
  { title: 'Legal notice', url: 'https://my-cv.logicstack.tech/mentions-legales' },
]

const siteInfo = {
  name: 'CV Builder',
  description:
    'A free web application for creating, editing, previewing, and downloading Arabic or English CVs as PDF.',
  languages: ['Arabic', 'English'],
  provider: 'Nakhla Foundation for Motherhood and Childhood Care and Development',
  contact: {
    email: 'info@nakhla-found.com',
    phone: '+33759889586',
    url: 'https://my-cv.logicstack.tech/contact',
  },
  pages,
  privacy:
    'User accounts, CVs, and dashboard data are private and are not exposed by these public read-only tools.',
}

function jsonResponse(body: unknown, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store',
    },
  })
}

function rpcError(id: string | number | null, code: number, message: string) {
  return jsonResponse({ jsonrpc: '2.0', id, error: { code, message } }, 400)
}

export function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version',
      'Access-Control-Max-Age': '86400',
    },
  })
}

export function GET() {
  return new Response('This MCP endpoint accepts Streamable HTTP POST requests.', {
    status: 405,
    headers: {
      Allow: 'POST, OPTIONS',
      'Access-Control-Allow-Origin': '*',
      'Content-Type': 'text/plain; charset=utf-8',
    },
  })
}

export async function POST(request: Request) {
  let message: unknown
  try {
    message = await request.json()
  } catch {
    return rpcError(null, -32700, 'Parse error')
  }

  if (!message || typeof message !== 'object' || Array.isArray(message)) {
    return rpcError(null, -32600, 'Invalid Request')
  }

  const rpc = message as {
    jsonrpc?: unknown
    id?: unknown
    method?: unknown
    params?: Record<string, unknown>
  }
  const hasId = Object.prototype.hasOwnProperty.call(rpc, 'id')
  const id = typeof rpc.id === 'string' || typeof rpc.id === 'number' ? rpc.id : null
  if (rpc.jsonrpc !== '2.0' || typeof rpc.method !== 'string') {
    return rpcError(id, -32600, 'Invalid Request')
  }

  if (rpc.method.startsWith('notifications/')) {
    return new Response(null, {
      status: 202,
      headers: { 'Access-Control-Allow-Origin': '*' },
    })
  }

  if (!hasId || id === null) {
    return rpcError(null, -32600, 'Requests must include a string or numeric id')
  }

  if (rpc.method === 'initialize') {
    const requestedVersion = rpc.params?.protocolVersion
    return jsonResponse({
      jsonrpc: '2.0',
      id,
      result: {
        protocolVersion: requestedVersion === protocolVersion ? requestedVersion : protocolVersion,
        capabilities: { tools: { listChanged: false } },
        serverInfo: {
          name: 'logicstack.tech/my-cv-builder',
          title: 'CV Builder public site tools',
          version: '1.0.0',
        },
        instructions:
          'This server provides read-only public website information. It cannot access or modify user accounts or CVs.',
      },
    })
  }

  if (rpc.method === 'ping') {
    return jsonResponse({ jsonrpc: '2.0', id, result: {} })
  }

  if (rpc.method === 'tools/list') {
    return jsonResponse({ jsonrpc: '2.0', id, result: { tools } })
  }

  if (rpc.method === 'tools/call') {
    const name = rpc.params?.name
    if (name === 'get_public_site_info') {
      return jsonResponse({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify(siteInfo) }] },
      })
    }
    if (name === 'list_public_pages') {
      return jsonResponse({
        jsonrpc: '2.0',
        id,
        result: { content: [{ type: 'text', text: JSON.stringify({ pages }) }] },
      })
    }
    return rpcError(id, -32602, 'Unknown tool')
  }

  return jsonResponse({
    jsonrpc: '2.0',
    id,
    error: { code: -32601, message: 'Method not found' },
  }, 200)
}
