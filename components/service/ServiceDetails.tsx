import Link from 'next/link'
import FAQ from '@/components/FAQ'
import { type Lang } from '@/lib/i18n'

// Body sections for service pages that have no custom postHeroSlot.
// The page files already define why/features/steps/faqs/related copy; before
// this component the layout dropped it, so those pages showed only the hero
// (~2k characters), which left Google little to rank. Theme tokens only, so it
// follows dark/light mode. Outcome stats and sample case studies are left out
// on purpose: they are not verified client results.

type Feature = { icon: string; title: string; desc: string; detail?: string }
type Step = { no: string; title: string; desc: string; detail?: string }
type FAQItem = { q: string; a: string }
type Related = { label: string; href: string }

type Props = {
  lang: Lang
  color: string
  whyTitle?: string
  whyDesc?: string
  whyPoints?: string[]
  features?: Feature[]
  steps?: Step[]
  faqs?: FAQItem[]
  related?: Related[]
}

const wrap = 'max-w-6xl mx-auto px-4 lg:px-10'
const h2 = 't-display text-[clamp(1.9rem,4vw,3rem)] mb-6'

export default function ServiceDetails({ lang, color, whyTitle, whyDesc, whyPoints, features, steps, faqs, related }: Props) {
  const en = lang === 'en'
  const prefix = `/${lang}`
  return (
    <>
      {(whyTitle || whyDesc) && (
        <section className="py-20 lg:py-28" style={{ background: 'var(--bg)' }}>
          <div className={`${wrap} grid lg:grid-cols-2 gap-12 lg:gap-20 items-start`}>
            <div>
              <p className="t-label mb-4">{en ? 'Why it matters' : 'ทำไมถึงสำคัญ'}</p>
              {whyTitle && <h2 className={h2}>{whyTitle}</h2>}
              {whyDesc && <p className="t-body text-[1.1rem] leading-relaxed opacity-90">{whyDesc}</p>}
              <Link href={`${prefix}/work`} className="inline-flex items-center gap-2 mt-6 underline underline-offset-4" style={{ color: 'var(--accent)' }}>
                {en ? 'See work we have done for clients' : 'ดูผลงานที่ทำให้ลูกค้าจริง'}
                <i className="ti ti-arrow-right" style={{ fontSize: 15 }} aria-hidden="true" />
              </Link>
            </div>
            {whyPoints && whyPoints.length > 0 && (
              <ul className="space-y-3">
                {whyPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-4 p-5 rounded-2xl" style={{ border: '1px solid var(--line)', background: 'var(--card)' }}>
                    <span className="shrink-0 font-mono text-xs mt-1" style={{ color }}>{String(i + 1).padStart(2, '0')}</span>
                    <p className="t-body text-[1.02rem] leading-relaxed">{p}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {features && features.length > 0 && (
        <section className="py-20 lg:py-28" style={{ background: 'var(--bg-1)' }}>
          <div className={wrap}>
            <p className="t-label mb-4">{en ? 'What we do' : 'สิ่งที่เราทำให้'}</p>
            <h2 className={h2}>{en ? 'What is included' : 'บริการนี้ครอบคลุมอะไรบ้าง'}</h2>
            <div className="card-slider card-slider-3 mt-10">
              {features.map((f) => (
                <article key={f.title} className="card p-7">
                  <i className={`ti ${f.icon}`} style={{ fontSize: 26, color }} aria-hidden="true" />
                  <h3 className="mt-4 mb-3 text-[1.25rem]" style={{ color: 'var(--heading)', fontWeight: 500 }}>{f.title}</h3>
                  <p className="t-body leading-relaxed">{f.desc}</p>
                  {f.detail && <p className="t-body text-sm mt-4 pt-4 opacity-70" style={{ borderTop: '1px solid var(--line)' }}>{f.detail}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {steps && steps.length > 0 && (
        <section className="py-20 lg:py-28" style={{ background: 'var(--bg)' }}>
          <div className={wrap}>
            <p className="t-label mb-4">{en ? 'How we work' : 'ขั้นตอนการทำงาน'}</p>
            <h2 className={h2}>{en ? 'Clear steps, no surprises' : 'ทุกขั้นตอนชัดเจน ไม่มีเซอร์ไพรส์'}</h2>
            <ol className="card-slider mt-10">
              {steps.map((s) => (
                <li key={s.no} className="flex gap-5 p-6 rounded-2xl" style={{ border: '1px solid var(--line)', background: 'var(--card)' }}>
                  <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 font-mono text-sm" style={{ color, border: `1px solid ${color}` }}>{s.no}</span>
                  <div>
                    <h3 className="mb-2 text-[1.1rem]" style={{ color: 'var(--heading)', fontWeight: 500 }}>{s.title}</h3>
                    <p className="t-body leading-relaxed">{s.desc}</p>
                    {s.detail && <p className="t-body text-sm mt-2 opacity-70">{s.detail}</p>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 && (
        <section className="py-20 lg:py-28" style={{ background: 'var(--bg-1)' }}>
          <div className={wrap}>
            <FAQ embedded lang={lang} h2={en ? 'Frequently asked questions' : 'คำถามที่พบบ่อย'} items={faqs} />
          </div>
        </section>
      )}

      {related && related.length > 0 && (
        <section className="py-14" style={{ background: 'var(--bg)', borderTop: '1px solid var(--line)' }}>
          <div className={wrap}>
            <p className="t-label mb-4">{en ? 'Related services' : 'บริการที่เกี่ยวข้อง'}</p>
            <ul className="flex flex-wrap gap-3">
              {related.map((r) => (
                <li key={r.href}>
                  <Link href={`${prefix}${r.href}`} className="btn-outline" style={{ fontSize: '0.95rem', padding: '10px 22px' }}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
