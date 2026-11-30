import { NextRequest, NextResponse } from 'next/server'

export function proxy(request: NextRequest) {
  const acceptsMarkdown = request.headers
    .get('accept')
    ?.toLowerCase()
    .includes('text/markdown')

  if (request.nextUrl.pathname === '/' && acceptsMarkdown) {
    return NextResponse.rewrite(new URL('/homepage.md', request.url))
  }

  if (request.nextUrl.pathname === '/.well-known/mcp/server-card.json') {
    return NextResponse.rewrite(new URL('/well-known/mcp-card', request.url))
  }

  if (request.nextUrl.pathname === '/.well-known/ai-catalog.json') {
    return NextResponse.rewrite(new URL('/well-known/ai-catalog', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/.well-known/mcp/server-card.json', '/.well-known/ai-catalog.json'],
}
