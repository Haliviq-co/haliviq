'use client'
import { useState } from 'react'
import Link from 'next/link'
import { type Lang } from '@/lib/i18n'
import { PRICING, DISCOUNT_PCT, type Market, type Tier } from '@/lib/pricing-data'

const COPY = {
  th: {
    market: 'ราคาสำหรับ', th: 'ประเทศไทย (บาท)', us: 'สหรัฐอเมริกา (USD)',
    from: 'เริ่มต้น', perMonth: '/เดือน', save: (p: number) => `ลด ${p}%`, time: 'ระยะเวลา',
    more: 'ดูรายละเอียดแพ็กเกจ', less: 'ซ่อนรายละเอียด', fit: 'เหมาะกับ', inc: 'ได้อะไรบ้าง', exc: 'ไม่รวม',
    cta: 'ขอใบเสนอราคา', popular: 'ยอดนิยม', custom: 'ประเมินราคาตามงาน',
    noMarket: 'บริการนี้ยังไม่เปิดในตลาดนี้ ติดต่อทีมเพื่อสอบถามได้',
  },
  en: {
    market: 'Prices for', th: 'Thailand (THB)', us: 'United States (USD)',
    from: 'From', perMonth: '/mo', save: (p: number) => `Save ${p}%`, time: 'Timeline',
    more: 'View package details', less: 'Hide details', fit: 'Best for', inc: "What's included", exc: 'Not included',
    cta: 'Get a quote', popular: 'Most popular', custom: 'Priced to scope',
    noMarket: 'This service is not offered in this market yet. Contact the team to ask.',
  },
}

const nice = (n: number, m: Market) => {
  const step = m === 'th' ? (n >= 100000 ? 1000 : 500) : n >= 10000 ? 100 : n >= 1000 ? 50 : 10
  return Math.round(n / step) * step
}
const money = (n: number, m: Market) => (m === 'th' ? '฿' : '$') + n.toLocaleString('en-US')

