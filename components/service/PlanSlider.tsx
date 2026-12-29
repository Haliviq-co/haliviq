'use client'
import { useState } from 'react'
import Link from 'next/link'
import Fold from '@/components/pricing/Fold'
import { ColorIcon, PLAN_BTN } from '@/components/pricing/PlanParts'
import { featureIcon } from '@/lib/feature-icons'
import { saveSliderNote } from '@/lib/slider-note'
import type { Plan } from './PlanCards'

// Visitors slide what they pay today and see it next to a monthly plan.
// Sliders start at 0 on purpose: we never suggest a market price, every number comes from the visitor.
// `from` = index of the first plan that includes the item. `max`/`step` are [THB, USD].
type Row = { icon: string; from: number; max: [number, number]; step: [number, number]; th: [string, string]; en: [string, string] }
const ROWS: Row[] = [
  { icon: 'ti-device-mobile', from: 0, max: [10000, 500], step: [100, 5], th: ['ค่าเว็บและคนแก้เว็บ', 'เว็บของร้าน และทีมแก้เมนูให้'], en: ['Website and updates', 'Website with menu updates'] },
  { icon: 'ti-map-pin', from: 1, max: [10000, 500], step: [100, 5], th: ['ค่าคนดูแล Google Maps', 'ดูแลหน้าร้านบน Google Maps'], en: ['Google Maps care', 'Google Maps profile care'] },
  { icon: 'ti-photo', from: 1, max: [30000, 1500], step: [500, 10], th: ['ค่าคนทำโพสต์', 'โพสต์ 4 ชิ้นต่อเดือน'], en: ['Social posts', '4 posts a month'] },
  { icon: 'ti-calendar', from: 2, max: [10000, 500], step: [100, 5], th: ['ค่าระบบจองโต๊ะ', 'ระบบจองโต๊ะบนเว็บ'], en: ['Table booking system', 'Table booking on your site'] },
  { icon: 'ti-message-circle', from: 2, max: [20000, 1500], step: [500, 10], th: ['ค่าระบบตอบแชตลูกค้า', 'แชต AI ช่วยตอบคำถาม'], en: ['Chat tool for guest questions', 'AI chat on your site'] },
  { icon: 'ti-speakerphone', from: 2, max: [30000, 1500], step: [500, 10], th: ['ค่าจ้างดูแลโฆษณา (ไม่นับเงินค่าโฆษณา)', 'ดูแลโฆษณาให้'], en: ['Ads management fee (not the ad spend)', 'Ads management'] },
]

