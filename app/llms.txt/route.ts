const llmsText = `# CV Builder

> A free web application by Nakhla Foundation for creating, editing, previewing, and downloading professional CVs in Arabic and English.

## Public pages

- [Home](https://my-cv.logicstack.tech/): CV Builder overview and features.
- [About](https://my-cv.logicstack.tech/about): About the platform and its provider.
- [Contact](https://my-cv.logicstack.tech/contact): Public email and telephone contact details.
- [Privacy](https://my-cv.logicstack.tech/privacy): Privacy information.
- [Terms](https://my-cv.logicstack.tech/terms): Terms of use.
- [Cookies](https://my-cv.logicstack.tech/cookies): Cookie information.
- [Legal notice](https://my-cv.logicstack.tech/mentions-legales): Legal and publisher information.
- [Sitemap](https://my-cv.logicstack.tech/sitemap.xml): Public URLs.

## Capabilities

- Create and edit a CV in Arabic or English.
- Choose a template and customize its appearance.
- Preview and download the CV as a PDF.

## Contact

- Email: <mailto:info@nakhla-found.com>
- Phone: <tel:+33759889586>
- Organization: [Nakhla Foundation](https://www.nakhla-found.com/)

## Privacy

CVs, account data, and dashboard content are private and require authentication. They are not public content and are not exposed through agent tools.
`

export function GET() {
  return new Response(llmsText, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
