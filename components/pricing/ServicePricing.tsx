import Link from 'next/link'
import { type Lang } from '@/lib/i18n'
import PricingPlans from './PricingPlans'
import { PRICING } from '@/lib/pricing-data'

/** Package pricing section for a service page. keys are service keys from lib/pricing-data.ts. */
export default function ServicePricing({ lang, keys }: { lang: Lang; keys: string[] }) {
  const isEN = lang === 'en'
  // Hide the section when none of these services is sold in this page's market (THB on Thai pages, USD on English pages).
  const sold = keys.some((k) => PRICING.find((s) => s.key === k)?.tiers.some((t) => (isEN ? t.us : t.th) != null))
  if (!sold) return null
  return (
    <section id="pricing" className="relative py-20 lg:py-28" style={{ background: 'var(--bg)' }}>
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>{isEN ? 'Pricing' : 'ราคาแพ็กเกจ'}</p>
          <h2 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2rem,4.2vw,3.25rem)', lineHeight: 1.15 }}>
            {isEN ? 'Choose the package that fits' : 'เลือกแพ็กเกจที่เหมาะกับคุณ'}
          </h2>
          <p className="mx-auto mt-4" style={{ color: 'rgb(var(--fg) / 0.8)', fontSize: '1.05rem', maxWidth: 620 }}>
            {isEN
              ? 'Starting prices. Your final quote follows a free 30-minute call.'
              : 'ราคาเริ่มต้น ราคาจริงสรุปหลังคุยฟรี 30 นาที'}
          </p>
        </div>
        <div className="mt-10">
          <PricingPlans lang={lang} keys={keys} />
        </div>
        <p className="mt-8 text-center text-sm" style={{ color: 'rgb(var(--fg) / 0.55)' }}>
          {isEN ? 'Prices exclude sales tax where it applies. ' : 'ราคายังไม่รวม VAT '}
          <Link href={`/${lang}/pricing`} className="underline" style={{ color: 'var(--accent)' }}>{isEN ? 'See all services and prices' : 'ดูราคาทุกบริการ'}</Link>
        </p>
      </div>
    </section>
  )
}
