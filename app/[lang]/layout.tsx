import type { Metadata } from 'next'
import { type Lang } from '@/lib/i18n'
import CookieBanner from '@/components/CookieBanner'
import ChatBot from '@/components/ChatBot'
import SiteDocument, { siteMetadata } from '@/components/SiteDocument'

// Only /th and /en exist. Any other first segment (e.g. /foo.txt) is a 404.
export const dynamicParams = false

export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

export async function generateMetadata({ params }: { params: { lang: Lang } }): Promise<Metadata> {
  const isEN = params.lang === 'en'
  return {
    ...siteMetadata,
    title: isEN ? 'Haliviq | Web, App and AI Development Studio' : 'Haliviq | รับทำเว็บไซต์ แอป และระบบ AI ในกรุงเทพฯ',
    description: isEN
      ? 'Haliviq is a design and AI studio in Bangkok. We turn human ideas into intelligent products: UX/UI design, websites, mobile apps, LINE mini apps and AI tools for Thai and Southeast Asian teams.'
      : 'Haliviq เป็นสตูดิโอดีไซน์และ AI ในกรุงเทพฯ เปลี่ยนความคิดของคนให้เป็นผลิตภัณฑ์ที่ฉลาดขึ้น ทั้งออกแบบ UX/UI, website, แอปมือถือ, LINE mini app และระบบ AI ให้ทีมในไทยและเอเชียตะวันออกเฉียงใต้',
  }
}

export default function LangLayout({ children, params }: { children: React.ReactNode; params: { lang: Lang } }) {
  const lang = (params.lang === 'en' ? 'en' : 'th') as Lang
  return (
    <SiteDocument lang={lang}>
      {children}
      <ChatBot lang={lang} />
      <CookieBanner lang={lang} />
    </SiteDocument>
  )
}
