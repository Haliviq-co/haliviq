import Link from 'next/link'
import { PRICING, DISCOUNT_PCT } from '@/lib/pricing-data'
import { cardText, items } from '@/lib/pricing-lists'
import { featureIcon } from '@/lib/feature-icons'
import { ColorIcon } from './PlanParts'

// Plain list of starting prices so every service is readable without switching tabs.
const PAGE: Record<string, string> = {
  web: 'web-development', webai: 'web-development', ecom: 'ecommerce', brand: 'branding', app: 'mobile-apps',
  ai: 'ai', voice: 'ai-voice-agents', crm: 'erp-crm', erp: 'erp-crm', line: 'line-mini-apps', ux: 'ux-ui-design', seo: 'seo-aeo-geo',
}
const LABEL: Record<string, string> = { web: 'ทำเว็บไซต์', webai: 'ทำเว็บไซต์พร้อม AI', ecom: 'ร้านค้าออนไลน์', brand: 'ออกแบบโลโก้และแบรนด์', app: 'ทำแอปมือถือ', ai: 'แชทบอทและ AI Assistant', voice: 'AI รับสายโทรศัพท์', crm: 'ระบบ CRM', erp: 'ระบบ ERP', ux: 'ออกแบบ UX/UI', seo: 'ทำ SEO รายเดือน' }
// Same rounding as the THB cards in PricingPlans.
const sale = (n: number) => {
  if (DISCOUNT_PCT <= 0) return n
  const v = n * (1 - DISCOUNT_PCT / 100)
  const step = v >= 100000 ? 1000 : 500
  return Math.round(v / step) * step
}

export default function PriceListTH() {
  const rows = PRICING.flatMap((s) => {
    const x = s.tiers.find((v) => v.th != null)
    return x && x.th != null && PAGE[s.key] ? [{ key: s.key, label: LABEL[s.key] ?? s.label.th, price: sale(x.th), monthly: x.monthly, time: x.time.th, inc: items(s.key, x, 'th').map(cardText) }] : []
  })
  return (
    <div className="mx-auto mt-20 max-w-5xl">
      <h2 className="font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(1.6rem,3vw,2.2rem)', lineHeight: 1.4 }}>ราคาเริ่มต้นของแต่ละบริการ</h2>
      <p className="mt-3" style={{ color: 'rgb(var(--fg) / 0.85)', lineHeight: 1.8 }}>
        {DISCOUNT_PCT > 0 ? `ราคานี้ลด ${DISCOUNT_PCT}% แล้ว ` : ''}กดชื่อบริการเพื่อดูว่าได้อะไรบ้างและใช้เวลาเท่าไร
      </p>
      <div className="mt-6 rounded-[24px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--card)' }}>
        <div className="hidden md:grid grid-cols-[210px_150px_130px_1fr] gap-5 px-7 py-4" style={{ background: 'var(--bg-1)', color: 'var(--heading)', fontWeight: 600 }} aria-hidden="true">
          <span>บริการ</span><span>ราคาเริ่มต้น</span><span>ระยะเวลา</span><span>สิ่งที่ได้</span>
        </div>
        {rows.map((r) => (
          <div key={r.key} className="grid gap-x-5 gap-y-1.5 px-5 md:px-7 py-5 md:grid-cols-[210px_150px_130px_1fr]" style={{ borderTop: '1px solid var(--line)' }}>
            <Link href={`/th/services/${PAGE[r.key]}`} className="underline" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.05rem' }}>{r.label}</Link>
            <p style={{ color: 'var(--ink)', fontWeight: 600 }}>{r.price.toLocaleString('en-US')} บาท{r.monthly ? '/เดือน' : ''}</p>
            <p style={{ color: 'rgb(var(--fg) / 0.8)' }}>{r.monthly ? 'ทำต่อเนื่องทุกเดือน' : r.time || 'ประเมินตามงาน'}</p>
            <ul className="space-y-1.5">
              {r.inc.map((x) => (
                <li key={x} className="flex gap-2.5 leading-snug" style={{ color: 'rgb(var(--fg) / 0.88)' }}><ColorIcon {...featureIcon(x)} />{x}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