function Card({ tier, m, lang, i, count }: { tier: Tier; m: Market; lang: Lang; i: number; count: number }) {
  const c = COPY[lang]
  const [open, setOpen] = useState(false)
  const base = m === 'th' ? tier.th : tier.us
  if (base == null) return null
  const sale = DISCOUNT_PCT > 0 ? nice(base * (1 - DISCOUNT_PCT / 100), m) : base
  const popular = count >= 3 && i === 1
  const inc = tier.inc[lang]
  const list = inc.includes(', ') ? inc.split(', ') : null
  return (
    <div
      className="relative flex flex-col rounded-[28px] p-7 text-center"
      style={{
        background: 'rgb(var(--fg) / 0.03)',
        border: popular ? '1.5px solid var(--accent)' : '1px solid rgb(var(--fg) / 0.12)',
        boxShadow: popular ? '0 0 0 4px rgb(169 156 248 / 0.12)' : undefined,
      }}
    >
      <div className="mx-auto mb-4 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: popular ? 'var(--accent)' : 'rgb(var(--fg) / 0.9)', color: popular ? 'var(--on-accent)' : 'var(--bg)' }}>
        {popular ? c.popular : tier.time[lang] ? `${c.time} ${tier.time[lang]}` : c.custom}
      </div>
      <h3 className="text-2xl font-semibold" style={{ color: 'var(--accent)' }}>{tier.name}</h3>

      <div className="mt-4 flex items-center justify-center gap-2">
        {DISCOUNT_PCT > 0 && <span className="text-sm line-through" style={{ color: 'rgb(var(--fg) / 0.5)' }}>{money(base, m)}</span>}
        {DISCOUNT_PCT > 0 && <span className="rounded-md px-2 py-0.5 text-xs font-bold" style={{ background: 'rgb(83 195 215 / 0.15)', color: 'var(--accent-2)' }}>{c.save(DISCOUNT_PCT)}</span>}
      </div>
      <div className="mt-1 font-semibold" style={{ color: 'var(--ink)' }}>
        <span className="text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.from} </span>
        <span className="text-3xl">{money(sale, m)}</span>
        {tier.monthly && <span className="text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.perMonth}</span>}
      </div>
      {popular && tier.time[lang] && <div className="mt-1 text-sm" style={{ color: 'rgb(var(--fg) / 0.6)' }}>{c.time} {tier.time[lang]}</div>}

      {tier.fit[lang] && <p className="mt-5 text-[15px] leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.85)' }}>{tier.fit[lang]}</p>}

      <div className="mt-auto pt-6">
        <Link href={`/${lang}/contact`} className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>
          {c.cta} <span aria-hidden>→</span>
        </Link>
      </div>

      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-5 inline-flex items-center justify-center gap-2 text-sm font-medium" style={{ color: 'var(--ink)' }}>
        {open ? c.less : c.more}
        <span className="grid h-5 w-5 place-items-center rounded-full text-xs" style={{ background: 'rgb(var(--fg) / 0.9)', color: 'var(--bg)' }}>{open ? '−' : '+'}</span>
      </button>

      {open && (
        <div className="mt-5 border-t pt-5 text-left text-sm leading-relaxed" style={{ borderColor: 'rgb(var(--fg) / 0.12)', color: 'rgb(var(--fg) / 0.85)' }}>
          {inc && (
            <>
              <div className="mb-2 font-semibold" style={{ color: 'var(--ink)' }}>{c.inc}</div>
              {list ? (
                <ul className="space-y-1.5">
                  {list.map((x, k) => (
                    <li key={k} className="flex gap-2"><span style={{ color: 'var(--accent-2)' }}>✓</span><span>{x}</span></li>
                  ))}
                </ul>
              ) : <p>{inc}</p>}
            </>
          )}
          {tier.exc[lang] && (
            <>
              <div className="mb-1 mt-4 font-semibold" style={{ color: 'var(--ink)' }}>{c.exc}</div>
              <p style={{ color: 'rgb(var(--fg) / 0.65)' }}>{tier.exc[lang]}</p>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function PricingPlans({ lang, keys }: { lang: Lang; keys?: string[] }) {
  const c = COPY[lang]
  const [m, setM] = useState<Market>(lang === 'en' ? 'us' : 'th')
  const pool = keys ? keys.map((k) => PRICING.find((s) => s.key === k)!).filter(Boolean) : PRICING
  const services = pool.filter((s) => s.tiers.some((t) => (m === 'th' ? t.th : t.us) != null))
  const [key, setKey] = useState(pool[0].key)
  const svc = services.find((s) => s.key === key) || services[0]
  const tiers = svc ? svc.tiers.filter((t) => (m === 'th' ? t.th : t.us) != null) : []

  return (
    <div>
      <div className="flex flex-wrap items-center justify-end gap-2 text-sm">
        <span style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.market}</span>
        {(['th', 'us'] as Market[]).map((x) => (
          <button key={x} type="button" onClick={() => setM(x)} className="rounded-full px-4 py-1.5 font-medium"
            style={{ border: '1px solid rgb(var(--fg) / 0.2)', background: m === x ? 'var(--ink)' : 'transparent', color: m === x ? 'var(--bg)' : 'var(--ink)' }}>
            {x === 'th' ? '🇹🇭 ' + c.th : '🇺🇸 ' + c.us}
          </button>
        ))}
      </div>

      {!svc && <p className="mt-10 text-center" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.noMarket}</p>}
      {services.length > 1 && <div className="mt-6 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'thin' }}>
        {services.map((s) => (
          <button key={s.key} type="button" onClick={() => setKey(s.key)} className="shrink-0 rounded-full px-4 py-2 text-sm font-medium"
            style={{ border: '1px solid rgb(var(--fg) / 0.15)', background: s.key === svc.key ? 'var(--accent)' : 'transparent', color: s.key === svc.key ? 'var(--on-accent)' : 'var(--ink)' }}>
            {s.label[lang]}
          </button>
        ))}
      </div>}

      {svc && <div key={svc.key + m} className={`mt-8 price-slider items-start md:mr-0 md:grid md:gap-5 md:overflow-visible md:p-0 ${tiers.length >= 4 ? 'md:grid-cols-2 xl:grid-cols-4' : tiers.length === 3 ? 'md:grid-cols-3' : 'md:mx-auto md:max-w-3xl md:grid-cols-2'}`}>
        {tiers.map((t, i) => <Card key={t.name} tier={t} m={m} lang={lang} i={i} count={tiers.length} />)}
      </div>}
    </div>
  )
}
