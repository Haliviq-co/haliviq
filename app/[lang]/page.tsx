import { organizationLd } from '@/lib/company'
import { t, type Lang } from '@/lib/i18n'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import CoreSkills from '@/components/CoreSkills'
import WhatWeDo from '@/components/WhatWeDo'
import FlowDiagram from '@/components/FlowDiagram'
import Testimonials from '@/components/Testimonials'
import Clients from '@/components/Clients'
import AdVideo from '@/components/AdVideo'
import Work from '@/components/Work'
import FeaturedWork from '@/components/FeaturedWork'
import PortfolioGallery from '@/components/PortfolioGallery'
import LatestThinking from '@/components/LatestThinking'
import FAQ from '@/components/FAQ'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import { alt } from '@/lib/seo'

export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

export async function generateMetadata(props: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const params = await props.params;
  const lang = params.lang === 'en' ? 'en' : 'th'
  return { alternates: alt(`https://www.haliviq.com/${lang}`) }
}

export default async function HomePage(props: { params: Promise<{ lang: string }> }) {
  const params = await props.params;
  const lang = (params.lang === 'en' ? 'en' : 'th') as Lang
  const tr = t[lang] as any

  const orgLd = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationLd(lang),
      {
        '@type': 'WebSite',
        '@id': 'https://www.haliviq.com/#website',
        url: 'https://www.haliviq.com',
        name: 'Haliviq',
        inLanguage: ['th', 'en'],
        publisher: { '@id': 'https://www.haliviq.com/#organization' },
      },
    ],
  }

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      <Navbar lang={lang} tr={tr} transparent />
      <Hero lang={lang} tr={tr} />
      <Clients lang={lang} tr={tr} />
      <AdVideo lang={lang} />
      <CoreSkills lang={lang} tr={tr} />
      <FeaturedWork lang={lang} tr={tr} />
      <WhatWeDo lang={lang} tr={tr} />
      <FlowDiagram lang={lang} />
      <Testimonials lang={lang} />
      {/* Services and Work sections removed */}
      <PortfolioGallery lang={lang} tr={tr} />
      <LatestThinking lang={lang} tr={tr} />
      <FAQ lang={lang} tr={tr} />
      <CTA lang={lang} tr={tr} />
      <Footer lang={lang} tr={tr} />
    </main>
  )
}
