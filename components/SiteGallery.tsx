import { getSiteGallery } from '@/lib/site-gallery'

// "The live website" section: desktop screenshots in browser frames and phone screenshots
// in device frames. Renders nothing for projects without screenshots in lib/site-gallery.ts.
export default function SiteGallery({ slug, lang, client }: { slug: string; lang: 'th' | 'en'; client: string }) {
  const g = getSiteGallery(slug)
  if (!g) return null
  const en = lang === 'en'
  const host = g.url.replace(/^https?:\/\//, '').replace(/\/$/, '')

  const Browser = ({ src, i }: { src: string; i: number }) => (
    <figure className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgb(var(--fg) / 0.12)', boxShadow: '0 30px 70px -30px rgb(0 0 0 / 0.55)', background: '#f4f2ef' }}>
      <div className="flex items-center gap-1.5 px-3 h-7" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-3 flex-1 max-w-[260px] mx-auto h-4 rounded-md text-[10px] leading-4 text-center truncate" style={{ background: '#e4e1dd', color: '#6e6864' }}>{host}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={`${client} ${en ? 'website, desktop' : 'เว็บไซต์ หน้าจอเดสก์ท็อป'} ${i + 1}`} loading="lazy" width={1600} height={1000} className="w-full h-auto block" />
    </figure>
  )

  return (
    <section className="pb-16 lg:pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <h2 className="t-display text-[clamp(1.5rem,3vw,2.3rem)] mb-3" style={{ color: 'var(--heading)', lineHeight: 1.4 }}>
          <span aria-hidden="true" className="inline-block w-4 h-4 rounded-full mr-4 align-middle" style={{ background: 'var(--accent)', boxShadow: '0 0 22px 4px rgb(123 110 246 / 0.55)' }} />
          {en ? 'The live website' : 'หน้าเว็บไซต์จริง'}
        </h2>
        <p className="mb-10 max-w-2xl" style={{ color: 'rgb(var(--fg) / 0.65)', lineHeight: 1.7 }}>
          {en ? 'Screens from the site as it runs today, on desktop and on mobile.' : 'ภาพหน้าจอจากเว็บไซต์ที่ใช้งานจริง ทั้งบนคอมพิวเตอร์และมือถือ'}{' '}
          <a href={g.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: 'var(--accent)' }}>{host} ↗</a>
        </p>

        <div className="grid gap-6 lg:gap-8 lg:grid-cols-2">
          {g.desktop.map((src, i) => (
            // First shot full width; the last one too when the rest would leave it alone on its row.
            <div key={src} className={i === 0 || (i === g.desktop.length - 1 && g.desktop.length % 2 === 0) ? 'lg:col-span-2' : ''}><Browser src={src} i={i} /></div>
          ))}
        </div>

        <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-8 max-w-5xl mx-auto">
          {g.mobile.map((src, i) => (
            <div key={src} className="rounded-[30px] p-[6px]" style={{ background: '#0b0a14', border: '1px solid rgb(var(--fg) / 0.18)', boxShadow: '0 30px 60px -25px rgb(0 0 0 / 0.6)', marginTop: i % 2 ? 32 : 0 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${client} ${en ? 'website, mobile' : 'เว็บไซต์ หน้าจอมือถือ'} ${i + 1}`} loading="lazy" className="w-full h-auto block rounded-[24px]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
