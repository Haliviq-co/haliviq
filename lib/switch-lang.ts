import { type Lang } from '@/lib/i18n'

// The same page in the other language. The US city pages (/en/web-design/...)
// exist in English only, so Thai goes to the web development service page.
export function switchLangPath(pathname: string, target: Lang): string {
  const rest = pathname.split('/').slice(2).join('/')
  if (target === 'th' && /^web-design(\/|$)/.test(rest)) return '/th/services/web-development'
  return `/${target}${rest ? '/' + rest : ''}`
}