const COPY = {
  th: {
    title: ['ลองรูดดู', 'แผนไหนคุ้มกับร้าน'], pick: 'เลือกแผน', left: 'ตอนนี้ร้านจ่ายค่าอะไรอยู่บ้าง', hint: 'รูดให้ตรงกับที่จ่ายจริงต่อเดือน อันไหนไม่ได้จ่ายปล่อยไว้ที่ 0',
    inc: 'แผนนี้มี:', not: 'แผนนี้ไม่มี จึงไม่นับ', see: (x: string) => `ดูแผน ${x}`, reset: 'เริ่มใหม่ทั้งหมด', mo: '/เดือน',
    zero: 'ราคาแผนนี้', zeroNote: 'รูดตัวเลขที่ร้านจ่ายอยู่ แล้วดูว่าต่างกันเท่าไหร่', save: 'จ่ายน้อยลงประมาณ', more: 'จ่ายเพิ่มจากเดิมประมาณ', same: 'จ่ายเท่าเดิม',
    saveNote: (y: string) => `คิดเป็นปีละประมาณ ${y}`, moreNote: 'แต่ได้ทุกอย่างในแผนนี้ ลองดูรายการด้านล่าง', sum: 'สรุปค่าใช้จ่ายต่อเดือน', now: 'ที่ร้านจ่ายอยู่ เฉพาะสิ่งที่แผนนี้มี', plan: (x: string) => `แผน ${x}`, diff: 'ส่วนต่าง',
    all: 'ดูทุกอย่างในแผนนี้', start: 'เริ่มแผนนี้', startLine: 'ทัก LINE เริ่มแผนนี้', send: 'ส่งตัวเลขให้ทีมดู', sendNote: 'กดส่งตัวเลข แล้วกรอกชื่อกับอีเมล ทีมตอบกลับภายใน 24 ชั่วโมง', compare: 'เทียบทุกแผน',
    note: 'ตัวเลขนี้คิดจากที่คุณรูดเอง ใช้ดูคร่าวๆ เท่านั้น ราคาแผนยังไม่รวมเงินค่าโฆษณา ภาษี และค่าชื่อเว็บ (โดเมน)',
  },
  en: {
    title: ['Slide to see', 'which plan fits you'], pick: 'Choose a plan', left: 'What do you pay for today?', hint: 'Set each slider to your real monthly spend. Leave it at $0 if you do not pay for it.',
    inc: 'In this plan:', not: 'Not in this plan, so not counted', see: (x: string) => `See ${x}`, reset: 'Reset all to $0', mo: '/mo',
    zero: 'This plan costs', zeroNote: 'Slide in what you pay today to see the difference.', save: 'You would pay less by about', more: 'You would pay more by about', same: 'You would pay the same',
    saveNote: (y: string) => `About ${y} over a year`, moreNote: 'You also get everything listed in this plan below.', sum: 'Monthly summary', now: 'What you pay now for items in this plan', plan: (x: string) => `${x} plan`, diff: 'Difference',
    all: 'See everything in this plan', start: 'Get started', startLine: 'Get started', send: 'Send us my numbers', sendNote: 'Sending opens a short form. Add your name and email and we reply within 24 hours.', compare: 'Compare plans',
    note: 'This estimate uses only the numbers you enter. Plan prices do not include ad spend, sales tax where it applies, or the domain name.',
  },
}

