import { PRICING, DISCOUNT_PCT } from '@/lib/pricing-data'
import type { Lang } from '@/lib/i18n'

// One description of the company for search engines and AI assistants.
// Every page that mentions Haliviq in structured data should use this or point to ORG_ID.
const BASE = 'https://www.haliviq.com'
export const ORG_ID = `${BASE}/#organization`
export const orgRef = { '@type': 'Organization', '@id': ORG_ID, name: 'Haliviq', url: BASE } as const

export function organizationLd(lang: Lang) {
  const en = lang === 'en'
  return {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: 'Haliviq',
    url: BASE,
    logo: `${BASE}/favicon.png`,
    image: `${BASE}/og/haliviq-og.png`,
    slogan: 'Human Ideas. Intelligent Future.',
    description: en
      ? 'Software, design and AI studio. Haliviq designs and builds websites, web and mobile apps, AI assistants, AI voice agents, ERP and CRM systems and brands for clients across the United States and Thailand.'
      : 'สตูดิโอซอฟต์แวร์ ดีไซน์ และ AI รับออกแบบและพัฒนาเว็บไซต์ แอปมือถือ ระบบ AI, AI รับสาย, ERP, CRM, LINE Mini App และแบรนด์ ให้ลูกค้าในไทยและสหรัฐอเมริกา',
    telephone: '+66909189009',
    email: 'info@haliviq.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'True Digital Park East, 101 Sukhumvit Road, Bang Chak, Phra Khanong',
      addressLocality: 'Bangkok',
      postalCode: '10260',
      addressCountry: 'TH',
    },
    contactPoint: [
      { '@type': 'ContactPoint', contactType: 'sales', name: 'WhatsApp (US)', telephone: '+12063793643', email: 'info@haliviq.com', areaServed: 'US', availableLanguage: ['English', 'Thai'] },
      { '@type': 'ContactPoint', contactType: 'sales', telephone: '+66909189009', email: 'info@haliviq.com', areaServed: 'TH', availableLanguage: ['Thai', 'English'] },
    ],
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Thailand' },
      ...['Singapore', 'Malaysia', 'Indonesia', 'Vietnam', 'Philippines'].map((name) => ({ '@type': 'Country', name })),
    ],
    knowsAbout: ['Web development', 'Mobile app development', 'UX/UI design', 'Branding and rebranding', 'AI assistants', 'AI voice agents', 'Workflow automation', 'ERP and CRM systems', 'LINE Mini Apps', 'Software testing', 'Fixing apps built with AI tools', 'SEO and answer engine optimization', 'PDPA compliance'],
    sameAs: [
      'https://www.facebook.com/haliviqco',
      'https://www.facebook.com/haliviq',
      'https://www.instagram.com/haliviq.co',
      'https://www.instagram.com/haliviq.asia',
      'https://www.youtube.com/@haliviqco',
      'https://www.tiktok.com/@haliviq.co',
      'https://lin.ee/zyTrkx4',
    ],
  }
}

/** Starting price of a package after the current discount, e.g. "$3,150" or "31,500 บาท". Keeps written answers in step with the pricing page. */
export function startPrice(key: string, tier: number, lang: Lang) {
  const x = PRICING.find((s) => s.key === key)?.tiers[tier]
  const v = lang === 'en' ? x?.us : x?.th
  if (v == null) throw new Error(`No ${lang} price for ${key} tier ${tier}`)
  const n = Math.round(v * (1 - DISCOUNT_PCT / 100)).toLocaleString('en-US')
  return lang === 'en' ? `$${n}` : `${n} บาท`
}
