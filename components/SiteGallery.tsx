import { getSiteGallery } from '@/lib/site-gallery'

// "The live website" section: desktop screenshots in browser frames and phone screenshots
// in device frames. Renders nothing for projects without screenshots in lib/site-gallery.ts.
// Projects marked `design` show screens drawn by Haliviq and say so next to the pictures.
type Shot = { src: string; i: number; host: string; client: string; en: boolean; design?: boolean }

const noteOf = (en: boolean) => en ? 'Design preview by Haliviq, not a screenshot of the live product. Names, prices and numbers are samples.' : 'ภาพตัวอย่างดีไซน์โดย Haliviq ไม่ใช่ภาพหน้าจอจริง ชื่อ ราคา และตัวเลขเป็นตัวอย่าง'
const altOf = (client: string, en: boolean, mobile: boolean, i: number, design?: boolean) => design
  ? `${client} ${en ? `design preview, ${mobile ? 'mobile' : 'desktop'}` : `ภาพตัวอย่างดีไซน์ ${mobile ? 'หน้าจอมือถือ' : 'หน้าจอเดสก์ท็อป'}`} ${i + 1}`
  : `${client} ${en ? `website, ${mobile ? 'mobile' : 'desktop'}` : `เว็บไซต์ ${mobile ? 'หน้าจอมือถือ' : 'หน้าจอเดสก์ท็อป'}`} ${i + 1}`

function Browser({ src, i, host, client, en, design }: Shot) {
  return (
    <figure className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgb(var(--fg) / 0.12)', boxShadow: '0 30px 70px -30px rgb(0 0 0 / 0.55)', background: '#f4f2ef' }}>
      <div className="flex items-center gap-1.5 px-3 h-7" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
        <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
        <span className="ml-3 flex-1 max-w-[260px] mx-auto h-4 rounded-md text-[10px] leading-4 text-center truncate" style={{ background: '#e4e1dd', color: '#6e6864' }}>{host}</span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={altOf(client, en, false, i, design)} loading="lazy" width={1600} height={1000} className="w-full h-auto block" />
    </figure>
  )
}

