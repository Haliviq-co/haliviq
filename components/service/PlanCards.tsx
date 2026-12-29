import Link from 'next/link'
import { CompareTable, Conditions, PlanCard, PLAN_BTN, type CompareGroup } from '@/components/pricing/PlanParts'
import { PlanRow } from '@/components/pricing/PlanMore'
import PlanSlider from './PlanSlider'

export type { CompareGroup }
export type Plan = { name: string; price: number; note?: string; fit: string; from?: string; items: string[]; cta: string }
export type PlanCardsProps = {
  en: boolean
  currency: 'THB' | 'USD'
  title: string
  lead: string
  tabs?: { label: string; href: string; on: boolean }[]
  plans: Plan[]
  terms: string[]
  compareTitle: string
  compare: CompareGroup[]
}

const money = (n: number, c: 'THB' | 'USD') => (c === 'USD' ? '$' : '฿') + n.toLocaleString('en-US')

export default function PlanCards(p: PlanCardsProps) {
  const { en, currency } = p
  // The card's full details come from the lower plans and the comparison table, so the two never disagree.
  const out = en ? 'Not included' : 'ไม่รวม'
  const pay = p.compare[p.compare.length - 1].rows
  const more = (i: number) => [
    { kind: 'has' as const, title: en ? 'Carried over from earlier plans' : 'ที่ได้จากแผนก่อนหน้า', items: p.plans.slice(0, i).flatMap((x) => x.items) },
    { kind: 'prepare' as const, title: en ? 'Good to know' : 'ควรรู้ก่อนเริ่ม', items: [...p.compare[0].rows, ...pay].flatMap((r) => (typeof r.cells[i] === 'string' && r.cells[i] !== out ? [`${r.label}: ${r.cells[i]}`] : [])) },
    { kind: 'out' as const, title: en ? 'Not in the price' : 'ยังไม่รวมในราคา', items: pay.filter((r) => r.cells[i] === out).map((r) => r.label) },
  ]
  return (
    <>
      <section id="plans" className="py-16 lg:py-20 scroll-mt-14" style={{ background: 'var(--bg-1)' }}>
        <div className="max-w-6xl mx-auto px-4 lg:px-10">
          <div className="text-center">
            <h2 className="t-display text-[clamp(1.9rem,4vw,3rem)]">{p.title}</h2>
            <p className="t-body text-[1.1rem] leading-relaxed mt-3 mx-auto" style={{ maxWidth: 620 }}>{p.lead}</p>
            <p className="mt-3"><a href="#slider" className="underline underline-offset-4" style={{ color: 'var(--accent)', fontWeight: 600 }}>{en ? 'Not sure? Slide in what you pay today' : 'ไม่แน่ใจ? ลองรูดดูว่าแผนไหนคุ้ม'}</a></p>
            {p.tabs && (
              <nav className="inline-flex rounded-full p-1 mt-7" style={{ background: 'var(--card)', border: '1px solid var(--line)' }} aria-label="เลือกประเทศ">
                {p.tabs.map((x) => (
                  <Link key={x.href} href={x.href} aria-current={x.on ? 'page' : undefined} className="rounded-full px-5 py-2.5 text-[0.95rem]"
                    style={x.on ? { background: PLAN_BTN, color: '#fff', fontWeight: 600 } : { color: 'rgb(var(--fg) / 0.75)', fontWeight: 500 }}>
                    {x.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          <PlanRow className="card-slider card-slider-3 mt-9">
            {p.plans.map((x, i) => (
              <PlanCard key={x.name} en={en} name={x.name} fit={x.fit} price={money(x.price, currency)} per={en ? 'per month' : 'ต่อเดือน'} note={x.note}
                cta={{ href: x.cta, external: true, label: en ? 'Get started' : 'เริ่มแผนนี้', aria: en ? `Get started with ${x.name}` : `เริ่มแผน${x.name}` }}
                from={x.from ?? (en ? 'Includes:' : 'ในแผนนี้มี')} items={x.items} more={more(i)} />
            ))}
          </PlanRow>
          <Conditions>
            <ul className="space-y-2">{p.terms.map((x) => <li key={x}>{x}</li>)}</ul>
            <p><Link href={en ? '/en/terms' : '/th/terms'}>{en ? 'Read the full terms' : 'อ่านเงื่อนไขทั้งหมด'}</Link></p>
          </Conditions>
        </div>
      </section>

      <PlanSlider en={en} currency={currency} plans={p.plans} />

      <section id="compare" className="py-16 lg:py-24 scroll-mt-10" style={{ background: 'var(--bg)' }}>
        <div className="max-w-6xl mx-auto px-4 lg:px-10">
          <h2 className="t-display text-center text-[clamp(1.8rem,3.6vw,2.7rem)] mb-9">{p.compareTitle}</h2>
          <CompareTable en={en} heads={p.plans.map((x) => ({ name: x.name, price: money(x.price, currency) + (en ? '/mo' : '/เดือน') }))} groups={p.compare} />
        </div>
      </section>
    </>
  )
}
