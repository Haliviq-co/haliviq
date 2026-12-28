import './live-demo.css'
import DemoPlayer from './DemoPlayer'
import { MORE_CONSOLES } from './consoles-more'
import { SERVICE_CONSOLES } from './consoles-service'
import { INDUSTRY_CONSOLES } from './consoles-industry'

export type T = (th: string, en: string) => string
export type Demo = { caps: [string, string][]; view: (step: number, t: T) => { phone: React.ReactNode; pad: React.ReactNode } }

const DEMOS: Record<string, Demo> = { ...MORE_CONSOLES, ...SERVICE_CONSOLES, ...INDUSTRY_CONSOLES }

/** iPhone + iPad showing one service in use, step by step. */
export default function LiveDemo({ slug, lang, bare }: { slug: string; lang: 'th' | 'en'; bare?: boolean }) {
  const demo = DEMOS[slug]
  if (!demo) return null
  const en = lang === 'en'
  const t: T = (a, b) => (en ? b : a)
  const views = demo.caps.map((_, i) => demo.view(i, t))
  const player = <DemoPlayer en={en} caps={demo.caps.map(([a, b]) => t(a, b))} pads={views.map((v) => v.pad)} phones={views.map((v) => v.phone)} />
  if (bare) return player
  return (
    <section id="demo" className="overflow-hidden py-16 lg:py-24" style={{ background: 'var(--bg)' }}>
      <div className="max-w-6xl mx-auto px-4 lg:px-10">
        <h2 className="t-display text-[clamp(1.9rem,4vw,3rem)] mb-3" style={{ color: 'var(--heading)', textWrap: 'balance' }}>{t('ดูตอนใช้งานจริง', 'See it in use')}</h2>
        <p className="t-body mb-10 leading-relaxed" style={{ fontSize: '1.1rem', maxWidth: 640 }}>{t('มือถือกับ iPad ทำงานต่อกันทันที กดที่จอหรือเลือกขั้นตอนดูเองได้', 'The phone and the iPad work together in real time. Tap a screen or pick a step.')}</p>
        {player}
      </div>
    </section>
  )
}
