import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PricingPlans from '@/components/pricing/PricingPlans'
import PriceListTH from '@/components/pricing/PriceListTH'
import { t, type Lang } from '@/lib/i18n'
import { alt, OG_IMAGES } from '@/lib/seo'

export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

export async function generateMetadata(props: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const params = await props.params
  const isEN = params.lang === 'en'
  const title = isEN ? 'Pricing and Packages | Haliviq' : 'ราคาทำเว็บไซต์ แอป โลโก้ และระบบ AI | Haliviq'
  const description = isEN
    ? 'Starting prices in USD for websites, e-commerce, branding, mobile apps, AI assistants, CRM, ERP, SEO and support. Fixed quote after a free 30-minute call.'
    : 'ราคาเริ่มต้นรับทำเว็บไซต์ อีคอมเมิร์ซ แบรนดิ้ง แอปมือถือ AI Assistant CRM ERP SEO และดูแลระบบ เป็นเงินบาท สรุปราคาจริงหลังคุยฟรี 30 นาที'
  const url = `https://www.haliviq.com/${params.lang}/pricing`
  return {
    title,
    description,
    alternates: alt(url),
    openGraph: { title, description, url, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

export default async function Page(props: { params: Promise<{ lang: Lang }> }) {
  const params = await props.params
  const lang = (params.lang === 'en' ? 'en' : 'th') as Lang
  const isEN = lang === 'en'
  const tr = t[lang] as any
  return (
    <>
      <Navbar lang={lang} tr={tr} />
      <main>
        <section className="relative overflow-hidden pt-[120px] pb-24" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>{isEN ? 'Pricing' : 'ราคา'}</p>
              <h1 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2.2rem,5vw,3.75rem)', lineHeight: 1.1 }}>
                {isEN ? 'Choose the package that fits your business' : 'ราคาทำเว็บไซต์ แอป โลโก้ และระบบ AI'}
              </h1>
              <p className="mx-auto mt-5" style={{ color: 'rgb(var(--fg) / 0.8)', fontSize: '1.1rem', maxWidth: 640 }}>
                {isEN
                  ? 'Starting prices for every service. Your final quote comes after a free 30-minute call, once we understand the work.'
                  : 'ราคาเริ่มต้นของทุกบริการ ราคาจริงจะสรุปหลังคุยฟรี 30 นาที เมื่อเราเข้าใจงานของคุณแล้ว'}
              </p>
            </div>
            <p className="mt-6 text-center">
              <a href={`/${lang}/cost-calculator`} className="underline" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                {isEN ? 'Need several services? Add them up with the cost calculator →' : 'อยากทำหลายอย่าง? รวมราคาด้วยเครื่องคิดราคา →'}
              </a>
            </p>
            <p className="mt-3 text-center">
              <a href={isEN ? '/en/services/thai-restaurant-marketing-usa' : '/th/services/monthly-website'} className="underline" style={{ color: 'var(--accent)', fontWeight: 600 }}>
                {isEN ? 'Run a Thai restaurant? See monthly website plans from $99 →' : 'ร้านอาหารหรือร้านเล็ก? ดูเว็บรายเดือน เริ่ม 990 บาท →'}
              </a>
            </p>
            <div className="mt-12">
              <PricingPlans lang={lang} />
            </div>
            {!isEN && <PriceListTH />}
            <p className="mx-auto mt-10 max-w-3xl text-center text-sm" style={{ color: 'rgb(var(--fg) / 0.55)' }}>
              {isEN
                ? 'Prices are starting points and exclude sales tax where it applies. Domain, hosting and third-party services are billed separately. You own all code and accounts.'
                : 'ราคาเป็นราคาเริ่มต้น ยังไม่รวม VAT ค่าโดเมน โฮสติ้ง และบริการภายนอกคิดแยก ลูกค้าเป็นเจ้าของโค้ดและบัญชีทั้งหมด'}
            </p>
            {isEN && (
              <p className="mx-auto mt-3 max-w-3xl text-center text-sm" style={{ color: 'rgb(var(--fg) / 0.55)' }}>
                Website design in your city:{' '}
                <a href="/en/web-design" className="underline" style={{ color: 'var(--accent)' }}>Washington, California, Texas, Florida, New York and Georgia</a>
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer lang={lang} tr={tr} />
    </>
  )
}
