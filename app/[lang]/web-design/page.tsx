import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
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
  const title = 'Website Design for US Small Businesses and Restaurants | Haliviq'
  const description = 'Custom, fast websites for small businesses and restaurants in Washington, California, Texas, Florida, New York and Georgia. Fixed price, US-based team, message us on WhatsApp.'
  return {
    title,
    description,
    alternates: { canonical: URL },
    openGraph: { title, description, url: URL, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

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
        <section className="relative overflow-hidden pt-[120px] pb-24" style={{ background: 'var(--bg)' }}>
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

            <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {states.map((st) => (
                <div key={st} className="rounded-2xl p-6" style={{ background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.08)' }}>
                  <h2 className="font-semibold" style={{ color: 'var(--heading)', fontSize: '1.3rem' }}>{st}</h2>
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
