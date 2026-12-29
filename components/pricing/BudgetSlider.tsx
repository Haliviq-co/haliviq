'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ColorIcon, PLAN_BTN } from './PlanParts'
import { saveSliderNote } from '@/lib/slider-note'
import { BADGE_COLOR, featureIcon } from '@/lib/feature-icons'

// Visitors slide their budget and see the package whose starting price fits it.
// Each package gets an equal stretch of the slider, so a wide price range stays easy to set.
export type BudgetPackage = { id: string; name: string; price: number; time: string; fit: string; from: string; items: string[]; href: string }

const COPY = {
  th: {
    title: ['ลองรูดงบดู', 'ได้แพ็กเกจไหน'], label: 'งบของคุณ', labelM: 'งบต่อเดือน', hint: 'รูดไปที่งบที่มี หรือกดชื่อแพ็กเกจ', mo: '/เดือน',
    got: 'งบนี้เริ่มทำได้', starts: 'ราคาเริ่มต้น', left: 'เหลือจากงบ', next: (n: string) => `เพิ่มอีกเพื่อเริ่ม ${n}`, top: 'นี่คือแพ็กเกจใหญ่สุดของบริการนี้', time: 'ใช้เวลา',
    also: 'งานอื่นที่อยู่ในงบนี้', cta: 'ขอใบเสนอราคา', aria: (n: string) => `ขอใบเสนอราคาแพ็กเกจ ${n}`, send: 'กดแล้วไปหน้าฟอร์ม งบที่รูดไว้จะใส่ให้เอง', compare: 'เทียบทุกแพ็กเกจ', detail: 'ดูรายละเอียด',
    note: 'เทียบจากราคาเริ่มต้น ราคาจริงสรุปในใบเสนอราคาหลังคุยฟรี 30 นาที',
  },
  en: {
    title: ['Slide your budget', 'to find a package'], label: 'Your budget', labelM: 'Your monthly budget', hint: 'Slide to your budget, or tap a package name.', mo: '/mo',
    got: 'You can start with', starts: 'Starting price', left: 'Left in your budget', next: (n: string) => `More needed to start ${n}`, top: 'This is the largest package for this service', time: 'Takes',
    also: 'Other jobs within this budget', cta: 'Get a quote', aria: (n: string) => `Get a quote for the ${n} package`, send: 'Opens a short form with your budget already filled in.', compare: 'Compare packages', detail: 'See details',
    note: 'Based on starting prices. We confirm the final price in a written quote after a free 30-minute call.',
  },
}
const SEG = 100

