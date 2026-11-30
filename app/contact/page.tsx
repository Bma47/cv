import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact | تواصل معنا — CV Builder',
  description:
    'Contact Nakhla Foundation about the CV Builder platform by email or telephone.',
  alternates: { canonical: '/contact' },
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const isEn = lang === 'en'

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16" dir={isEn ? 'ltr' : 'rtl'}>
      <article className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-sm md:p-12">
        <h1 className="mb-4 text-3xl font-bold">
          {isEn ? 'Contact us' : 'تواصل معنا'}
        </h1>
        <p className="mb-8 leading-8 text-slate-700">
          {isEn
            ? 'For questions or suggestions about CV Builder, contact Nakhla Foundation.'
            : 'للاستفسارات أو المقترحات المتعلقة بمنصة بناء السيرة الذاتية، تواصل مع مؤسسة نخلة.'}
        </p>
        <address className="not-italic leading-9">
          <p>
            <span className="font-semibold">{isEn ? 'Email: ' : 'البريد الإلكتروني: '}</span>
            <a className="text-primary underline" href="mailto:info@nakhla-found.com">
              info@nakhla-found.com
            </a>
          </p>
          <p>
            <span className="font-semibold">{isEn ? 'Phone: ' : 'الهاتف: '}</span>
            <a className="text-primary underline" href="tel:+33759889586">
              +33 7 59 88 95 86
            </a>
          </p>
          <p>
            <span className="font-semibold">{isEn ? 'Organization: ' : 'الجهة: '}</span>
            <a
              className="text-primary underline"
              href="https://www.nakhla-found.com/"
              rel="noopener noreferrer"
              target="_blank"
            >
              {isEn ? 'Nakhla Foundation' : 'مؤسسة نخلة'}
            </a>
          </p>
        </address>
      </article>
    </main>
  )
}
