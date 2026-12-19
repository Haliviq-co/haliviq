'use client'
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { type Lang } from '@/lib/i18n'
import { PRICING, DISCOUNT_PCT, type Market } from '@/lib/pricing-data'

// Cost calculator built only from the published starting prices in lib/pricing-data.ts.
// Thai pages show THB, English pages show USD (same rule as the pricing page).

const COPY = {
  th: {
    step1: '1. เลือกสิ่งที่อยากทำ (เลือกได้หลายอย่าง)',
    step2: '2. เลือกขนาดงาน',
    summary: 'ราคาเริ่มต้นโดยประมาณ',
    once: 'จ่ายครั้งเดียว',
    monthly: 'รายเดือน',
    perMonth: '/เดือน',
    time: 'ระยะเวลา',
    empty: 'เลือกบริการด้านซ้ายก่อน แล้วราคาจะขึ้นตรงนี้',
    discount: (p: number) => `รวมส่วนลดเปิดตัว ${p}% แล้ว`,
    note: 'เป็นราคาเริ่มต้น ยังไม่รวม VAT ค่าโดเมน โฮสติ้ง และบริการภายนอก ราคาจริงสรุปหลังคุยฟรี 30 นาที',
    cta: 'คุยฟรี 30 นาที รับราคาจริง',
    all: 'ดูรายละเอียดทุกแพ็กเกจ',
    fit: 'เหมาะกับ',
    inc: 'ได้อะไรบ้าง',
    cite: 'อ้างอิงหน้านี้บนเว็บของคุณ',
    citeHint: 'ใช้ได้ฟรี คัดลอกโค้ดลิงก์นี้ไปวางในบทความหรือเว็บของคุณ',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    citeText: 'เครื่องคิดราคาทำเว็บ ทำแอป โดย Haliviq',
  },
  en: {
    step1: '1. Pick what you need (choose as many as you like)',
    step2: '2. Pick the size',
    summary: 'Estimated starting price',
    once: 'One-time',
    monthly: 'Monthly',
    perMonth: '/mo',
    time: 'Timeline',
    empty: 'Pick a service on the left and the price shows up here.',
    discount: (p: number) => `Includes the ${p}% launch discount`,
    note: 'Starting prices, before sales tax where it applies. Domain, hosting and third-party services are billed separately. Your final quote comes after a free 30-minute call.',
    cta: 'Book a free 30-minute call',
    all: 'See every package in detail',
    fit: 'Best for',
    inc: "What's included",
    cite: 'Cite this calculator',
    citeHint: 'Free to use. Copy this link into your article or site.',
    copy: 'Copy',
    copied: 'Copied',
    citeText: 'Website and app cost calculator by Haliviq',
  },
}

const nice = (n: number, m: Market) => {
  const step = m === 'th' ? (n >= 100000 ? 1000 : 500) : n >= 10000 ? 100 : n >= 1000 ? 50 : 10
  return Math.round(n / step) * step
}
const sale = (n: number, m: Market) => (DISCOUNT_PCT > 0 ? nice(n * (1 - DISCOUNT_PCT / 100), m) : n)
const money = (n: number, m: Market) => (m === 'th' ? '฿' : '$') + n.toLocaleString('en-US')