export default function PlanSlider({ en, currency, plans }: { en: boolean; currency: 'THB' | 'USD'; plans: Plan[] }) {
  const c = en ? COPY.en : COPY.th
  const k = currency === 'USD' ? 1 : 0
  const [at, setAt] = useState(1)
  const [v, setV] = useState<number[]>(() => ROWS.map(() => 0))
  const money = (n: number) => (k ? '$' : '฿') + n.toLocaleString('en-US')
  const plan = plans[at]
  const now = ROWS.reduce((a, r, i) => a + (r.from <= at ? v[i] : 0), 0)
  const diff = now - plan.price
  const label = now === 0 ? c.zero : diff > 0 ? c.save : diff < 0 ? c.more : c.same
  const big = now === 0 ? plan.price : Math.abs(diff)
  const included = plans.slice(0, at + 1).flatMap((p) => p.items)
  const soft = { color: 'rgb(var(--fg) / 0.75)' }
  const line = '1px solid var(--line)'
  // What the visitor set, written out for the form and for WhatsApp.
  const spend = ROWS.flatMap((r, i) => (v[i] > 0 ? [`${(en ? r.en : r.th)[0]}: ${money(v[i])}${c.mo}${r.from <= at ? '' : ` (${en ? 'not in this plan' : 'แผนนี้ไม่มี'})`}`] : []))
  const note = { id: `plan/${en ? 'en' : 'th'}`, title: c.plan(plan.name), price: money(plan.price) + c.mo, lines: spend.length ? [en ? 'What I pay today:' : 'ตอนนี้จ่ายอยู่:', ...spend.map((s) => `- ${s}`)] : [] }
  // Only WhatsApp links can carry text. LINE opens the chat as usual.
  const wa = plan.cta.startsWith('https://wa.me/')
  const cta = wa && spend.length ? plan.cta + encodeURIComponent('\n\n' + note.lines.join('\n')) : plan.cta

  return (
    <section id="slider" className="py-16 lg:py-24 scroll-mt-10" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 lg:px-10">
        <h2 className="t-display text-center text-[clamp(1.8rem,3.6vw,2.7rem)]">
          <span className="inline-block" style={{ color: 'var(--accent)' }}>{c.title[0]}</span> <span className="inline-block">{c.title[1]}</span>
        </h2>
        <div className="mt-7 mx-auto flex w-full sm:w-fit rounded-full p-1" style={{ background: 'var(--card)', border: line }} role="group" aria-label={c.pick}>
          {plans.map((p, i) => (
            <button key={p.name} type="button" onClick={() => setAt(i)} aria-pressed={i === at} className="flex-1 sm:flex-none rounded-full px-2.5 sm:px-6 py-2.5 text-[0.9rem] sm:text-base leading-snug transition-colors duration-200"
              style={i === at ? { background: PLAN_BTN, color: '#fff', fontWeight: 600 } : { ...soft, fontWeight: 500 }}>{p.name}</button>
          ))}
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-2 lg:gap-7 text-left">
          <div className="rounded-[28px] px-5 py-7 md:p-9" style={{ background: 'var(--bg-1)', border: line }}>
            <h3 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.3rem', lineHeight: 1.4 }}>{c.left}</h3>
            <p className="mt-1.5 leading-relaxed" style={soft}>{c.hint}</p>
            {/* Phones: keep the answer in view while sliding */}
            <div className="lg:hidden sticky top-[63px] z-10 mt-5 flex items-baseline justify-between gap-3 rounded-2xl px-4 py-3" style={{ background: 'var(--card)', border: '1px solid var(--accent)' }} aria-hidden="true">
              <span className="leading-snug" style={{ color: 'var(--ink)', fontSize: '0.95rem' }}>{label}</span>
              <span className="shrink-0 tabular-nums" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.25rem' }}>{money(big)}<span style={{ fontSize: '0.85rem' }}>{c.mo}</span></span>
            </div>
            <div className="mt-6 space-y-7 pt-7" style={{ borderTop: line }}>
              {ROWS.map((r, i) => {
                const [name, gets] = en ? r.en : r.th
                const on = r.from <= at
                return (
                  <div key={r.icon} className="flex gap-3.5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: 'rgb(123 110 246 / 0.14)' }} aria-hidden="true">
                      <i className={`ti ${r.icon}`} style={{ fontSize: 22, color: 'var(--accent)' }} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <label htmlFor={`spend-${i}`} className="leading-snug" style={{ color: 'var(--ink)', fontWeight: 500 }}>{name}</label>
                        <output htmlFor={`spend-${i}`} className="shrink-0 rounded-full px-3.5 py-1.5 tabular-nums" style={{ background: 'var(--card)', border: line, color: 'var(--ink)', fontWeight: 600, fontSize: '0.95rem' }}>{money(v[i])}{c.mo}</output>
                      </div>
                      <input id={`spend-${i}`} type="range" min={0} max={r.max[k]} step={r.step[k]} value={v[i]} className="plan-range mt-1"
                        aria-valuetext={money(v[i]) + c.mo} style={{ '--p': `${(v[i] / r.max[k]) * 100}%`, opacity: on ? 1 : 0.55 } as React.CSSProperties}
                        onChange={(e) => { const n = Number(e.target.value); setV((o) => o.map((x, j) => (j === i ? n : x))) }} />
                      <p className="mt-1 text-[0.95rem] leading-relaxed" style={soft}>
                        {on ? <>{c.inc} <span style={{ color: 'var(--ink)', fontWeight: 500 }}>{gets}</span></> : (
                          <>{c.not} <button type="button" onClick={() => setAt(r.from)} className="underline underline-offset-4" style={{ color: 'var(--accent)', fontWeight: 600 }}>{c.see(plans[r.from].name)}</button></>
                        )}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="mt-7 text-center"><button type="button" onClick={() => setV(ROWS.map(() => 0))} className="px-3 py-2 underline underline-offset-4" style={{ color: 'var(--accent)', fontWeight: 500 }}>{c.reset}</button></p>
          </div>

          <div className="flex flex-col rounded-[28px] px-5 py-7 md:p-9" style={{ background: 'var(--card)', border: line }}>
            <div className="text-center" role="status">
              <p style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.2rem' }}>{label}</p>
              <p className="mt-1 tabular-nums" style={{ color: 'var(--accent)', fontWeight: 700, fontSize: 'clamp(3rem,7vw,4.4rem)', lineHeight: 1.2 }}>{money(big)}<span style={{ fontSize: '1.4rem', fontWeight: 600 }}> {c.mo}</span></p>
              <p className="mt-1 leading-relaxed" style={soft}>{now === 0 ? c.zeroNote : diff > 0 ? c.saveNote(money(diff * 12)) : c.moreNote}</p>
            </div>
            <div className="mt-7 rounded-[20px] p-5 md:p-6" style={{ background: 'var(--bg-1)', border: line }}>
              <p style={{ color: 'var(--heading)', fontWeight: 600 }}>{c.sum}</p>
              <dl className="mt-3 space-y-3 tabular-nums" style={{ color: 'var(--ink)' }}>
                <div className="flex justify-between gap-4"><dt className="leading-snug">{c.now}</dt><dd style={{ fontWeight: 600 }}>{money(now)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="leading-snug">{c.plan(plan.name)}</dt><dd style={{ fontWeight: 600 }}>{money(plan.price)}</dd></div>
                {now > 0 && <div className="flex justify-between gap-4 pt-3" style={{ borderTop: line, fontWeight: 600 }}><dt>{c.diff}</dt><dd style={{ color: 'var(--accent)' }}>{diff > 0 ? '−' : diff < 0 ? '+' : ''}{money(Math.abs(diff))}</dd></div>}
              </dl>
              {plan.note && <p className="mt-4 text-[0.95rem] leading-relaxed" style={soft}>{plan.note}</p>}
            </div>
            <Fold open className="mt-4 rounded-[20px] overflow-hidden" style={{ background: 'var(--bg-1)', border: line }} summaryClass="flex items-center gap-3 px-5 md:px-6 py-4"
              summary={<>
                <span style={{ color: 'var(--ink)', fontWeight: 600 }}>{c.all}</span>
                <i className="ti ti-chevron-down ml-auto transition-transform duration-300 group-open:rotate-180 group-data-[closing]:!rotate-0" style={{ fontSize: 20, color: 'var(--accent)' }} aria-hidden="true" />
              </>}>
              <ul className="space-y-3 px-5 md:px-6 pb-6 pt-1">
                {included.map((x) => <li key={x} className="flex gap-3 leading-snug" style={{ color: 'var(--ink)' }}><ColorIcon {...featureIcon(x)} />{x}</li>)}
              </ul>
            </Fold>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a href={cta} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded-full px-5 py-3.5 text-center" style={{ background: PLAN_BTN, color: '#fff', fontWeight: 600 }}>{plan.cta.includes('lin.ee') ? c.startLine : c.start}</a>
              <Link href={`/${en ? 'en' : 'th'}/contact?plan=slider#quote`} onClick={() => saveSliderNote(note)} className="flex items-center justify-center rounded-full px-5 py-3.5 text-center" style={{ border: '1.5px solid var(--accent)', color: 'var(--accent)', fontWeight: 600 }}>{c.send}</Link>
            </div>
            <p className="mt-4 text-center text-[0.95rem] leading-relaxed" style={{ color: 'var(--ink)' }}>{c.sendNote}</p>
            <p className="mt-2 text-center"><a href="#compare" className="underline underline-offset-4" style={{ color: 'var(--accent)', fontWeight: 600 }}>{c.compare}</a></p>
            <p className="mt-6 text-center text-[0.95rem] leading-relaxed" style={soft}>{c.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
