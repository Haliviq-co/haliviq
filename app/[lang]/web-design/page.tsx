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
import { US_CITIES } from '@/lib/wa-cities'

// English-only hub for the US city pages; the Thai path 404s.
export const dynamicParams = false

export async function generateStaticParams() {
  return [{ lang: 'en' }]
}

const URL = 'https://www.haliviq.com/en/web-design'

export async function generateMetadata(): Promise<Metadata> {
  const title = 'Small Business & Restaurant Website Design | Haliviq'
  const description = 'Custom website design for US small businesses and restaurants: fast on phones, easy to update and yours to own. Fixed prices from $2,250.'
  return {
    title,
    description,
    alternates: { canonical: URL },
    openGraph: { title, description, url: URL, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

const included = [
  { icon: 'ti-palette', title: 'A design made for you', body: 'We design each site around your business, your photos and your customers. No stock template with a new logo.' },
  { icon: 'ti-device-mobile', title: 'Built for phones first', body: 'Clear buttons to call, book, order or get directions, on every screen size.' },
  { icon: 'ti-edit', title: 'Easy to update', body: 'Add a simple admin, from $480, and change prices, photos, hours and menus yourself from your phone.' },
  { icon: 'ti-search', title: 'Ready for Google', body: 'Page titles, structured data, a sitemap and fast loading are set up before launch.' },
  { icon: 'ti-key', title: 'Yours to keep', body: 'The domain, the hosting account and the code are in your name. You can leave with everything.' },
  { icon: 'ti-receipt', title: 'One fixed price', body: 'You see the full quote before we start. If you ask for something extra, we price it first.' },
]

const work = [
  { slug: 'folium', title: 'Folium', place: 'California', body: 'Website and online store for a handcrafted fine jewelry house.' },
  { slug: 'outsider-artist', title: 'Outsider Artist', place: 'New York', body: 'Online store for a unisex sterling silver jewelry brand.' },
  { slug: 'savelberg', title: 'Savelberg', place: 'Restaurant', body: 'Bilingual website for a Michelin-starred French restaurant.' },
]

const steps = [
  { title: 'Free 30-minute call', body: 'Tell us what you sell, who your customers are and what the site has to do.' },
  { title: 'Fixed quote', body: 'You get the price, the timeline and the list of pages in writing.' },
  { title: 'Design', body: 'You see how each page will look and tell us what to change before we build.' },
  { title: 'Build and test', body: 'We build the site, then check it on phones, tablets and computers.' },
  { title: 'Launch', body: 'We connect your domain, check the basic SEO and hand over the logins.' },
]

const faqs = [
  { q: 'How much does a small business website cost?', a: 'Our custom sites start from $2,250 for 1–3 pages and from $4,500 for a 5–10 page site with a self-edit back office, after our current 10% launch discount. Domain and hosting are separate.' },
  { q: 'How long does it take?', a: 'A 1–3 page site usually takes 2–3 weeks. A 5–10 page site takes 3–5 weeks. Having your photos and text ready is what speeds it up most.' },
  { q: 'Do we need to meet in person?', a: 'No. We work by WhatsApp and video call with clients across the country. Our US team is based in Shelton, Washington.' },
  { q: 'Can you redesign the site I already have?', a: 'Yes. We keep the pages and addresses that already bring visitors from Google, and redirect the ones that change. If you like the design and only need speed, moving to faster hosting starts from $100.' },
  { q: 'Will I own my website?', a: 'Yes. You own the domain, the hosting account and the code. We set everything up in your name and hand over the logins.' },
  { q: 'Will my site be first on Google?', a: 'Nobody can promise that. We build the site so Google can read it, and set up the basics before launch. Ranking then depends on your competition, your content and your reviews, and it takes time.' },
]

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Service', name: 'Small business and restaurant website design', serviceType: 'Website design', url: URL, areaServed: { '@type': 'Country', name: 'United States' }, provider: { '@type': 'Organization', name: 'Haliviq', url: 'https://www.haliviq.com' }, offers: { '@type': 'Offer', priceCurrency: 'USD', price: '2250', description: 'Starting price for 1–3 pages' } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.haliviq.com/en' }, { '@type': 'ListItem', position: 2, name: 'Website design', item: URL }] },
  ],
}

const h2 = { color: 'var(--heading)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', lineHeight: 1.2 } as const
const body = { color: 'rgb(var(--fg) / 0.85)', fontSize: '1.05rem' } as const
const card = { background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.08)' } as const

export default async function Page(props: { params: Promise<{ lang: Lang }> }) {
  const params = await props.params
  if (params.lang !== 'en') notFound()
  const lang: Lang = 'en'
  const tr = t[lang] as any
  const states = Array.from(new Set(US_CITIES.map((c) => c.state)))
  return (
    <>
      <Navbar lang={lang} tr={tr} />
      <main>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
        <section className="relative overflow-hidden pt-[120px] pb-16" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <p style={{ color: 'var(--accent-2)', fontWeight: 600 }}>United States</p>
            <h1 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(2.2rem,5vw,3.75rem)', lineHeight: 1.1 }}>
              Website design for small businesses and restaurants
            </h1>
            <p className="mt-6" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.15rem', maxWidth: 720 }}>
              Our US team is based in Shelton, Washington and builds fast, custom websites for businesses across the country.
              You talk directly to the people who build your site, by WhatsApp and video call, at a fixed price.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={`https://wa.me/12063793643?text=${encodeURIComponent("Hi Haliviq, I'm interested in a website for my business.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-semibold" style={{ background: '#25D366', color: '#fff' }}>
                <i className="ti ti-brand-whatsapp" style={{ fontSize: 19 }} aria-hidden="true" /> Message us on WhatsApp
              </a>
              <Link href="/en/pricing" className="inline-flex items-center gap-2 rounded-xl px-7 py-4 font-medium" style={{ border: '1px solid rgb(var(--fg) / 0.3)', color: 'var(--ink)' }}>See prices</Link>
            </div>
          </div>
        </section>

        <LiveDemo slug="web-design" lang="en" />

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-semibold" style={h2}>What you get</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {included.map((p) => (
                <div key={p.title} className="rounded-2xl p-6" style={card}>
                  <i className={`ti ${p.icon}`} style={{ fontSize: 24, color: 'var(--accent)' }} aria-hidden="true" />
                  <h3 className="mt-3 font-semibold" style={{ color: 'var(--heading)', fontSize: '1.15rem' }}>{p.title}</h3>
                  <p className="mt-2" style={body}>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-semibold" style={h2}>Websites we have built</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {work.map((w) => (
                <Link key={w.slug} href={`/en/case-studies/${w.slug}`} className="block overflow-hidden rounded-2xl" style={card}>
                  <img src={`/images/case-studies/${w.slug}/cover.jpg`} alt={`${w.title} website`} loading="lazy" className="w-full object-cover" style={{ aspectRatio: '16/10' }} />
                  <div className="p-6">
                    <p className="text-sm" style={{ color: 'var(--accent)', fontWeight: 600 }}>{w.place}</p>
                    <h3 className="mt-1 font-semibold" style={{ color: 'var(--heading)', fontSize: '1.15rem' }}>{w.title}</h3>
                    <p className="mt-2" style={body}>{w.body}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-semibold" style={h2}>Website design for restaurants</h2>
            <p className="mt-4" style={{ ...body, maxWidth: 760 }}>
              Guests want the menu, the hours and a way to order or book. We put the menu on the page as text so phones and Google can read it,
              and add buttons to call, book and get directions. With the self-edit admin you change prices from your phone. If your guests need two languages, we can build both.
            </p>
            <p className="mt-4" style={{ ...body, maxWidth: 760 }}>
              Not sure if you need a custom site? Read our guide:{' '}
              <Link href="/en/blog/restaurant-website-cost" className="underline" style={{ color: 'var(--accent)' }}>how much a restaurant website costs</Link>.
            </p>
          </div>
        </section>

        <section className="py-20" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="font-semibold" style={h2}>Website design prices</h2>
              <p className="mx-auto mt-4" style={{ ...body, maxWidth: 620 }}>Starting prices. You get a fixed quote after a free 30-minute call.</p>
            </div>
            <div className="mt-10"><PricingPlans lang={lang} keys={['web', 'webai', 'ecom']} /></div>
          </div>
        </section>

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-semibold" style={h2}>How it works</h2>
            <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {steps.map((p, i) => (
                <li key={p.title} className="rounded-2xl p-6" style={card}>
                  <p style={{ color: 'var(--accent)', fontWeight: 600 }}>{i + 1}</p>
                  <h3 className="mt-1 font-semibold" style={{ color: 'var(--heading)', fontSize: '1.15rem' }}>{p.title}</h3>
                  <p className="mt-2" style={body}>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="py-20" style={{ background: 'var(--bg)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <FAQ embedded lang={lang} h2="Website design questions" items={faqs} />
          </div>
        </section>

        <section className="py-16" style={{ background: 'var(--bg-1)' }}>
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="font-semibold" style={h2}>Where we work</h2>
            <p className="mt-4" style={{ ...body, maxWidth: 720 }}>We work remotely with businesses across the US. These are the areas we have pages for.</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {states.map((st) => (
                <div key={st} className="rounded-2xl p-6" style={{ background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.08)' }}>
                  <h3 className="font-semibold" style={{ color: 'var(--heading)', fontSize: '1.3rem' }}>{st}</h3>
                  <ul className="mt-3 space-y-2">
                    {US_CITIES.filter((c) => c.state === st).map((c) => (
                      <li key={c.slug}>
                        <Link href={`/en/web-design/${c.slug}`} className="underline" style={{ color: 'var(--accent)' }}>
                          Website design in {c.name}, {c.stateCode}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} tr={tr} />
    </>
  )
}
