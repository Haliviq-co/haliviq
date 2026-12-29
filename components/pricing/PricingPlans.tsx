'use client'
import { useState } from 'react'
import Link from 'next/link'
import { type Lang } from '@/lib/i18n'
import { PRICING, DISCOUNT_PCT, type Market } from '@/lib/pricing-data'
import { packageDetail, priceFactors, SHARED_TERMS } from '@/lib/package-details'
import { cardText, inherits, items, listPrice, rows, scoped, startPrice, type Cell } from '@/lib/pricing-lists'
import BudgetSlider from './BudgetSlider'
import { PlanRow } from './PlanMore'
import { CompareTable, Conditions, PackageDetails, PlanCard, PLAN_BTN, type CompareGroup } from './PlanParts'

const COPY = {
  th: {
    per: 'ต่อเดือน', perShort: '/เดือน', from: 'เริ่มต้น', save: (p: number) => `ลด ${p}%`, time: 'ใช้เวลา', popular: 'ยอดนิยม',
    cta: 'ขอใบเสนอราคา', aria: (x: string) => `ขอใบเสนอราคาแพ็กเกจ ${x}`, inc: 'ในแพ็กเกจนี้มี', plus: (x: string) => `ได้ทุกอย่างใน ${x} และ`,
    also: 'ที่ได้จากแพ็กเกจก่อนหน้า',
    scoped: 'ราคาจริงประเมินหลังเข้าใจงาน', compare: 'เทียบแพ็กเกจแบบละเอียด', gInc: 'สิ่งที่ได้', gPay: 'ราคาและเวลา',
    now: 'ราคาเริ่มต้น', was: 'ราคาก่อนลด', timeline: 'ระยะเวลาทำ', ask: 'ประเมินตามงาน',
    detail: { title: 'รายละเอียดแต่ละแพ็กเกจ', intro: 'กดที่ชื่อแพ็กเกจ เพื่อดูว่าเราทำงานยังไง คุณต้องเตรียมอะไร และอะไรยังไม่รวม', time: 'ใช้เวลา', steps: 'ขั้นตอนการทำงาน', prepare: 'สิ่งที่คุณเตรียม', excluded: 'ยังไม่รวมในราคา', factors: 'อะไรทำให้ราคาเปลี่ยน', terms: 'เงื่อนไขที่ใช้กับทุกแพ็กเกจ' },
    noMarket: 'บริการนี้ยังไม่เปิดในตลาดนี้ ติดต่อทีมเพื่อสอบถามได้',
  },
  en: {
    per: 'per month', perShort: '/mo', from: 'From', save: (p: number) => `Save ${p}%`, time: 'Takes', popular: 'Most popular',
    cta: 'Get a quote', aria: (x: string) => `Get a quote for the ${x} package`, inc: 'Includes:', plus: (x: string) => `Everything in ${x}, plus`,
    also: 'Carried over from earlier packages',
    scoped: 'Final price set once we understand the work', compare: 'Compare packages in detail', gInc: 'What you get', gPay: 'Price and timing',
    now: 'Starting price', was: 'Price before discount', timeline: 'Timeline', ask: 'Set per project',
    detail: { title: 'What to expect from each package', intro: 'Open a package to see how the work runs, what you prepare and what is not included.', time: 'takes', steps: 'How it works', prepare: 'What you prepare', excluded: 'Not in the price', factors: 'What changes the price', terms: 'Terms for every package' },
    noMarket: 'This service is not offered in this market yet. Contact the team to ask.',
  },
}

