import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ServiceDetails from '@/components/service/ServiceDetails'
import { t, type Lang } from '@/lib/i18n'

// Shared page for the monthly website packages (Thailand in THB, Thai restaurants in the US in USD).
// Prices approved by the owner on 27 Dec 2026.

const BASE = 'https://www.haliviq.com'
const MEET = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0je6QG4mvfhRlih-PGXzRyFuCp-M3VyWFMwv8cbGiikwZ9Lo_17rWIR7q_ssEg92l9juim9xXE'

export type Plan = { name: string; price: number; note?: string; fit: string; from?: string; items: string[] }
type Contact = { href: string; label: string; icon: string; bg?: string; external?: boolean }

export type MonthlyPlanPageProps = {
  lang: Lang
  path: string
  currency: 'THB' | 'USD'
  area: string
  eyebrow: string
  h1: string
  lead: string
  contacts: Contact[]
  mock: { name: string; tag: string; dishes: [string, string][]; buttons: [string, string][]; note: string }
  plansTitle: string
  plansLead: string
  plans: Plan[]
  terms: string[]
  proof: { title: string; desc: string; label: string; href: string }
  details: Omit<React.ComponentProps<typeof ServiceDetails>, 'lang' | 'color'>
  ctaTitle: string
  ctaDesc: string
}

export const LINE: Contact = { href: 'https://lin.ee/zyTrkx4', label: 'คุยทาง LINE', icon: 'ti-brand-line', bg: '#067A3A', external: true }
export const PHONE: Contact = { href: 'tel:+66909189009', label: 'โทร 090 918 9009', icon: 'ti-phone' }
export const MEET_TH: Contact = { href: MEET, label: 'นัดวิดีโอคอลฟรี 30 นาที', icon: 'ti-video', external: true }
export const MEET_EN: Contact = { href: MEET, label: 'Book a free 30-min call', icon: 'ti-video', external: true }
export const WHATSAPP_US = (text: string): Contact => ({ href: `https://wa.me/12063793643?text=${encodeURIComponent(text)}`, label: 'Message us on WhatsApp', icon: 'ti-brand-whatsapp', bg: '#0B7A43', external: true })

const money = (n: number, c: 'THB' | 'USD') => (c === 'USD' ? '$' : '฿') + n.toLocaleString('en-US')

function Contacts({ items }: { items: Contact[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((c) => (
        <a key={c.href} href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          className="inline-flex items-center gap-2 rounded-full px-7 py-3.5"
          style={c.bg ? { background: c.bg, color: '#fff', fontWeight: 600 } : { border: '1.5px solid rgb(var(--fg) / 0.25)', color: 'var(--ink)', fontWeight: 500 }}>
          <i className={`ti ${c.icon}`} style={{ fontSize: 19 }} aria-hidden="true" /> {c.label}
        </a>
      ))}
    </div>
  )
}

