'use client'
import { useEffect, useRef, useState } from 'react'
import { type Lang } from '@/lib/i18n'

/*
  Brand film under the client logos. The video only loads and plays once it
  scrolls into view, so it adds nothing to the first page load.
  Dark in dark mode; the ad-video-* classes restyle it in light mode (globals.css).
*/
export default function AdVideo({ lang }: { lang: Lang }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (v.preload !== 'auto') { v.preload = 'auto'; v.load() }
        v.play().catch(() => {})
      } else {
        v.pause()
      }
    }, { threshold: 0.35 })
    io.observe(v)
    const onVol = () => setMuted(v.muted)
    v.addEventListener('volumechange', onVol)
    return () => { io.disconnect(); v.removeEventListener('volumechange', onVol) }
  }, [])

  const th = lang === 'th'
  return (
    <section className="ad-video theme-dark relative overflow-hidden py-20 lg:py-28" style={{ background: '#050310' }}>
      <div className="ad-video-glow absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(91,78,212,0.28) 0%, rgba(5,3,16,0) 70%)' }} />
      <div className="relative max-w-6xl mx-auto px-5 lg:px-10">
        <div className="text-center mb-10 lg:mb-14">
          <span className="ad-video-pill inline-block rounded-full mb-5"
            style={{ background: 'linear-gradient(135deg,#A99CF8 0%,#53C3D7 100%)', color: '#08070F', fontWeight: 700, fontSize: '0.75rem', letterSpacing: '0.18em', textTransform: 'uppercase', padding: '8px 18px' }}>
            {th ? 'ดูวิธีทำงานของเรา' : 'See how we work'}
          </span>
          <h2 className="ad-video-title t-display text-[clamp(2rem,4.2vw,3.5rem)]" style={{ color: '#fff', lineHeight: 1.08, letterSpacing: '-0.02em' }}>
            {th ? 'จากความวุ่นวาย ' : 'From chaos '}
            <span className="ad-video-grad block sm:inline" style={{ background: 'linear-gradient(135deg,var(--accent) 0%,var(--accent-2) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              {th ? 'สู่ระบบที่ชัดเจน' : 'to clarity.'}
            </span>
          </h2>
          <p className="ad-video-sub mt-4 mx-auto max-w-xl" style={{ fontSize: '1.05rem', lineHeight: 1.65, color: 'rgba(255,255,255,0.72)' }}>
            {th ? 'ทีมเดียวที่ดูแลกลยุทธ์ ดีไซน์ พัฒนาระบบ และ AI จนงานใช้ได้จริง' : 'One team for strategy, design, engineering and AI, in the room until it ships.'}
          </p>
        </div>

        <div className="relative">
        <div aria-hidden="true" className="ad-video-block absolute" />
        <div className="ad-video-frame relative rounded-2xl lg:rounded-3xl overflow-hidden aspect-video"
          style={{ border: '1px solid rgba(169,156,248,0.25)', boxShadow: '0 40px 120px -30px rgba(91,78,212,0.55)' }}>
          <video ref={ref} muted loop playsInline preload="none" poster="/videos/haliviq-film.jpg?v=3" controls
            className="absolute inset-0 w-full h-full object-cover" aria-label={th ? 'วิดีโอแนะนำ HALIVIQ' : 'HALIVIQ brand film'}>
            {/* AV1 first (~9 MB), H.264 fallback (~12 MB); both carry the English dialogue */}
            <source src="/videos/haliviq-film-av1.mp4?v=3" type='video/mp4; codecs="av01.0.08M.08"' />
            <source src="/videos/haliviq-film.mp4?v=3" type="video/mp4" />
          </video>
          {muted && (
            <button type="button" onClick={() => { const v = ref.current; if (!v) return; v.muted = false; v.currentTime = 0; v.play().catch(() => {}) }}
              className="absolute top-3 right-3 lg:top-5 lg:right-5 inline-flex items-center gap-2 rounded-full transition-transform hover:scale-[1.04]"
              style={{ background: 'rgba(255,255,255,0.92)', color: '#3B2FA8', fontWeight: 600, fontSize: '0.85rem', padding: '8px 14px', boxShadow: '0 6px 18px rgba(0,0,0,.18)' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
              {th ? 'เปิดเสียง' : 'Play with sound'}
            </button>
          )}
        </div>
        </div>
      </div>
    </section>
  )
}
