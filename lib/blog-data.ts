import type { Article, BlogCat } from './blog-types'
import { techArticles } from './blog/tech'
import { tech2Articles } from './blog/tech2'
import { aiBizArticles } from './blog/aibiz'
import { designArticles } from './blog/design'
import { caseArticles } from './blog/cases'
import { vibeArticles } from './blog/vibe'
import { qaArticles } from './blog/qa'
import { soroArticles } from './blog/soro'
import { shopArticles } from './blog/shop'
import { guideArticles } from './blog/guides'
import { fixLovableArticles } from './blog/fixlovable'
import { restaurantCostArticles } from './blog/restaurantcost'

export type { Article, BlogCat }

export const articles: Article[] = [...restaurantCostArticles, ...techArticles, ...tech2Articles, ...aiBizArticles, ...designArticles, ...caseArticles, ...vibeArticles, ...qaArticles, ...soroArticles, ...shopArticles, ...guideArticles, ...fixLovableArticles]
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export const blogCategories: BlogCat[] = ['Technology', 'AI', 'Design', 'Business', 'Case Study']

// Covers with the Thai headline baked in have an English copy (cover-en.jpg) for /en pages.
const EN_COVERS = new Set<string>(['restaurant-website-cost', 'ai-for-small-shops', 'fix-lovable-app', 'accessibility-wcag', 'ai-agent-guardrails', 'ai-product-2025', 'ai-regulation-world', 'before-hiring-web-developer-checklist', 'automate-repetitive-shop-work', 'build-vs-buy', 'check-shop-stock-on-phone', 'choose-custom-web-app-development-company', 'clinic-booking-no-missed-appointments', 'dx-mistakes', 'how-to-write-test-cases', 'legacy-modernization', 'lovable-app-security-checklist', 'mobile-payments-asean', 'nextjs-perf', 'passkeys-passwordless', 'rag-in-production', 'restaurant-orders-no-missed-tickets', 'shop-app-or-line-oa', 'shop-website-features', 'small-hotel-direct-bookings', 'thai-typography', 'thailand-pdpa-guide', 'ux-research', 'website-redesign-keep-google-rankings', 'why-design-system-matters'])
export const coverOf = (a: Article, lang: 'th' | 'en' = 'th') =>
  lang === 'en' && EN_COVERS.has(a.slug) ? `/images/blog/${a.slug}/cover-en.jpg` : `/images/blog/${a.slug}/cover.jpg`
export const figureOf = (a: Article) => `/images/blog/${a.slug}/figure.jpg`
export const getArticle = (slug: string) => articles.find((a) => a.slug === slug)

export function formatDate(iso: string, lang: 'th' | 'en') {
  const d = new Date(iso + 'T00:00:00Z')
  if (lang === 'en') return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  const m = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.']
  return `${d.getUTCDate()} ${m[d.getUTCMonth()]} ${d.getUTCFullYear() + 543}`
}
