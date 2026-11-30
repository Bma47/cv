'use client'

import { useEffect } from 'react'

type PublicTool = {
  name: string
  description: string
  inputSchema: Record<string, unknown>
  annotations: { readOnlyHint: true }
  execute: () => Record<string, unknown>
}

type ModelContext = {
  registerTool: (
    tool: PublicTool,
    options?: { signal?: AbortSignal },
  ) => void | Promise<void>
}

const publicPages = [
  { title: 'Home', url: 'https://my-cv.logicstack.tech/' },
  { title: 'About', url: 'https://my-cv.logicstack.tech/about' },
  { title: 'Contact', url: 'https://my-cv.logicstack.tech/contact' },
  { title: 'Privacy', url: 'https://my-cv.logicstack.tech/privacy' },
  { title: 'Terms', url: 'https://my-cv.logicstack.tech/terms' },
  { title: 'Cookies', url: 'https://my-cv.logicstack.tech/cookies' },
  { title: 'Legal notice', url: 'https://my-cv.logicstack.tech/mentions-legales' },
]

export function SiteWebMcpTools() {
  useEffect(() => {
    const documentContext = (document as Document & { modelContext?: ModelContext }).modelContext
    const navigatorContext = (navigator as Navigator & { modelContext?: ModelContext }).modelContext
    const modelContext = documentContext ?? navigatorContext
    if (!modelContext) return

    const controller = new AbortController()
    const options = { signal: controller.signal }

    const tools: PublicTool[] = [
      {
        name: 'get_public_site_info',
        description: 'Get public information about the Arabic and English CV Builder.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        annotations: { readOnlyHint: true },
        execute: () => ({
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
          pages: publicPages,
          privacy: 'User accounts, CVs, and dashboard data are private and are not exposed by these tools.',
        }),
      },
      {
        name: 'list_public_pages',
        description: 'List public informational and legal pages on the CV Builder website.',
        inputSchema: { type: 'object', properties: {}, additionalProperties: false },
        annotations: { readOnlyHint: true },
        execute: () => ({ pages: publicPages }),
      },
    ]

    for (const tool of tools) {
      try {
        void Promise.resolve(modelContext.registerTool(tool, options)).catch(() => undefined)
      } catch {
        // WebMCP is experimental and may be disabled by the browser.
      }
    }

    return () => controller.abort()
  }, [])

  return null
}
