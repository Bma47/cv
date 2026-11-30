import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About the CV Builder | منصة بناء السيرة الذاتية',
  description:
    'Learn about the free Arabic and English CV Builder provided by Nakhla Foundation.',
  alternates: { canonical: '/about' },
}

export default async function AboutPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>
}) {
  const { lang } = await searchParams
  const isEn = lang === 'en'

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16" dir={isEn ? 'ltr' : 'rtl'}>
      <article className="mx-auto max-w-3xl rounded-2xl border bg-white p-8 shadow-sm md:p-12">
        <h1 className="mb-6 text-3xl font-bold">
          {isEn ? 'About the CV Builder' : 'عن منصة بناء السيرة الذاتية'}
        </h1>
        <p className="mb-5 leading-8 text-slate-700">
          {isEn
            ? 'CV Builder is a free web application for creating, editing, and downloading professional resumes in Arabic or English. It offers editable templates, live previews, and PDF export.'
            : 'منصة بناء السيرة الذاتية تطبيق ويب مجاني يساعدك على إنشاء سيرتك الذاتية وتعديلها وتنزيلها بالعربية أو الإنجليزية. توفر قوالب قابلة للتخصيص ومعاينة مباشرة وتصديرًا بصيغة PDF.'}
        </p>
        <p className="leading-8 text-slate-700">
          {isEn ? 'The platform is provided by ' : 'تقدم المنصة '}
          <a
            className="font-semibold text-primary underline"
            href="https://www.nakhla-found.com/"
            rel="noopener noreferrer"
            target="_blank"
          >
            {isEn
              ? 'Nakhla Foundation for Motherhood and Childhood Care and Development'
              : 'مؤسسة نخلة لتنمية ورعاية الأمومة والطفولة'}
          </a>
          {isEn
            ? ' to support students, young people, and job seekers.'
            : ' دعمًا للطلاب والشباب والباحثين عن العمل.'}
        </p>
      </article>
    </main>
  )
}
