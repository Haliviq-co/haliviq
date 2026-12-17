'use client'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { type Lang, type T } from '@/lib/i18n'

type Props = { lang: Lang; tr: T }

/*
  Hero laid out like haliviq.app:
  - Desktop: full-bleed team video, pill tag + big headline + buttons bottom-left, short copy bottom-right.
  - Mobile: video on top, copy on a dark block underneath.
  The dark section is pinned to the dark theme. In light mode it is hidden and a
  separate light layout (banner style: black + purple headline, video
  on a lavender block; full width on mobile) shows instead. Only the visible layout's video plays.
*/
export default function Hero({ lang, tr }: Props) {
  const h = tr.hero
  const prefix = `/${lang}`
  const tag = lang === 'th' ? 'ความคิดของคน · อนาคตที่ฉลาดขึ้น' : 'Human ideas. Intelligent future.'
  const start = lang === 'th' ? 'เริ่มโปรเจกต์' : 'Start a Project'
  const darkVid = useRef<HTMLVideoElement>(null)
  const lightVid = useRef<HTMLVideoElement>(null)

  // Play only the video of the layout that is showing; follow the theme toggle.
  useEffect(() => {
    const sync = () => {
      const light = document.documentElement.getAttribute('data-theme') === 'light'
      const on = light ? lightVid.current : darkVid.current
      const off = light ? darkVid.current : lightVid.current
      off?.pause()
      if (on) { on.preload = 'auto'; on.play().catch(() => {}) }
    }
    sync()
    const mo = new MutationObserver(sync)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => mo.disconnect()
  }, [])

  const sources = (
    <>
      {/* AV1 first (sharp 1080p at ~1.6 MB); H.264 fallback for browsers without AV1 */}
      <source src="/images/hero/hero-natural-av1.mp4" type='video/mp4; codecs="av01.0.08M.08"' />
      <source src="/images/hero/hero-natural.mp4" type="video/mp4" />
    </>
  )

  return (
    <>
    {/* Light mode hero */}
    <section className="hero-light relative overflow-hidden" style={{ background: 'var(--bg)' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pt-14 lg:pt-36 pb-14 lg:pb-20 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
        <div>
          <span className="inline-block fade-up rounded-full mb-6"
            style={{ background: '#EEEDFB', color: '#5A4ED4', fontWeight: 700, fontSize: 'clamp(0.7rem,1vw,0.8rem)', letterSpacing: '0.16em', textTransform: 'uppercase', padding: '9px 18px' }}>
            {tag}
          </span>
          <h1 className="t-display fade-up text-[clamp(2.3rem,3.9vw,4.1rem)]" style={{ animationDelay: '0.1s', color: 'var(--heading)', lineHeight: 1.12, letterSpacing: '-0.02em' }}>
            {h.h1a}{' '}<br />
            <span className="whitespace-nowrap" style={{ color: '#7B6EF6' }}>{h.h1b}</span>{' '}<br />
            <span className="whitespace-nowrap" style={{ color: '#7B6EF6' }}>{h.h1c}</span>
          </h1>
          <div className="fade-up mt-6 mb-7" style={{ animationDelay: '0.15s', width: 120, height: 5, borderRadius: 3, background: '#7B6EF6' }} />
          <p className="fade-up mb-8 max-w-xl" style={{ animationDelay: '0.2s', fontSize: '1.05rem', lineHeight: 1.7, color: '#3D3D55' }}>
            {h.sub}
          </p>
          <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 fade-up" style={{ animationDelay: '0.3s' }}>
            <Link href={`${prefix}/contact`}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-transform hover:scale-[1.03]"
              style={{ fontSize: '1rem', fontWeight: 600, padding: '15px 22px', background: '#7B6EF6', color: '#fff', boxShadow: '0 10px 28px rgba(123,110,246,.28)' }}>
              {start}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h9M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href={`${prefix}/work`}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-colors hover:bg-white"
              style={{ fontSize: '1rem', fontWeight: 600, padding: '15px 22px', color: '#5A4ED4', border: '1.5px solid #D4CFF8', background: 'rgba(255,255,255,0.6)' }}>
              {h.btn2}
            </Link>
          </div>
        </div>

        {/* Mobile: video first, full screen width (edge to edge, no frame).
            Desktop: video on a lavender block, like the banners. */}
        <div className="relative fade-up order-first lg:order-none -mx-5 lg:mx-0" style={{ animationDelay: '0.2s' }}>
          <div aria-hidden="true" className="absolute hidden lg:block" style={{ inset: '-6% -4% -8% 8%', borderRadius: 48, background: 'linear-gradient(135deg,#E6E2FC 0%,#D2CBF9 100%)', transform: 'rotate(-3deg)' }} />
          <div className="relative overflow-hidden aspect-video lg:rounded-[28px] lg:border-[6px] lg:border-white lg:shadow-[0_30px_60px_rgba(90,78,212,.25)]">
            <video ref={lightVid} muted loop playsInline preload="none" poster="/images/hero/hero-natural.jpg" aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center">
              {sources}
            </video>
            {/* Mobile: soft fade at the bottom so the video melts into the page */}
            <div aria-hidden="true" className="absolute inset-0 lg:hidden pointer-events-none"
              style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0) 65%, rgba(255,255,255,0.55) 86%, var(--bg) 100%)' }} />
          </div>
        </div>
      </div>

      {/* Stats as white cards */}
      <div className="max-w-7xl mx-auto px-5 lg:px-10 pb-16 lg:pb-20 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
        {h.statsN.map((n, i) => (
          <div key={i} className="rounded-2xl text-center py-5 px-3" style={{ background: '#fff', border: '1px solid #E4E4EC', boxShadow: '0 8px 24px rgba(90,78,212,.08)' }}>
            <div className="stat-num" style={{ color: '#7B6EF6', fontSize: '1.6rem' }}>{n}</div>
            <div className="text-sm mt-1" style={{ color: '#3D3D55' }}>{h.stats[i]}</div>
          </div>
        ))}
      </div>
    </section>

    {/* Dark mode hero */}
    <section className="hero-dark theme-dark relative overflow-hidden" style={{ background: '#050310' }}>
      {/* Video: always the full 16:9 frame (never cropped) — a top block on mobile, full width behind the copy on desktop */}
      <div className="relative w-full aspect-video lg:absolute lg:inset-x-0 lg:top-0">
        <video ref={darkVid} muted loop playsInline preload="none" poster="/images/hero/hero-natural.jpg" aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center">
          {sources}
        </video>
        {/* Mobile: fade the bottom of the video into the dark copy block */}
        <div className="absolute inset-0 lg:hidden" style={{ background: 'linear-gradient(180deg, rgba(5,3,16,0.75) 0%, rgba(5,3,16,0.3) 14%, rgba(5,3,16,0) 30%, rgba(5,3,16,0) 65%, rgba(5,3,16,0.55) 86%, #050310 100%)' }} />
        {/* Desktop: light shade top and bottom only, so the full frame stays visible (like haliviq.app) */}
        <div className="absolute inset-0 hidden lg:block" style={{ background: 'linear-gradient(90deg, rgba(5,3,16,0.55) 0%, rgba(5,3,16,0) 32%), linear-gradient(270deg, rgba(5,3,16,0.45) 0%, rgba(5,3,16,0) 25%), linear-gradient(180deg, rgba(5,3,16,0.45) 0%, rgba(5,3,16,0) 14%, rgba(5,3,16,0) 58%, rgba(5,3,16,0.6) 84%, #050310 100%)' }} />
      </div>

      <div className="relative" style={{ zIndex: 3 }}>
        {/* Desktop: copy box is exactly the video's 16:9 area, so text always sits on the video */}
        <div className="lg:aspect-video lg:flex lg:items-end">
        <div className="max-w-7xl w-full mx-auto px-5 lg:px-10 pt-2 pb-12 lg:pb-14 lg:flex lg:items-end lg:justify-between lg:gap-10">
          <div className="lg:max-w-[46rem]">
            <span className="inline-block fade-up rounded-full mb-5 lg:mb-6"
              style={{ animationDelay: '0s', background: 'linear-gradient(135deg,#A99CF8 0%,#53C3D7 100%)', color: '#08070F', fontWeight: 700, fontSize: 'clamp(0.7rem,1vw,0.85rem)', letterSpacing: '0.18em', textTransform: 'uppercase', padding: '10px 20px' }}>
              {tag}
            </span>

            <h1 className="t-display fade-up mb-5 lg:mb-8 text-[clamp(2.5rem,4.2vw,4.75rem)]" style={{ animationDelay: '0.1s', color: '#fff', lineHeight: 1.02, letterSpacing: '-0.02em' }}>
              {h.h1a}{' '}
              <span style={{ background: 'linear-gradient(135deg,var(--accent) 0%,var(--accent-2) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{h.h1b}</span>{' '}
              <span className="whitespace-nowrap">{h.h1c}</span>
            </h1>

            {/* Mobile: copy sits under the headline */}
            <p className="lg:hidden mb-8 fade-up" style={{ animationDelay: '0.2s', fontSize: '1.05rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.82)' }}>
              {h.sub}
            </p>

            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 fade-up" style={{ animationDelay: '0.3s' }}>
              <Link href={`${prefix}/contact`}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-transform hover:scale-[1.03]"
                style={{ fontSize: '1rem', fontWeight: 600, padding: '15px 22px', background: '#7B6EF6', color: '#fff' }}>
                {start}
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 7h9M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </Link>
              <Link href={`${prefix}/work`}
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full transition-colors hover:bg-white/10"
                style={{ fontSize: '1rem', fontWeight: 500, padding: '15px 22px', color: '#fff', border: '1.5px solid rgba(255,255,255,0.35)', background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(8px)' }}>
                {h.btn2}
              </Link>
            </div>
          </div>

          {/* Desktop: short copy bottom-right, like haliviq.app */}
          <p className="hidden xl:block max-w-sm text-right fade-up" style={{ animationDelay: '0.25s', fontSize: '0.95rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.75)' }}>
            {h.sub}
          </p>
        </div>
        </div>

        {/* Stats strip under the hero */}
        <div className="border-t border-white/10" style={{ background: 'rgba(5,3,16,0.6)', backdropFilter: 'blur(16px)' }}>
          <div className="max-w-7xl mx-auto px-4 lg:px-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-4 py-6">
            {h.statsN.map((n, i) => (
              <div key={i} className="text-center">
                <span className="stat-num" style={{ color: '#fff', fontSize: '1.35rem' }}>{n}</span>
                <span className="ml-2 text-xs" style={{ fontWeight: 400, color: 'rgba(255,255,255,0.8)' }}>{h.stats[i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    </>
  )
}
