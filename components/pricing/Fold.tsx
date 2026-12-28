'use client'
import { useRef } from 'react'
import type React from 'react'

// A <details> that opens and closes smoothly. Works without JavaScript too, just without the motion.
// While closing it carries data-closing, so the arrow can turn back at once.
export default function Fold({ open, className = '', style, summary, summaryClass = '', summaryStyle, children }: {
  open?: boolean; className?: string; style?: React.CSSProperties
  summary: React.ReactNode; summaryClass?: string; summaryStyle?: React.CSSProperties; children: React.ReactNode
}) {
  const box = useRef<HTMLDetailsElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const run = useRef<Animation | null>(null)

  const toggle = (e: React.MouseEvent) => {
    const d = box.current
    const b = body.current
    if (!d || !b?.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    const opening = !d.open || d.hasAttribute('data-closing')
    // Start from what is on screen now, so a second click mid-way turns around without a jump.
    const from = d.open ? b.getBoundingClientRect().height : 0
    const fromOpacity = d.open ? Number(getComputedStyle(b).opacity) : 0
    run.current?.cancel()
    d.open = true
    d.toggleAttribute('data-closing', !opening)
    const full = b.scrollHeight
    b.style.overflow = 'hidden'
    const a = b.animate(
      { height: [`${from}px`, `${opening ? full : 0}px`], opacity: [fromOpacity, opening ? 1 : 0] },
      { duration: Math.min(520, 280 + full * 0.25), easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' },
    )
    run.current = a
    a.onfinish = () => {
      if (!opening) d.open = false
      d.removeAttribute('data-closing')
      b.style.overflow = ''
      a.cancel()
      run.current = null
    }
  }

  return (
    <details ref={box} open={open} className={`group ${className}`} style={style}>
      <summary onClick={toggle} className={`select-none cursor-pointer list-none [&::-webkit-details-marker]:hidden ${summaryClass}`} style={summaryStyle}>{summary}</summary>
      <div ref={body}>{children}</div>
    </details>
  )
}
