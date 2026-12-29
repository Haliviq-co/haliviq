'use client'
import { createContext, useContext, useId, useRef, useState } from 'react'
import ColorIcon from './ColorIcon'
import { BADGE_COLOR, detailIcon, featureIcon } from '@/lib/feature-icons'

// "See full details" opens inside the price cards. All cards in a row open together, so they stay easy to compare.
export type MoreList = { kind: 'has' | 'prepare' | 'out'; title: string; items: string[] }
const Ctx = createContext<{ open: boolean; toggle: () => void }>({ open: false, toggle: () => {} })

export function PlanRow({ className, children }: { className: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const toggle = () => {
    // Closing makes the page shorter: bring the cards back into view instead of leaving the visitor further down.
    const top = box.current?.getBoundingClientRect().top ?? 0
    if (open && top < 0) window.scrollTo({ top: window.scrollY + top - 90, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setOpen(!open)
  }
  return <Ctx.Provider value={{ open, toggle }}><div ref={box} className={`group/row ${className}`} data-open={open || undefined}>{children}</div></Ctx.Provider>
}

export function PlanMore({ en, name, lists }: { en: boolean; name: string; lists: MoreList[] }) {
  const { open, toggle } = useContext(Ctx)
  const id = useId()
  return (
    <>
      <div id={id} className="grid transition-[grid-template-rows,opacity,visibility] duration-[420ms] ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none"
        style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0, visibility: open ? 'visible' : 'hidden' }}>
        <div className="min-h-0 overflow-hidden">
          {lists.filter((l) => l.items.length).map((l) => (
            <div key={l.title} className="mt-6 pt-6" style={{ borderTop: '1px solid var(--line)' }}>
              <p className="flex gap-3 leading-snug" style={{ color: 'var(--heading)', fontWeight: 600 }}>
                <ColorIcon icon={l.kind === 'has' ? 'discount-check' : l.kind === 'prepare' ? 'clipboard-check' : 'circle-x-filled'} color={l.kind === 'out' ? 'linear-gradient(135deg,#E06B12,#F7A93B)' : BADGE_COLOR} />{l.title}
              </p>
              <ul className="mt-3.5 space-y-3.5">
                {l.items.map((it) => (
                  <li key={it} className="flex gap-3 leading-snug" style={{ color: 'var(--ink)' }}><ColorIcon {...(l.kind === 'has' ? featureIcon(it) : detailIcon(it))} /><span className="min-w-0 [overflow-wrap:anywhere]">{it}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-auto pt-7">
        <button type="button" onClick={toggle} aria-expanded={open} aria-controls={id} aria-label={`${open ? (en ? 'Hide details' : 'ซ่อนรายละเอียด') : (en ? 'See full details' : 'ดูรายละเอียดทั้งหมด')}: ${name}`}
          className="flex w-full items-center justify-center gap-2 pt-5" style={{ borderTop: '1px solid var(--line)', color: 'var(--accent)', fontWeight: 600 }}>
          {open ? (en ? 'Hide details' : 'ซ่อนรายละเอียด') : (en ? 'See full details' : 'ดูรายละเอียดทั้งหมด')}
          <i className={`ti ${open ? 'ti-circle-minus' : 'ti-circle-plus'}`} style={{ fontSize: 22 }} aria-hidden="true" />
        </button>
      </div>
    </>
  )
}
