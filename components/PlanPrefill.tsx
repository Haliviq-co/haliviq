'use client'
import { useEffect, useState } from 'react'
import { PRICING } from '@/lib/pricing-data'
import { startPrice } from '@/lib/pricing-lists'
import { readSliderNote } from '@/lib/slider-note'

/** Shows the package picked on a price card (?service=ai&package=Mini) or a price slider (?plan=slider) above the contact form and writes it into the message. */
export default function PlanPrefill({ lang }: { lang: 'th' | 'en' }) {
  const [pick, setPick] = useState<{ title: string; price: string; from: boolean; lines: string[] } | null>(null)
  const en = lang === 'en'
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const fill = (text: string) => {
      const ta = document.querySelector('textarea[name="message"]') as HTMLTextAreaElement | null
      if (ta && !ta.value.trim()) ta.value = text
    }
    if (q.get('plan') === 'slider') {
      const n = readSliderNote(`plan/${lang}`)
      if (!n) return
      setPick({ title: n.title, price: n.price, from: false, lines: n.lines })
      fill([en ? `I am interested in the ${n.title} (${n.price}).` : `สนใจ${n.title} (${n.price})`, ...n.lines, '', en ? 'About my business: ' : 'ชื่อร้านและรายละเอียด: '].join('\n'))
      return
    }
    const svc = PRICING.find((s) => s.key === q.get('service'))
    const tier = svc?.tiers.find((t) => t.name === q.get('package'))
    const price = tier && startPrice(tier, en ? 'us' : 'th')
    if (!svc || !tier || !price) return
    const p = { service: svc.label[lang], name: tier.name, price: price + (tier.monthly ? (en ? ' per month' : ' ต่อเดือน') : '') }
    const lines = readSliderNote(`${svc.key}/${tier.name}`)?.lines ?? []
    const extra = lines.length ? `\n${lines.join('\n')}` : ''
    setPick({ title: `${p.service} · ${p.name}`, price: p.price, from: true, lines })
    fill(en
      ? `I would like a quote for ${p.service}, ${p.name} package (from ${p.price}).${extra}\n\nAbout my project: `
      : `ขอใบเสนอราคา ${p.service} แพ็กเกจ ${p.name} (เริ่มต้น ${p.price})${extra}\n\nรายละเอียดงาน: `)
  }, [lang, en])
  if (!pick) return null
  const steps = en
    ? ['Send this form', 'We reply within 24 hours', 'Free 30-minute call about the work', 'You get a written quote']
    : ['ส่งแบบฟอร์มนี้', 'ทีมตอบกลับภายใน 24 ชั่วโมง', 'คุยรายละเอียดฟรี 30 นาที', 'รับใบเสนอราคา']
  return (
    <div className="mb-7 rounded-2xl p-5" style={{ background: 'rgb(123 110 246 / 0.1)', border: '1px solid rgb(123 110 246 / 0.35)' }}>
      <p style={{ color: 'rgb(var(--fg) / 0.8)' }}>{en ? 'You picked' : 'แพ็กเกจที่เลือก'}</p>
      <p style={{ color: 'var(--ink)', fontWeight: 600, fontSize: '1.15rem', lineHeight: 1.5 }}>{pick.title}</p>
      <p style={{ color: 'var(--accent)', fontWeight: 600 }}>{pick.from && (en ? 'From ' : 'เริ่มต้น ')}{pick.price}</p>
      {pick.lines.length > 0 && <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ color: 'var(--ink)', fontSize: '0.95rem' }}>{pick.lines.join('\n')}</p>}
      <ol className="mt-3 pt-3 space-y-1 list-decimal pl-5" style={{ borderTop: '1px solid rgb(123 110 246 / 0.3)', color: 'rgb(var(--fg) / 0.85)', fontSize: '0.95rem' }}>
        {steps.map((s) => <li key={s}>{s}</li>)}
      </ol>
    </div>
  )
}
