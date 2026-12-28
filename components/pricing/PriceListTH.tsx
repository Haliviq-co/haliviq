import Link from 'next/link'
import { PRICING, DISCOUNT_PCT } from '@/lib/pricing-data'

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
    return x && x.th != null && PAGE[s.key] ? [{ key: s.key, label: LABEL[s.key] ?? s.label.th, price: sale(x.th), monthly: x.monthly, time: x.time.th, inc: x.inc.th }] : []
  })
  return (
    <div className="mx-auto mt-20 max-w-5xl">
      <h2 className="font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(1.6rem,3vw,2.2rem)', lineHeight: 1.4 }}>ราคาเริ่มต้นของแต่ละบริการ</h2>
      <p className="mt-3" style={{ color: 'rgb(var(--fg) / 0.85)', lineHeight: 1.8 }}>
        {DISCOUNT_PCT > 0 ? `ราคานี้ลด ${DISCOUNT_PCT}% แล้ว ` : ''}กดชื่อบริการเพื่อดูว่าได้อะไรบ้างและใช้เวลาเท่าไร
      </p>
      <ul className="mt-6">
        {rows.map((r) => (
          <li key={r.key} className="grid gap-2 py-5 md:grid-cols-[220px_1fr]" style={{ borderTop: '1px solid rgb(var(--fg) / 0.1)' }}>
            <div>
              <Link href={`/th/services/${PAGE[r.key]}`} className="underline" style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1.1rem' }}>{r.label}</Link>
              <p className="mt-1" style={{ color: 'var(--ink)', fontWeight: 600 }}>เริ่ม {r.price.toLocaleString('en-US')} บาท{r.monthly ? '/เดือน' : ''}</p>
            </div>
            <p style={{ color: 'rgb(var(--fg) / 0.8)', lineHeight: 1.8 }}>{r.inc}{!r.monthly && r.time ? ` · ใช้เวลา ${r.time}` : ''}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
