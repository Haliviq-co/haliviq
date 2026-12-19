import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import CostCalculator from '@/components/pricing/CostCalculator'
import { t, type Lang } from '@/lib/i18n'
import { alt, OG_IMAGES } from '@/lib/seo'

export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

export async function generateMetadata(props: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const params = await props.params
  const isEN = params.lang === 'en'
  const title = isEN ? 'Website & App Cost Calculator (Free) | Haliviq' : 'เครื่องคิดราคาทำเว็บ ทำแอป ฟรี | Haliviq'
  const description = isEN
    ? 'Free calculator: pick a website, app, AI assistant, CRM or SEO package and see the starting price in USD, timeline and what is included. Based on our published prices.'
    : 'คิดราคาทำเว็บไซต์ แอปมือถือ LINE Mini App ระบบหลังร้าน และ SEO ได้เองฟรี เลือกสิ่งที่อยากทำ เห็นราคาเริ่มต้นเป็นบาท ระยะเวลา และสิ่งที่ได้ทันที'
  const url = `https://www.haliviq.com/${params.lang}/cost-calculator`
  return {
    title,
    description,
    alternates: alt(url),
    openGraph: { title, description, url, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

const FAQ = {
  th: [
    { q: 'ราคาในเครื่องคิดนี้เป็นราคาจริงไหม', a: 'เป็นราคาเริ่มต้นจริงที่เราใช้เสนอลูกค้า ตรงกับหน้าราคาของเรา ราคาสุดท้ายอาจสูงหรือต่ำกว่านี้ขึ้นกับจำนวนหน้า ฟีเจอร์ และระบบที่ต้องเชื่อม เราจะสรุปราคาให้หลังคุยฟรี 30 นาที' },
    { q: 'ทำไมทำเว็บแต่ละที่ราคาต่างกันมาก', a: 'ส่วนใหญ่ต่างกันที่ขอบเขตงาน เช่น ดีไซน์เฉพาะหรือใช้เทมเพลต มีระบบแก้เนื้อหาเองไหม รองรับสองภาษาไหม และมีระบบชำระเงินหรือสมาชิกไหม ก่อนเทียบราคา ให้ถามก่อนว่าแต่ละที่รวมอะไรบ้าง' },
    { q: 'มีค่าใช้จ่ายรายเดือนอะไรบ้างหลังทำเสร็จ', a: 'ค่าโดเมนและโฮสติ้งจ่ายแยกตามจริง ถ้าอยากให้เราดูแลระบบหรือทำ SEO ต่อ จะเป็นแพ็กเกจรายเดือน ซึ่งเลือกดูในเครื่องคิดนี้ได้' },
  ],
  en: [
    { q: 'Are these real prices?', a: 'Yes. They are the starting prices we quote clients and match our pricing page. The final price depends on pages, features and integrations, and we confirm it after a free 30-minute call.' },
    { q: 'Why do website quotes vary so much between agencies?', a: 'Mostly scope: custom design or a template, a self-edit CMS or not, one language or two, payments or memberships. Before comparing quotes, ask each agency exactly what is included.' },
    { q: 'What ongoing costs should I expect?', a: 'Domain and hosting are billed at cost. If you want us to maintain the system or run SEO, those are monthly packages you can add in the calculator.' },
  ],
}

export default async function Page(props: { params: Promise<{ lang: Lang }> }) {
  const params = await props.params
  const lang = (params.lang === 'en' ? 'en' : 'th') as Lang
  const isEN = lang === 'en'
  const tr = t[lang] as any
  const faq = FAQ[lang]
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: isEN ? 'Website & App Cost Calculator' : 'เครื่องคิดราคาทำเว็บ ทำแอป',
        url: `https://www.haliviq.com/${lang}/cost-calculator`,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: isEN ? 'USD' : 'THB' },
        publisher: { '@type': 'Organization', name: 'Haliviq', url: 'https://www.haliviq.com' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }
  return (
    <>
      <Navbar lang={lang} tr={tr} />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <section className="relative overflow-hidden pt-[120px] pb-24" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>{isEN ? 'Free tool' : 'เครื่องมือฟรี'}</p>
              <h1 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2.2rem,5vw,3.5rem)', lineHeight: 1.15 }}>
                {isEN ? 'How much will your website or app cost?' : 'ทำเว็บ ทำแอป ราคาเท่าไหร่ คิดเองได้เลย'}
              </h1>
              <p className="mx-auto mt-5" style={{ color: 'rgb(var(--fg) / 0.8)', fontSize: '1.1rem', maxWidth: 640 }}>
                {isEN
                  ? 'Pick what you need and see a starting price, timeline and what is included. Numbers come straight from our published packages, not guesses.'
                  : 'เลือกสิ่งที่อยากทำ แล้วดูราคาเริ่มต้น ระยะเวลา และสิ่งที่ได้ทันที ตัวเลขมาจากแพ็กเกจจริงของเรา ไม่ใช่ราคาเดา'}
              </p>
            </div>
            <div className="mt-12">
              <CostCalculator lang={lang} />
            </div>
            <div className="mx-auto mt-16 max-w-3xl">
              <h2 className="text-2xl font-semibold" style={{ color: 'var(--heading)' }}>{isEN ? 'Questions people ask' : 'คำถามที่เจอบ่อย'}</h2>
              <div className="mt-6 space-y-5">
                {faq.map((f) => (
                  <div key={f.q}>
                    <h3 className="font-semibold" style={{ color: 'var(--ink)' }}>{f.q}</h3>
                    <p className="mt-1 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.8)' }}>{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} tr={tr} />
    </>
  )
}
