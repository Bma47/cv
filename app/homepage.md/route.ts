const homepageMarkdown = `# CV Builder | بناء السيرة الذاتية

Create, edit, preview, and download a professional CV in Arabic or English.

منصة مجانية لإنشاء السيرة الذاتية وتعديلها ومعاينتها وتنزيلها بالعربية أو الإنجليزية.

## Features

- Arabic and English CVs
- Editable Modern, Minimal, Classic, and Executive templates
- Color and typography customization
- Live preview and PDF download

## Public pages

- [About](https://my-cv.logicstack.tech/about)
- [Contact](https://my-cv.logicstack.tech/contact)
- [Privacy](https://my-cv.logicstack.tech/privacy)
- [Terms](https://my-cv.logicstack.tech/terms)
- [Cookies](https://my-cv.logicstack.tech/cookies)
- [Legal notice](https://my-cv.logicstack.tech/mentions-legales)
- [Sitemap](https://my-cv.logicstack.tech/sitemap.xml)
- [LLMs.txt](https://my-cv.logicstack.tech/llms.txt)

## Provider and contact

Provided by [Nakhla Foundation](https://www.nakhla-found.com/).

- Email: [info@nakhla-found.com](mailto:info@nakhla-found.com)
- Phone: [+33 7 59 88 95 86](tel:+33759889586)

CVs, account information, and dashboard content are private and require authentication.
`

export function GET() {
  return new Response(homepageMarkdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
      Vary: 'Accept',
    },
  })
}
