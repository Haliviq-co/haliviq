'use client'
import { usePathname, useRouter } from 'next/navigation'
import { type Lang } from '@/lib/i18n'
import { switchLangPath } from '@/lib/switch-lang'

export default function LangSwitcher() {
  const pathname = usePathname()
  const router = useRouter()
  const segments = pathname.split('/')
  const currentLang = (['th','en'].includes(segments[1]) ? segments[1] : 'en') as Lang

  const switchLang = (lang: Lang) => {
    if (lang === currentLang) return
    router.push(switchLangPath(pathname, lang))
  }

  return (
    <div className="flex items-center gap-0.5 rounded-full p-0.5" style={{ border: '1px solid var(--line)', background: 'rgb(var(--fg) / 0.05)' }}>
      {(['en', 'th'] as Lang[]).map(lang => (
        <button key={lang} onClick={() => switchLang(lang)}
          className="px-3 py-1.5 rounded-full text-xs transition-all"
          style={{ fontWeight:400, fontFamily:'var(--font-main)',
            background: currentLang===lang ? 'var(--purple)' : 'transparent',
            color: currentLang===lang ? '#fff' : 'var(--text-3)' }}>
          {lang === 'th' ? 'ไทย' : 'EN'}
        </button>
      ))}
    </div>
  )
}
