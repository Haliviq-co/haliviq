'use client'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { playStep } from './motion'

// Plays the three steps of a demo on both devices together. The screens arrive already
// rendered from the server, so a page only carries its own demo.
const DUR = 4600
const useBeforePaint = typeof window === 'undefined' ? useEffect : useLayoutEffect

export default function DemoPlayer({ pads, phones, caps, en }: { pads: React.ReactNode[]; phones: React.ReactNode[]; caps: string[]; en: boolean }) {
  const [step, setStep] = useState(0)
  const [play, setPlay] = useState(true)
  const [seen, setSeen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const last = useRef<number | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlay(false)
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const on = play && seen
  useEffect(() => {
    if (!on) return
    const id = setTimeout(() => setStep((s) => (s + 1) % caps.length), DUR)
    return () => clearTimeout(id)
  }, [on, step, caps.length])

  useBeforePaint(() => {
    if (!seen || !stage.current) return
    const from = last.current
    last.current = step
    if (from === step || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    return playStep(stage.current, from, step).stop
  }, [seen, step])

  const next = () => setStep((s) => (s + 1) % caps.length)
  const frames = (list: React.ReactNode[]) => list.map((f, i) => <div key={i} className={`ld-f${seen && i === step ? ' on' : ''}`} style={!seen && i === step ? { visibility: 'visible' } : undefined}>{f}</div>)

  // Our mark stays put on both devices while the screens change behind it.
  // eslint-disable-next-line @next/next/no-img-element
  const mark = <img className="ld-mark" src="/haliviq-logo.svg" alt="" width={220} height={45} loading="lazy" decoding="async" />

  return (
    <div ref={box} className={on ? 'ld-play' : 'ld-stop'} style={{ ['--dur' as string]: `${DUR}ms` }}>
      {/* The steps below say the same thing in words, so the screens are hidden from screen readers. */}
      <div ref={stage} className="ld-stage" aria-hidden="true" data-nosnippet="" onClick={next}>
        <div className="ld-pad"><div className="ld-scr">{frames(pads)}{mark}<span className="ld-home" /></div></div>
        <div className="ld-phone"><div className="ld-scr"><span className="ld-isl" />{frames(phones)}{mark}<span className="ld-home" /></div></div>
        <i className="ld-beam" />
      </div>
      <div className="mt-10 ld-steps">
        {caps.map((c, i) => (
          <button key={i} type="button" className="ld-step" aria-pressed={i === step} onClick={() => setStep(i)}>
            <b>{i + 1}</b><span>{c}</span><u aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm" style={{ color: 'rgb(var(--fg) / 0.75)' }}>
        <button type="button" className="ld-btn inline-flex items-center gap-2 rounded-full px-4 py-2" style={{ border: '1px solid var(--line)', background: 'var(--card)', color: 'var(--ink)' }} onClick={() => setPlay((p) => !p)}>
          <i className={`ti ${play ? 'ti-player-pause' : 'ti-player-play'}`} aria-hidden="true" />{play ? (en ? 'Pause' : 'หยุดภาพ') : (en ? 'Play' : 'เล่นต่อ')}
        </button>
        <p>{en ? 'Sample screens and sample data. Your system is designed around your own work.' : 'หน้าจอและข้อมูลตัวอย่าง งานจริงออกแบบตามธุรกิจของคุณ'}</p>
      </div>
    </div>
  )
}