export default function BudgetSlider({ en, currency, monthly, levels, start, packages }: { en: boolean; currency: '฿' | '$'; monthly: boolean; levels: boolean; start: number; packages: BudgetPackage[] }) {
  const c = en ? COPY.en : COPY.th
  const n = packages.length
  const [t, setT] = useState(start * SEG)
  const money = (x: number) => currency + x.toLocaleString('en-US')
  const mo = monthly ? c.mo : ''
  // Slider position -> budget. Every package's starting price sits exactly on a stop.
  const i = Math.min(Math.floor(t / SEG), n - 1)
  const a = packages[i].price
  const b = packages[i + 1]?.price ?? a * 1.4
  const step = currency === '฿' ? (a < 50000 ? 500 : 1000) : a < 1000 ? 10 : a < 10000 ? 50 : 500
  const raw = t % SEG === 0 && t < n * SEG ? a : Math.max(a, Math.round((a + ((b - a) * (t - i * SEG)) / SEG) / step) * step)
  const budget = packages[i + 1] ? Math.min(raw, Math.max(a, packages[i + 1].price - step)) : raw
  const max = t === n * SEG
  const x = packages[i]
  const next = packages[i + 1]
  const shown = money(budget) + (max ? '+' : '') + mo
  const soft = { color: 'rgb(var(--fg) / 0.75)' }
  const line = '1px solid var(--line)'

  return (
    <div id="budget-slider" className="mt-20 scroll-mt-24">
      <h2 className="text-center" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: 'clamp(1.6rem,3vw,2.3rem)', lineHeight: 1.35 }}>
        <span className="inline-block" style={{ color: 'var(--accent)' }}>{c.title[0]}</span> <span className="inline-block">{c.title[1]}</span>
      </h2>
      <div className="mt-8 grid gap-5 lg:grid-cols-2 lg:gap-7 text-left">
        <div className="flex flex-col rounded-[28px] px-5 py-7 md:p-9" style={{ background: 'var(--bg-1)', border: line }}>
          <label htmlFor="budget" className="text-center" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.2rem' }}>{monthly ? c.labelM : c.label}</label>
          <output htmlFor="budget" className="mt-1 block text-center tabular-nums" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 'clamp(2.4rem,6vw,3.8rem)', lineHeight: 1.25 }}>
            {money(budget)}{max && '+'}{mo && <span style={{ fontSize: '1.3rem', fontWeight: 600 }}> {mo}</span>}
          </output>
          <p className="mt-1 text-center leading-relaxed" style={soft}>{c.hint}</p>
          <input id="budget" type="range" min={0} max={n * SEG} step={5} value={t} onChange={(e) => setT(Number(e.target.value))} aria-valuetext={`${shown}, ${x.name}`}
            className="plan-range mt-6" style={{ '--p': `${(t / (n * SEG)) * 100}%` } as React.CSSProperties} />
          <div className="mt-2 grid items-start" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {packages.map((p, k) => (
              <button key={p.name} type="button" onClick={() => setT(k * SEG)} aria-pressed={k === i} className="min-w-0 pr-1 sm:pr-2 py-1.5 text-left leading-snug">
                <span className="block mb-2 h-2.5 w-0.5 ml-[11px]" style={{ background: k <= i ? 'var(--accent)' : 'rgb(var(--fg) / 0.3)' }} aria-hidden="true" />
                <span className={`block ${n > 3 ? 'text-[0.8rem]' : 'text-[0.9rem]'} sm:text-[0.95rem] [overflow-wrap:anywhere]`} style={k === i ? { color: 'var(--accent)', fontWeight: 700 } : { color: 'var(--ink)', fontWeight: 500 }}>{p.name}</span>
                <span className={`block ${n > 3 ? 'text-[0.78rem]' : 'text-[0.85rem]'} sm:text-[0.85rem] tabular-nums`} style={soft}>{money(p.price)}</span>
              </button>
            ))}
          </div>
          <dl className="mt-7 space-y-3 rounded-[20px] p-5 md:p-6 tabular-nums" style={{ background: 'var(--card)', border: line, color: 'var(--ink)' }}>
            <div className="flex justify-between gap-4"><dt>{c.starts} {x.name}</dt><dd style={{ fontWeight: 600 }}>{money(x.price)}{mo}</dd></div>
            <div className="flex justify-between gap-4"><dt>{c.left}</dt><dd style={{ fontWeight: 600 }}>{money(budget - x.price)}{max && '+'}{mo}</dd></div>
            <div className="flex justify-between gap-4 pt-3" style={{ borderTop: line }}>
              {next ? <><dt>{c.next(next.name)}</dt><dd style={{ color: 'var(--accent)', fontWeight: 600 }}>{money(next.price - budget)}{mo}</dd></> : <dt>{c.top}</dt>}
            </div>
          </dl>
        </div>

        <div className="flex flex-col rounded-[28px] px-5 py-7 md:p-9" style={{ background: 'var(--card)', border: line }}>
          <div role="status">
            <p style={{ ...soft, fontWeight: 500 }}>{c.got}</p>
            <p style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '2rem', lineHeight: 1.35 }}>{x.name}</p>
          </div>
          <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink)' }}>{x.fit}</p>
          {x.time && <p className="mt-2 flex items-center gap-2" style={soft}><i className="ti ti-clock" style={{ fontSize: 19, color: 'var(--accent)' }} aria-hidden="true" />{c.time} {x.time}</p>}
          <ul className="mt-6 space-y-3 pt-6" style={{ borderTop: line }}>
            <li className="flex gap-3 leading-snug" style={{ color: 'var(--ink)', fontWeight: 600 }}><ColorIcon icon="discount-check" color={BADGE_COLOR} />{x.from}</li>
            {x.items.map((it) => <li key={it} className="flex gap-3 leading-snug" style={{ color: 'var(--ink)' }}><ColorIcon {...featureIcon(it)} />{it}</li>)}
          </ul>
          {!levels && i > 0 && <p className="mt-5 leading-relaxed" style={soft}>{c.also}: {packages.slice(0, i).map((p) => p.name).join(', ')}</p>}
          <div className="mt-auto pt-8 grid gap-3 sm:grid-cols-2">
            <Link href={x.href} onClick={() => saveSliderNote({ id: x.id, title: '', price: '', lines: [`${en ? (monthly ? 'My monthly budget' : 'My budget') : 'งบที่มี'}: ${shown}`] })} aria-label={c.aria(x.name)} className="flex items-center justify-center rounded-full px-5 py-3.5 text-center" style={{ background: PLAN_BTN, color: '#fff', fontWeight: 600 }}>{c.cta}</Link>
            <a href={levels ? '#compare-packages' : '#package-details'} className="flex items-center justify-center rounded-full px-5 py-3.5 text-center" style={{ border: '1.5px solid var(--accent)', color: 'var(--accent)', fontWeight: 600 }}>{levels ? c.compare : c.detail}</a>
          </div>
          <p className="mt-5 text-center text-[0.95rem] leading-relaxed" style={soft}><span className="block" style={{ color: 'var(--ink)' }}>{c.send}</span>{c.note}</p>
        </div>
      </div>
    </div>
  )
}
