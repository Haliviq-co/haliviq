import merged from './merged-work.json'

// Projects whose /work page repeated their case study (same title, much of the
// same text). They have one page, /case-studies/<slug>; next.config.js redirects
// the old /work/<slug> URL there.
export const hasWorkPage = (slug: string) => !merged.includes(slug)

export const workHref = (lang: string, slug: string) =>
  `/${lang}/${hasWorkPage(slug) ? 'work' : 'case-studies'}/${slug}`
