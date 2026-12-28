import LiveDemo from '@/components/service/demo/LiveDemo'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import FAQ from '@/components/FAQ'
import PricingPlans from '@/components/pricing/PricingPlans'
import { t, type Lang } from '@/lib/i18n'
import { OG_IMAGES } from '@/lib/seo'
import { WA_CITIES } from '@/lib/wa-cities'

// English-only local pages for US cities; Thai paths 404.
export const dynamicParams = false

export async function generateStaticParams() {
  return WA_CITIES.map((c) => ({ lang: 'en', city: c.slug }))
}

const BASE = 'https://www.haliviq.com'

export async function generateMetadata(props: { params: Promise<{ lang: Lang; city: string }> }): Promise<Metadata> {
  const params = await props.params
  const c = WA_CITIES.find((x) => x.slug === params.city)
  if (!c) return {}
  const title = `Website Design in ${c.name}, ${c.stateCode} | Small Business & Restaurant Websites | Haliviq`
  const description = `Custom websites for ${c.name}, ${c.stateCode} businesses: fast, mobile-friendly, easy to update yourself. Restaurant menus, booking and AI. Fixed price, message us on WhatsApp.`
  const url = `${BASE}/en/web-design/${c.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

const WA_LINK = (city: string, st: string) =>
  `https://wa.me/12063793643?text=${encodeURIComponent(`Hi Haliviq, I have a business in ${city}, ${st} and I'm interested in a website.`)}`

export default async function Page(props: { params: Promise<{ lang: Lang; city: string }> }) {
  const params = await props.params
  const c = WA_CITIES.find((x) => x.slug === params.city)
  if (!c || params.lang !== 'en') notFound()
  const lang: Lang = 'en'
  const tr = t[lang] as any
  const others = [...WA_CITIES.filter((x) => x.slug !== c.slug && x.state === c.state), ...WA_CITIES.filter((x) => x.slug !== c.slug && x.state !== c.state)].slice(0, 8)
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: `Haliviq: website design in ${c.name}, ${c.stateCode}`,
        url: `${BASE}/en/web-design/${c.slug}`,
        image: `${BASE}/og/haliviq-og.png`,
        description: c.intro,
        areaServed: [{ '@type': 'City', name: `${c.name}, ${c.stateCode}` }, ...c.near.map((n) => ({ '@type': 'City', name: n.includes(',') ? n : `${n}, ${c.stateCode}` })), { '@type': 'AdministrativeArea', name: c.county }],
        address: { '@type': 'PostalAddress', addressLocality: 'Shelton', addressRegion: 'WA', addressCountry: 'US' },
        priceRange: '$$',
        email: 'info@haliviq.com',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/en` },
          { '@type': 'ListItem', position: 2, name: 'Website design in the US', item: `${BASE}/en/web-design` },
          { '@type': 'ListItem', position: 3, name: `Website design in ${c.name}, ${c.stateCode}` },
        ],
      },
    ],
  }
  const points = [
    { icon: 'ti-device-mobile', title: 'Fast on every phone', body: 'Most local customers find you on a phone. Pages load in about a second on fast global hosting.' },
    { icon: 'ti-edit', title: 'Update it yourself', body: 'Change menus, prices, photos, hours and specials from your phone, no developer needed.' },
    { icon: 'ti-map-pin', title: `Found in ${c.name}`, body: 'Local SEO, Google Business Profile setup and structured data so you show up for searches near you and in AI answers.' },
    { icon: 'ti-brand-whatsapp', title: 'Talk to the builders', body: 'Message us on WhatsApp and talk directly to the team that builds your site. Fixed price, no surprises.' },
  ]

  return (
    <>
      <Navbar lang={lang} tr={tr} />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
        <section className="relative overflow-hidden pt-[120px] pb-16" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>{c.name}, {c.state} · {c.local ? c.county : 'Remote team, US-based'}</p>
            <h1 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2.2rem,5vw,3.75rem)', lineHeight: 1.1 }}>
              Website design for {c.name} restaurants and small businesses
            </h1>
            <p className="mt-6" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.15rem', maxWidth: 720 }}>{c.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={WA_LINK(c.name, c.stateCode)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold" style={{ background: '#25D366', color: '#fff' }}>
                <i className="ti ti-brand-whatsapp" style={{ fontSize: 19 }} aria-hidden="true" /> Message us on WhatsApp
              </a>
              <Link href="/en/pricing" className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-medium" style={{ border: '1px solid rgb(var(--fg) / 0.3)', color: 'var(--ink)' }}>
                See all prices
              </Link>
            </div>
            <p className="mt-4 text-sm" style={{ color: 'rgb(var(--fg) / 0.6)' }}>Also serving {c.near.join(', ')}.</p>
          </div>
        </section>

        <LiveDemo slug="web-design" lang="en" />

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <div className="card-slider">
              {points.map((p) => (
                <div key={p.title} className="p-8 rounded-2xl" style={{ background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.07)' }}>
                  <div className="flex items-start gap-5">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: 'rgba(123,110,246,0.15)' }}>
                      <i className={`ti ${p.icon}`} style={{ fontSize: 20, color: 'var(--accent)' }} aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="mb-2" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.3rem' }}>{p.title}</h2>
                      <p className="leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.05rem' }}>{p.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-14">
              <h2 className="font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)' }}>{c.angle.title}</h2>
              <p className="mt-4" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.1rem', maxWidth: 760 }}>{c.angle.body}</p>
            </div>
          </div>
        </section>

        <section className="py-20" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>Pricing</p>
              <h2 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2rem,4.2vw,3.25rem)' }}>Website packages for {c.name} businesses</h2>
              <p className="mx-auto mt-4" style={{ color: 'rgb(var(--fg) / 0.8)', maxWidth: 620 }}>
                Already have a site? Moving it to faster hosting starts from $100, and a self-edit admin for your menu and photos from $480.
              </p>
            </div>
            <div className="mt-10"><PricingPlans lang={lang} keys={['web', 'webai', 'ecom']} /></div>
          </div>
        </section>

        <section className="py-20" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <FAQ embedded lang={lang} h2={`Website questions from ${c.name} businesses`} items={c.faqs} />
            <p className="mt-12 text-sm" style={{ color: 'rgb(var(--fg) / 0.7)' }}>
              We also build websites in{' '}
              {others.map((o, i) => (
                <span key={o.slug}>
                  <Link href={`/en/web-design/${o.slug}`} className="underline" style={{ color: 'var(--accent)' }}>{o.name}, {o.stateCode}</Link>
                  {i < others.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </p>
          </div>
        </section>
      </main>
      <Footer lang={lang} tr={tr} />
    </>
  )
}