export default function CostCalculator({ lang }: { lang: Lang }) {
  const c = COPY[lang]
  const m: Market = lang === 'en' ? 'us' : 'th'
  const price = (t: { th: number | null; us: number | null }) => (m === 'th' ? t.th : t.us)
  const services = useMemo(
    () => PRICING.map((s) => ({ ...s, tiers: s.tiers.filter((t) => price(t) != null) })).filter((s) => s.tiers.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [m],
  )
  // picked: service key -> tier index
  const [picked, setPicked] = useState<Record<string, number>>({})
  const [copied, setCopied] = useState(false)

  const toggle = (k: string) =>
    setPicked((p) => {
      const n = { ...p }
      if (k in n) delete n[k]
      else n[k] = 0
      return n
    })

  const rows = services
    .filter((s) => s.key in picked)
    .map((s) => {
      const t = s.tiers[Math.min(picked[s.key], s.tiers.length - 1)]
      return { s, t, amount: sale(price(t)!, m) }
    })
  const once = rows.filter((r) => !r.t.monthly).reduce((a, r) => a + r.amount, 0)
  const monthly = rows.filter((r) => r.t.monthly).reduce((a, r) => a + r.amount, 0)

  const url = `https://www.haliviq.com/${lang}/cost-calculator`
  const snippet = `<a href="${url}">${c.citeText}</a>`
  const copySnippet = async () => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the code is still visible to copy by hand */
    }
  }

  const card = { background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.12)' }

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_380px]">
      <div className="rounded-[28px] p-6 md:p-8" style={card}>
        <h2 className="text-lg font-semibold" style={{ color: 'var(--heading)' }}>{c.step1}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {services.map((s) => {
            const on = s.key in picked
            return (
              <button key={s.key} type="button" onClick={() => toggle(s.key)} aria-pressed={on}
                className="rounded-full px-4 py-2 text-sm font-medium"
                style={{ border: '1px solid rgb(var(--fg) / 0.15)', background: on ? 'var(--accent)' : 'transparent', color: on ? 'var(--on-accent)' : 'var(--ink)' }}>
                {on ? '✓ ' : ''}{s.label[lang]}
              </button>
            )
          })}
        </div>

        {rows.length > 0 && (
          <>
            <h2 className="mt-8 text-lg font-semibold" style={{ color: 'var(--heading)' }}>{c.step2}</h2>
            <div className="mt-4 space-y-4">
              {rows.map(({ s, t }) => (
                <div key={s.key} className="rounded-2xl p-4" style={{ border: '1px solid rgb(var(--fg) / 0.12)' }}>
                  <div className="font-semibold" style={{ color: 'var(--ink)' }}>{s.label[lang]}</div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {s.tiers.map((x, i) => {
                      const on = t.name === x.name
                      return (
                        <button key={x.name} type="button" onClick={() => setPicked((p) => ({ ...p, [s.key]: i }))} aria-pressed={on}
                          className="rounded-xl px-3 py-2 text-left text-sm"
                          style={{ border: on ? '1.5px solid var(--accent)' : '1px solid rgb(var(--fg) / 0.15)', background: on ? 'rgb(169 156 248 / 0.12)' : 'transparent', color: 'var(--ink)' }}>
                          <div className="font-semibold">{x.name}</div>
                          <div style={{ color: 'rgb(var(--fg) / 0.7)' }}>{money(sale(price(x)!, m), m)}{x.monthly ? c.perMonth : ''}</div>
                        </button>
                      )
                    })}
                  </div>
                  {t.fit[lang] && <p className="mt-3 text-sm" style={{ color: 'rgb(var(--fg) / 0.8)' }}><b>{c.fit}:</b> {t.fit[lang]}</p>}
                  {t.inc[lang] && <p className="mt-1 text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}><b>{c.inc}:</b> {t.inc[lang]}</p>}
                  {t.time[lang] && <p className="mt-1 text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}><b>{c.time}:</b> {t.time[lang]}</p>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <aside className="rounded-[28px] p-6 md:p-8 lg:sticky lg:top-28" style={{ ...card, border: '1.5px solid var(--accent)' }}>
        <div className="text-sm font-semibold" style={{ color: 'var(--accent-2)' }}>{c.summary}</div>
        {rows.length === 0 ? (
          <p className="mt-4 text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.empty}</p>
        ) : (
          <>
            <ul className="mt-4 space-y-2 text-sm">
              {rows.map(({ s, t, amount }) => (
                <li key={s.key} className="flex justify-between gap-3" style={{ color: 'rgb(var(--fg) / 0.85)' }}>
                  <span>{s.label[lang]} · {t.name}</span>
                  <span className="shrink-0 font-medium">{money(amount, m)}{t.monthly ? c.perMonth : ''}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t pt-5" style={{ borderColor: 'rgb(var(--fg) / 0.12)' }}>
              {once > 0 && (
                <div className="flex items-baseline justify-between">
                  <span className="text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.once}</span>
                  <span className="text-3xl font-semibold" style={{ color: 'var(--ink)' }}>{money(once, m)}</span>
                </div>
              )}
              {monthly > 0 && (
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.monthly}</span>
                  <span className="text-2xl font-semibold" style={{ color: 'var(--ink)' }}>{money(monthly, m)}<span className="text-sm">{c.perMonth}</span></span>
                </div>
              )}
              {DISCOUNT_PCT > 0 && <p className="mt-2 text-xs" style={{ color: 'var(--accent-2)' }}>{c.discount(DISCOUNT_PCT)}</p>}
            </div>
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.6)' }}>{c.note}</p>
        <Link href={`/${lang}/contact`} className="mt-5 flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold" style={{ background: 'var(--accent)', color: 'var(--on-accent)' }}>
          {c.cta} <span aria-hidden>→</span>
        </Link>
        <Link href={`/${lang}/pricing`} className="mt-3 block text-center text-sm underline" style={{ color: 'var(--accent)' }}>{c.all}</Link>

        <div className="mt-6 border-t pt-5" style={{ borderColor: 'rgb(var(--fg) / 0.12)' }}>
          <div className="text-sm font-semibold" style={{ color: 'var(--ink)' }}>{c.cite}</div>
          <p className="mt-1 text-xs" style={{ color: 'rgb(var(--fg) / 0.6)' }}>{c.citeHint}</p>
          <code className="mt-2 block break-all rounded-lg p-2 text-xs" style={{ background: 'rgb(var(--fg) / 0.06)', color: 'rgb(var(--fg) / 0.85)' }}>{snippet}</code>
          <button type="button" onClick={copySnippet} className="mt-2 rounded-full px-4 py-1.5 text-xs font-semibold" style={{ border: '1px solid rgb(var(--fg) / 0.2)', color: 'var(--ink)' }}>
            {copied ? c.copied : c.copy}
          </button>
        </div>
      </aside>
    </div>
  )
}