export default function MonthlyPlanPage(p: MonthlyPlanPageProps) {
  const { lang, currency } = p
  const en = lang === 'en'
  const tr = t[lang] as any
  const url = `${BASE}/${lang}${p.path}`
  const ld = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service', name: p.h1, description: p.lead, inLanguage: lang, url, areaServed: p.area,
        provider: { '@type': 'Organization', name: 'Haliviq', url: BASE },
        offers: p.plans.map((x) => ({
          '@type': 'Offer', name: x.name, price: x.price, priceCurrency: currency, url,
          priceSpecification: { '@type': 'UnitPriceSpecification', price: x.price, priceCurrency: currency, unitCode: 'MON' },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: en ? 'Home' : 'หน้าแรก', item: `${BASE}/${lang}` },
          { '@type': 'ListItem', position: 2, name: en ? 'Services' : 'บริการ', item: `${BASE}/${lang}/services` },
          { '@type': 'ListItem', position: 3, name: p.h1 },
        ],
      },
    ],
  }).replace(/</g, '\\u003c')

  return (
    <>
      <Navbar lang={lang} tr={tr} />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />

        <section className="relative overflow-hidden pt-[120px] pb-20" style={{ background: 'var(--bg)' }}>
          <div className="max-w-6xl mx-auto px-4 lg:px-10 grid lg:grid-cols-[1.15fr_1fr] gap-14 items-center">
            <div>
              <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>{p.eyebrow}</p>
              <h1 className="mt-3" style={{ color: 'var(--heading)', fontWeight: 700, fontSize: 'clamp(2.2rem,5vw,3.75rem)', lineHeight: 1.25, textWrap: 'balance' }}>
                {/* Thai has no spaces between words, so keep each phrase together when the line breaks */}
                {en ? p.h1 : p.h1.split(' ').map((w, i) => <span key={i}>{i > 0 && ' '}<span className="inline-block">{w}</span></span>)}
              </h1>
              <p className="mt-6 mb-8 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.15rem', maxWidth: 560 }}>{p.lead}</p>
              <Contacts items={p.contacts} />
              <p className="mt-6">
                <a href="#plans" className="underline" style={{ color: 'var(--accent)', fontWeight: 600 }}>{en ? 'See monthly prices' : 'ดูราคารายเดือน'}</a>
              </p>
            </div>

            <figure className="mx-auto w-full" style={{ maxWidth: 300 }}>
              <div className="rounded-[36px] p-2.5" style={{ background: '#17152B', boxShadow: '0 30px 60px -24px rgba(26,27,46,.55)' }}>
                <div className="rounded-[27px] overflow-hidden" style={{ background: '#FFFDF8', color: '#2B2118' }}>
                  <div className="px-5 pt-8 pb-6" style={{ background: 'linear-gradient(150deg,#7A2E1D,#C4622D)', color: '#fff' }}>
                    <i className="ti ti-soup" style={{ fontSize: 34 }} aria-hidden="true" />
                    <p className="mt-3" style={{ fontWeight: 700, fontSize: '1.3rem', lineHeight: 1.3 }}>{p.mock.name}</p>
                    <p className="text-sm mt-1">{p.mock.tag}</p>
                  </div>
                  <ul className="px-5 py-3">
                    {p.mock.dishes.map(([d, pr]) => (
                      <li key={d} className="flex justify-between gap-3 py-2.5 text-sm" style={{ borderBottom: '1px solid #EFE6D8' }}>
                        <span>{d}</span><span style={{ fontWeight: 700 }}>{pr}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-3 gap-2 px-4 pb-6 pt-2">
                    {p.mock.buttons.map(([icon, label]) => (
                      <span key={label} className="flex flex-col items-center gap-1 rounded-xl py-3 text-xs" style={{ background: '#F6EBDD', color: '#7A2E1D', fontWeight: 600 }}>
                        <i className={`ti ${icon}`} style={{ fontSize: 20 }} aria-hidden="true" />{label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <figcaption className="text-center text-sm mt-4" style={{ color: 'rgb(var(--fg) / 0.7)' }}>{p.mock.note}</figcaption>
            </figure>
          </div>
        </section>

        <section id="plans" className="py-20 lg:py-24 scroll-mt-20" style={{ background: 'var(--bg-1)' }}>
          <div className="max-w-6xl mx-auto px-4 lg:px-10">
            <h2 className="t-display text-[clamp(1.9rem,4vw,3rem)]">{p.plansTitle}</h2>
            <p className="t-body text-[1.1rem] leading-relaxed mt-4 mb-10" style={{ maxWidth: 640 }}>{p.plansLead}</p>
            <div className="card-slider card-slider-3">
              {p.plans.map((x) => (
                <article key={x.name} className="flex flex-col rounded-[24px] p-7" style={{ background: 'var(--card)', border: '1px solid var(--line)' }}>
                  <h3 style={{ color: 'var(--heading)', fontWeight: 700, fontSize: '1.35rem' }}>{x.name}</h3>
                  <p className="mt-3" style={{ color: 'var(--ink)' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 700, lineHeight: 1.2 }}>{money(x.price, currency)}</span>
                    <span style={{ color: 'rgb(var(--fg) / 0.7)' }}>{en ? ' /month' : ' /เดือน'}</span>
                  </p>
                  {x.note && <p className="mt-1 leading-relaxed" style={{ color: 'var(--ink)', fontWeight: 600 }}>{x.note}</p>}
                  <p className="t-body mt-3 leading-relaxed">{x.fit}</p>
                  <div className="mt-5 pt-5" style={{ borderTop: '1px solid var(--line)' }}>
                    {x.from && <p className="mb-3" style={{ color: 'var(--ink)', fontWeight: 600 }}>{x.from}</p>}
                    <ul className="space-y-2.5">
                      {x.items.map((it) => (
                        <li key={it} className="flex gap-2.5 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.88)' }}>
                          <i className="ti ti-check shrink-0 mt-1" style={{ fontSize: 16, color: 'var(--accent-2)' }} aria-hidden="true" />{it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <div className="mt-8 rounded-[20px] p-6" style={{ border: '1px solid var(--line)' }}>
              <h3 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.2rem', lineHeight: 1.4 }}>{en ? 'Good to know before you choose' : 'เรื่องที่ควรรู้ก่อนเลือก'}</h3>
              <ul className="mt-3 space-y-2 list-disc pl-5 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.85)' }}>
                {p.terms.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <ServiceDetails lang={lang} color="var(--accent)" {...p.details} />

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="max-w-6xl mx-auto px-4 lg:px-10 grid lg:grid-cols-2 gap-12">
            <div>
              <h2 style={{ color: 'var(--heading)', fontWeight: 700, fontSize: '1.7rem', lineHeight: 1.35 }}>{p.ctaTitle}</h2>
              <p className="t-body mt-3 mb-6 leading-relaxed">{p.ctaDesc}</p>
              <Contacts items={p.contacts} />
            </div>
            <div className="lg:pl-10 lg:border-l" style={{ borderColor: 'var(--line)' }}>
              <h2 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.25rem' }}>{p.proof.title}</h2>
              <p className="t-body mt-3 mb-4 leading-relaxed">{p.proof.desc}</p>
              <Link href={p.proof.href} className="underline" style={{ color: 'var(--accent)', fontWeight: 600 }}>{p.proof.label}</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} tr={tr} />
    </>
  )
}