function Phone({ src, i, client, en, design, style }: Shot & { style?: React.CSSProperties }) {
  return (
    <div className="rounded-[30px] p-[6px]" style={{ background: 'linear-gradient(160deg, #7B6EF6, #5A4ED4)', border: '1px solid rgb(255 255 255 / 0.28)', boxShadow: '0 30px 60px -25px rgb(0 0 0 / 0.6)', ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={altOf(client, en, true, i, design)} loading="lazy" width={720} height={1558} className="w-full h-auto block rounded-[24px]" />
    </div>
  )
}

const hostOf = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

// One desktop and one phone screenshot of the live site, side by side, for a single block of the case study.
export function RealScreens({ slug, lang, client, n, flip }: { slug: string; lang: 'th' | 'en'; client: string; n: number; flip?: boolean }) {
  const g = getSiteGallery(slug, lang)
  const d = g?.desktop[n]
  const p = g?.mobile[n]
  if (!g || !d || !p) return null
  const en = lang === 'en'
  const s = { host: hostOf(g.url) || client, client, en, i: n, design: Boolean(g.design) }
  return (
    <div className={`relative mt-10 grid gap-8 lg:gap-10 items-center ${flip ? 'lg:grid-cols-[210px_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_210px]'}`}>
      <div className={flip ? 'lg:order-2' : ''}><Browser src={d} {...s} /></div>
      <div className="w-[62%] max-w-[230px] lg:w-full mx-auto"><Phone src={p} {...s} /></div>
      <p className="lg:col-span-2 lg:order-3 text-center lg:text-left text-xs" style={{ color: 'rgb(var(--fg) / 0.6)' }}>{g.design ? noteOf(en) : en ? `Screens from the public website, ${s.host}` : `ภาพหน้าจอจากเว็บไซต์จริง ${s.host}`}</p>
    </div>
  )
}

// Two app screens for one solution block. DEDE's third block is the program website, so it gets a browser and a phone instead.
export function AppScreens({ slug, lang, client, n }: { slug: string; lang: 'th' | 'en'; client: string; n: number }) {
  const en = lang === 'en'
  const g = getSiteGallery(slug, lang)
  if (g?.design !== 'app') return null
  const s = { host: client, client, en, design: true }
  const pair = g.mobile.slice(n * 2, n * 2 + 2)
  const dir = `/images/case-studies/${slug}/ui/${lang}`
  return (
    <div>
      {pair.length ? (
        <div className="grid grid-cols-2 gap-4 lg:gap-7 max-w-[480px] mx-auto">
          {pair.map((src, k) => <Phone key={src} src={src} i={n * 2 + k} {...s} style={{ marginTop: k ? 40 : 0, marginBottom: k ? 0 : 40 }} />)}
        </div>
      ) : slug === 'dede' && (
        <div className="relative pb-10 pr-8">
          <Browser src={`${dir}/d-5.webp`} i={4} {...s} />
          <div className="absolute right-0 bottom-0 w-[24%]"><Phone src={`${dir}/p-5.webp`} i={4} {...s} style={{ borderRadius: 16, padding: 3 }} /></div>
        </div>
      )}
      <p className="text-center mt-6 text-xs" style={{ color: 'rgb(var(--fg) / 0.6)' }}>{noteOf(en)}</p>
    </div>
  )
}

export default function SiteGallery({ slug, lang, client, later = 0 }: { slug: string; lang: 'th' | 'en'; client: string; later?: number }) {
  const g = getSiteGallery(slug, lang)
  if (!g) return null
  const en = lang === 'en'
  const host = hostOf(g.url)
  const s = { host: host || client, client, en, design: Boolean(g.design) }
  const app = g.design === 'app'
  // App case studies already show every screen next to its solution.
  if (app && later > 0) return null

  return (
    <section className="pb-16 lg:pb-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <h2 className="t-display text-[clamp(1.5rem,3vw,2.3rem)] mb-3" style={{ color: 'var(--heading)', lineHeight: 1.4 }}>
          <span aria-hidden="true" className="inline-block w-4 h-4 rounded-full mr-4 align-middle" style={{ background: 'var(--accent)', boxShadow: '0 0 22px 4px rgb(123 110 246 / 0.55)' }} />
          {app ? (en ? 'App design' : 'ดีไซน์แอป') : g.design ? (en ? 'UX/UI design' : 'ดีไซน์ UX/UI') : en ? 'The live website' : 'หน้าเว็บไซต์จริง'}
        </h2>
        <p className="mb-10 max-w-2xl" style={{ color: 'rgb(var(--fg) / 0.65)', lineHeight: 1.7 }}>
          {g.design ? noteOf(en) : (
            <>
            {en ? 'Screens from the site as it runs today, on desktop and on mobile.' : 'ภาพหน้าจอจากเว็บไซต์ที่ใช้งานจริง ทั้งบนคอมพิวเตอร์และมือถือ'}{' '}
              <a href={g.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4" style={{ color: 'var(--accent)' }}>{host} ↗</a>
            </>
          )}
        </p>

        {app ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 items-start gap-5 lg:gap-8 max-w-5xl mx-auto">
            {(g.mobile.length > 4 ? [0, 2, 4, 5] : [0, 1, 2, 3]).map((i, k) => <Phone key={i} src={g.mobile[i]} i={i} {...s} style={{ marginTop: k % 2 ? 32 : 0 }} />)}
          </div>
        ) : later > 0 ? (
          // Screens 1 to `later` sit next to the solutions further down the page; the rest are shown here.
          <div className="flex flex-col gap-10 lg:gap-14">
            {g.desktop.map((d, i) => (i === 0 || i > later) && g.mobile[i] && (
              <div key={d} className="grid gap-8 lg:gap-10 items-center lg:grid-cols-[minmax(0,1fr)_240px]">
                <Browser src={d} i={i} {...s} />
                <div className="w-[62%] max-w-[230px] lg:max-w-none lg:w-full mx-auto"><Phone src={g.mobile[i]} i={i} {...s} /></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid gap-6 lg:gap-8 lg:grid-cols-2">
              {g.desktop.map((src, i) => (
                // First shot full width; the last one too when the rest would leave it alone on its row.
                <div key={src} className={i === 0 || (i === g.desktop.length - 1 && g.desktop.length % 2 === 0) ? 'lg:col-span-2' : ''}><Browser src={src} i={i} {...s} /></div>
              ))}
            </div>
            <div className="mt-12 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 items-start gap-5 lg:gap-8 max-w-5xl mx-auto">
              {g.mobile.map((src, i) => <Phone key={src} src={src} i={i} {...s} style={{ marginTop: i % 2 ? 32 : 0 }} />)}
            </div>
          </>
        )}
      </div>
    </section>
  )
}
