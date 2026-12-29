'use client'
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import ColorIcon from './ColorIcon'
import { BADGE_COLOR, detailIcon } from '@/lib/feature-icons'

// "See full details" opens inside the price cards. All cards in a row open together and list the same rows in the
// same order, with a tick or a cross, so they read like one comparison table.
/** true = included, a string = included with that detail, false = not included, null = not stated. */
export type CheckRow = { label: string; cell: boolean | string | null }
export type MoreList = { kind: 'prepare' | 'out'; title: string; items: string[] }
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const Ctx = createContext<{ open: boolean; toggle: () => void }>({ open: false, toggle: () => {} })

export function PlanRow({ className, children }: { className: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  // Side by side (desktop), give row n the same height in every card so the ticks line up across the cards.
  useIsoLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const align = () => {
      const rows = new Map<string, HTMLElement[]>()
      el.querySelectorAll<HTMLElement>('[data-row]').forEach((x) => { x.style.minHeight = ''; rows.set(x.dataset.row!, [...(rows.get(x.dataset.row!) ?? []), x]) })
      if (!matchMedia('(min-width: 1024px)').matches) return
      const heights = [...rows.values()].map((r) => [r, Math.max(...r.map((x) => x.offsetHeight))] as const)
      heights.forEach(([r, h]) => r.forEach((x) => { x.style.minHeight = `${h}px` }))
    }
    align()
    document.fonts?.ready.then(align)
    window.addEventListener('resize', align)
    return () => window.removeEventListener('resize', align)
  }, [children])
  const toggle = () => {
    // Closing makes the page shorter: bring the cards back into view instead of leaving the visitor further down.
    const top = box.current?.getBoundingClientRect().top ?? 0
    if (open && top < 0) window.scrollTo({ top: window.scrollY + top - 90, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    setOpen(!open)
  }
  return <Ctx.Provider value={{ open, toggle }}><div ref={box} className={`group/row ${className}`} data-open={open || undefined}>{children}</div></Ctx.Provider>
}

const slide = 'grid transition-[grid-template-rows,opacity,visibility] duration-[420ms] ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none'
const shown = (on: boolean): React.CSSProperties => ({ gridTemplateRows: on ? '1fr' : '0fr', opacity: on ? 1 : 0, visibility: on ? 'visible' : 'hidden' })

/** The short list on a closed card. It gives way to the full list of ticks when the card opens. */
export function PlanBrief({ swap, children }: { swap: boolean; children: React.ReactNode }) {
  const { open } = useContext(Ctx)
  return <div className={slide} style={shown(!(swap && open))}><div className="min-h-0 overflow-hidden">{children}</div></div>
}

function Check({ row, en, n }: { row: CheckRow; en: boolean; n: number }) {
  const { label, cell } = row
  const has = cell === true || typeof cell === 'string'
  const detail = typeof cell === 'string' ? cell : cell === null ? (en ? 'Not stated, ask us' : 'ไม่ได้ระบุ ถามทีมได้') : ''
  return (
    <li data-row={n} className="flex gap-3 py-[7px] leading-snug" style={{ color: has ? 'var(--ink)' : 'rgb(var(--fg) / 0.6)' }}>
      <i className={`ti ${has ? 'ti-circle-check-filled' : cell === null ? 'ti-minus' : 'ti-x'} w-[22px] shrink-0 text-center`} style={{ fontSize: has ? 22 : 18, lineHeight: '22px', color: has ? 'var(--accent)' : 'rgb(var(--fg) / 0.5)' }} aria-hidden="true" />
      <span className="min-w-0 [overflow-wrap:anywhere]">
        {cell !== null && <span className="sr-only">{has ? (en ? 'Included: ' : 'มี ') : (en ? 'Not included: ' : 'ไม่มี ')}</span>}
        {label}{detail && <span className="block text-[0.95rem]" style={{ color: has ? 'var(--accent)' : undefined, fontWeight: has ? 600 : undefined }}>{detail}</span>}
      </span>
    </li>
  )
}

export function PlanMore({ en, name, checks, lists }: { en: boolean; name: string; checks: CheckRow[]; lists: MoreList[] }) {
  const { open, toggle } = useContext(Ctx)
  const id = useId()
  return (
    <>
      <div id={id} className={slide} style={shown(open)}>
        <div className="min-h-0 overflow-hidden">
          {checks.length > 0 && (
            <div className="pt-7">
              <p className="flex gap-3 leading-snug" style={{ color: 'var(--heading)', fontWeight: 600 }}><ColorIcon icon="discount-check" color={BADGE_COLOR} />{en ? 'What you get' : 'สิ่งที่ได้'}</p>
              <ul className="mt-2">{checks.map((r, n) => <Check key={r.label} row={r} en={en} n={n} />)}</ul>
            </div>
          )}
          {lists.filter((l) => l.items.length).map((l) => (
            <div key={l.title} className="mt-6 pt-6" style={{ borderTop: '1px solid var(--line)' }}>
              <p className="flex gap-3 leading-snug" style={{ color: 'var(--heading)', fontWeight: 600 }}>
                <ColorIcon icon={l.kind === 'prepare' ? 'clipboard-check' : 'circle-x-filled'} color={l.kind === 'out' ? 'linear-gradient(135deg,#E06B12,#F7A93B)' : BADGE_COLOR} />{l.title}
              </p>
              <ul className="mt-3.5 space-y-3.5">
                {l.items.map((it) => (
                  <li key={it} className="flex gap-3 leading-snug" style={{ color: 'var(--ink)' }}><ColorIcon {...detailIcon(it)} /><span className="min-w-0 [overflow-wrap:anywhere]">{it}</span></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-auto pt-7">
        <button type="button" onClick={toggle} aria-expanded={open} aria-controls={id} aria-label={`${open ? (en ? 'Hide details' : 'ซ่อนรายละเอียด') : (en ? 'See full details' : 'ดูรายละเอียดทั้งหมด')}: ${name}`}
          className="flex w-full items-center justify-center gap-2 pt-5 rounded-b-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[color:var(--accent)]" style={{ borderTop: '1px solid var(--line)', color: 'var(--accent)', fontWeight: 600 }}>
          {open ? (en ? 'Hide details' : 'ซ่อนรายละเอียด') : (en ? 'See full details' : 'ดูรายละเอียดทั้งหมด')}
          <i className={`ti ${open ? 'ti-circle-minus' : 'ti-circle-plus'}`} style={{ fontSize: 22 }} aria-hidden="true" />
        </button>
      </div>
    </>
  )
}