export default function PricingPlans({ lang, keys }: { lang: Lang; keys?: string[] }) {
  const c = COPY[lang]
  const en = lang === 'en'
  // Thai pages show Thailand prices (THB); English pages show US prices (USD). No market switch.
  const m: Market = en ? 'us' : 'th'
  const pool = keys ? keys.map((k) => PRICING.find((s) => s.key === k)!).filter(Boolean) : PRICING
  const services = pool.filter((s) => s.tiers.some((t) => t[m] != null))
  const [key, setKey] = useState(pool[0].key)
  const svc = services.find((s) => s.key === key) || services[0]
  if (!svc) return <p className="mt-10 text-center" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{c.noMarket}</p>

  const tiers = svc.tiers.filter((t) => t[m] != null)
  // A Mini tier sits below Starter; keep the "most popular" badge on Standard.
  const popular = tiers.length >= 3 ? (tiers[0].name === 'Mini' ? 2 : 1) : -1
  const list = rows(svc, tiers, lang)
  // "fix" is a set of separate jobs, not levels, so a table would say nothing the cards do not.
  const levels = svc.key !== 'fix'
  const each = (f: (t: (typeof tiers)[number]) => Cell) => tiers.map(f)
  const groups: CompareGroup[] = [
    { icon: 'ti-list-check', title: c.gInc, rows: list },
    { icon: 'ti-receipt', title: c.gPay, rows: [
      { label: c.now, cells: each((t) => startPrice(t, m) + (t.monthly ? c.perShort : '')) },
      ...(DISCOUNT_PCT > 0 ? [{ label: c.was, cells: each((t) => listPrice(t, m) + (t.monthly ? c.perShort : '')) }] : []),
      ...(tiers.some((t) => t.monthly) ? [] : [{ label: c.timeline, cells: each((t) => t.time[lang] || c.ask) }]),
    ] },
  ]

  const time = (t: (typeof tiers)[number]) => t.time[lang].replace(/^About/, 'about')
  // Keyed by the package's place in the full list, because some packages are not sold in every market.
  const packages = tiers.flatMap((t) => {
    const d = packageDetail(svc.key, svc.tiers.indexOf(t), lang)
    return d ? [{ name: t.name, price: startPrice(t, m) + (t.monthly ? c.perShort : ''), time: t.monthly ? '' : time(t), ...d }] : []
  })

  // Everything a package takes over from the ones below it, in their final form (for example "2 languages", not "1 language").
  const more = (t: (typeof tiers)[number], i: number) => {
    const own = items(svc.key, t, lang).map((x) => x.split('::')[0])
    const d = packageDetail(svc.key, svc.tiers.indexOf(t), lang)
    return [
      { kind: 'has' as const, title: c.also, items: i === 0 ? [] : list.flatMap((r) => (r.cells[i] && !own.includes(r.label) ? [cardText(typeof r.cells[i] === 'string' ? `${r.label}::${r.cells[i]}` : r.label)] : [])) },
      { kind: 'prepare' as const, title: c.detail.prepare, items: d?.prepare ?? [] },
      { kind: 'out' as const, title: c.detail.excluded, items: d?.excluded ?? [] },
    ]
  }
  const quote = (name: string) => `/${lang}/contact?service=${svc.key}&package=${encodeURIComponent(name)}#quote`
  const from = (i: number) => (i > 0 && inherits(tiers[i], lang) ? c.plus(tiers[i - 1].name) : c.inc)
  const budget = tiers.map((t, i) => ({
    id: `${svc.key}/${t.name}`, name: t.name, price: Number(startPrice(t, m).replace(/\D/g, '')), time: t.monthly ? '' : time(t), fit: t.fit[lang],
    from: from(i), items: items(svc.key, t, lang).map(cardText), href: quote(t.name),
  }))

  return (
    <div>
      {services.length > 1 && (
        <div className="flex gap-1 overflow-x-auto lg:flex-wrap lg:justify-center rounded-[28px] p-1.5 mx-auto w-fit max-w-full" style={{ scrollbarWidth: 'thin', background: 'var(--card)', border: '1px solid var(--line)' }}>
          {services.map((s) => (
            <button key={s.key} type="button" onClick={() => setKey(s.key)} aria-pressed={s.key === svc.key} className="shrink-0 rounded-full px-5 py-2.5 text-[0.95rem]"
              style={s.key === svc.key ? { background: PLAN_BTN, color: '#fff', fontWeight: 600 } : { color: 'rgb(var(--fg) / 0.75)', fontWeight: 500 }}>
              {s.label[lang]}
            </button>
          ))}
        </div>
      )}

      <PlanRow key={svc.key} className={`mt-9 text-left card-slider ${tiers.length >= 4 ? 'card-slider-4' : tiers.length === 3 ? 'card-slider-3' : 'lg:mx-auto lg:max-w-4xl'}`}>
        {tiers.map((t, i) => (
          <PlanCard key={t.name} en={en} name={t.name} fit={t.fit[lang]} popular={i === popular ? c.popular : undefined}
            price={startPrice(t, m)} per={t.monthly ? c.per : undefined}
            was={DISCOUNT_PCT > 0 ? `${c.from} ${listPrice(t, m)}` : undefined} badge={c.save(DISCOUNT_PCT)}
            note={scoped(t, lang) ? c.scoped : !t.monthly && t.time[lang] ? `${c.time} ${time(t)}` : undefined}
            cta={{ href: quote(t.name), label: c.cta, aria: c.aria(t.name) }}
            from={from(i)}
            items={items(svc.key, t, lang).map(cardText)}
            more={more(t, i)} />
        ))}
      </PlanRow>

      <Conditions>
        {en ? (
          <>
            <p>These are starting prices{DISCOUNT_PCT > 0 ? `, shown after the ${DISCOUNT_PCT}% discount` : ''}. We confirm the final price in a written quote after a free 30-minute call, and each quote is valid for 30 days. Work added later is quoted before we start it.</p>
            <p>Prices exclude sales tax where it applies. Domain, hosting and third-party services are billed separately{levels ? <>, and each package has its own exclusions. <a href="#package-details">See what is not included</a></> : null}. Custom work becomes yours once it is fully paid. <Link href="/en/terms">Read the full terms</Link>.</p>
          </>
        ) : (
          <>
            <p>ราคานี้เป็นราคาเริ่มต้น{DISCOUNT_PCT > 0 ? ` หลังลด ${DISCOUNT_PCT}% แล้ว` : ''} ราคาจริงสรุปเป็นใบเสนอราคาหลังคุยฟรี 30 นาที ใบเสนอราคาใช้ได้ 30 วัน งานที่ขอเพิ่มทีหลังเราบอกราคาก่อนทำ</p>
            <p>ราคายังไม่รวม VAT ค่าโดเมน โฮสติ้ง และบริการภายนอก{levels ? <> แต่ละแพ็กเกจมีสิ่งที่ยังไม่รวมต่างกัน <a href="#package-details">ดูสิ่งที่ยังไม่รวม</a></> : null} งานที่ทำให้เป็นของลูกค้าเมื่อชำระครบ <Link href="/th/terms">อ่านเงื่อนไขทั้งหมด</Link></p>
          </>
        )}
      </Conditions>

      {tiers.length > 1 && <BudgetSlider key={`${svc.key}-budget`} en={en} currency={en ? '$' : '฿'} monthly={tiers.every((t) => t.monthly)} levels={levels} start={Math.max(popular, 0)} packages={budget} />}

      {levels && (
        <div id="compare-packages" className="mt-16 scroll-mt-24">
          <h2 className="mb-8 text-center" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: 'clamp(1.6rem,3vw,2.3rem)', lineHeight: 1.35 }}>{c.compare}: {svc.label[lang]}</h2>
          <CompareTable en={en} heads={tiers.map((t) => ({ name: t.name, price: startPrice(t, m) + (t.monthly ? c.perShort : '') }))} groups={groups} />
        </div>
      )}

      {packages.length > 0 && (
        <div id="package-details" key={`${svc.key}-details`} className="mt-20 scroll-mt-24">
          <h2 className="text-center" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: 'clamp(1.6rem,3vw,2.3rem)', lineHeight: 1.35 }}>{c.detail.title}</h2>
          <p className="mt-3 mb-8 mx-auto max-w-2xl text-center leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.75)' }}>{c.detail.intro}</p>
          <PackageDetails c={c.detail} packages={packages} factors={priceFactors(svc.key, lang)} terms={SHARED_TERMS[lang]} open={Math.max(popular, 0)} />
        </div>
      )}
    </div>
  )
}
