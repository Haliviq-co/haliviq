'use client'
import { useCallback, useEffect, useRef, useState } from 'react'

const ROWS = Array.from({ length: 20 }, (_, i) => i % 10)

/** A number whose digits roll into place. The server sends the final number, so it reads right without scripts. */
export function RollingNumber({ value, run }: { value: string; run: number }) {
  const [phase, setPhase] = useState<'done' | 'zero' | 'roll'>('done')

  useEffect(() => {
    if (run < 0) { setPhase('zero'); return }
    if (run === 0) return
    setPhase('zero')
    // Two frames: one to paint the zeros, one to start the roll
    let b = 0
    const a = requestAnimationFrame(() => { b = requestAnimationFrame(() => setPhase('roll')) })
    return () => { cancelAnimationFrame(a); cancelAnimationFrame(b) }
  }, [run])

  let order = 0
  return (
    <span className="roll">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {value.split('').map((c, i) => {
          if (!/\d/.test(c)) return <span key={i} className="roll-sign">{c}</span>
          const row = phase === 'zero' ? 0 : 10 + Number(c)
          const delay = phase === 'roll' ? order++ * 140 : 0
          return (
            <span key={i} className="roll-digit">
              <span className="roll-size">{c}</span>
              <span className="roll-strip" style={{ transform: `translateY(${-row * 5}%)`, transition: phase === 'roll' ? `transform 1.7s cubic-bezier(.16,1,.3,1) ${delay}ms` : 'none' }}>
                {ROWS.map((n, k) => <span key={k}>{n}</span>)}
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}

export type Stat = { n: string; label: string; note?: string }

/** Pastel stat cards. Numbers roll when they come into view, and again on hover or tap. */
export default function StatCards({ items, className = '' }: { items: Stat[]; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  // -1 waiting for view, 0 still (first paint, or reduced motion), 1+ roll count
  const [runs, setRuns] = useState<number[]>(() => items.map(() => 0))
  const last = useRef<number[]>([])

  useEffect(() => {
    const el = box.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setRuns(r => r.map(() => -1))
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      last.current = items.map(() => Date.now())
      setRuns(r => r.map(() => 1))
    }, { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const again = useCallback((i: number) => {
    // Let the current roll finish first
    if (!last.current[i] || Date.now() - last.current[i] < 2200) return
    last.current[i] = Date.now()
    setRuns(r => r.map((x, k) => (k === i ? x + 1 : x)))
  }, [])

  return (
    <div ref={box} className={`grid gap-3 lg:gap-5 ${className}`}>
      {items.map((s, i) => (
        <div key={i} className={`stat-card stat-card-${(i % 4) + 1}`} onPointerEnter={() => again(i)} onClick={() => again(i)}>
          <div className="stat-card-num"><RollingNumber value={s.n} run={runs[i]} /></div>
          <div className="stat-card-label">{s.label}</div>
          {s.note && <div className="stat-card-note">{s.note}</div>}
        </div>
      ))}
    </div>
  )
}
