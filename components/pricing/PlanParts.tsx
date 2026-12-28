import type React from 'react'
import Link from 'next/link'
import Fold from './Fold'
import { BADGE_COLOR, detailIcon, featureIcon, rowIcons } from '@/lib/feature-icons'

// Building blocks for every price section: the package card and the comparison table.
// Cells: true = included, false = not included, null = not stated, or a short text.
export type Cell = boolean | string | null
export type CompareGroup = { icon: string; title: string; rows: { label: string; cells: Cell[] }[] }
export type Head = { name: string; price: string }

export const PLAN_BTN = 'linear-gradient(100deg,#5A4ED4 0%,#6B5EE6 55%,#7467EE 100%)'

type CardProps = {
  en: boolean
  name: string
  fit: string
  price: string
  per?: string
  was?: string
  badge?: string
  popular?: string
  note?: string
  cta: { href: string; label: string; aria: string; external?: boolean }
  from: string
  items: string[]
  more?: string
}

export function ColorIcon({ icon, color }: { icon: string; color: string }) {
  return <i className={`ti ti-${icon} shrink-0 self-start`} style={{ fontSize: 22, lineHeight: 1.05, backgroundImage: color, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }} aria-hidden="true" />
}

export function PlanCard(x: CardProps) {
  const btn = { className: 'mt-4 flex items-center justify-center self-start w-full rounded-full px-4 py-3.5 text-center', style: { background: PLAN_BTN, color: '#fff', fontWeight: 600 }, 'aria-label': x.cta.aria }
  return (
    <article className="flex flex-col rounded-[24px] p-7 lg:grid lg:row-span-6 lg:grid-rows-subgrid lg:gap-y-0" style={{ background: 'var(--card)', border: '1px solid var(--line)' }}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <h3 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.6rem', lineHeight: 1.3 }}>{x.name}</h3>
        {x.popular && <span className="rounded-full px-3 py-1 text-sm" style={{ background: 'rgb(123 110 246 / 0.14)', color: 'var(--accent)', fontWeight: 600 }}>{x.popular}</span>}
      </div>
      <p className="mt-2 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.75)' }}>{x.fit}</p>
      <div className="mt-5">
        {x.was && (
          <p className="mb-1 flex items-center gap-2 text-[0.95rem]">
            <s style={{ color: 'rgb(var(--fg) / 0.65)' }}>{x.was}</s>
            {x.badge && <span style={{ color: 'var(--accent)', fontWeight: 600 }}>{x.badge}</span>}
          </p>
        )}
        <p>
          <span style={{ fontSize: '2.2rem', fontWeight: 700, lineHeight: 1.2, color: 'var(--accent)' }}>{x.price}</span>
          {x.per && <span style={{ color: 'rgb(var(--fg) / 0.75)' }}> {x.per}</span>}
        </p>
        {x.note && <p className="mt-1 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.8)', fontSize: '0.95rem' }}>{x.note}</p>}
      </div>
      {x.cta.external
        ? <a href={x.cta.href} target="_blank" rel="noopener noreferrer" {...btn}>{x.cta.label}</a>
        : <Link href={x.cta.href} {...btn}>{x.cta.label}</Link>}
      <ul className="mt-7 space-y-3.5">
        <li className="flex gap-3 leading-snug" style={{ color: 'var(--ink)', fontWeight: 600 }}>
          <ColorIcon icon="discount-check" color={BADGE_COLOR} />{x.from}
        </li>
        {x.items.map((it) => (
          <li key={it} className="flex gap-3 leading-snug" style={{ color: 'var(--ink)' }}>
            <ColorIcon {...featureIcon(it)} />{it}
          </li>
        ))}
      </ul>
      <div className="mt-auto pt-7">
        {x.more && (
          <a href={x.more} className="flex items-center justify-center gap-1.5 pt-5" style={{ borderTop: '1px solid var(--line)', color: 'var(--accent)', fontWeight: 600 }}>
            {x.en ? 'See full details' : 'ดูรายละเอียดทั้งหมด'} <i className="ti ti-arrow-down" style={{ fontSize: 17 }} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  )
}

function Value({ v, en }: { v: Cell; en: boolean }) {
  if (typeof v === 'string') return <span className="block leading-snug" style={{ color: 'var(--ink)', fontSize: '0.95rem' }}>{v}</span>
  if (v === null) return <><span style={{ color: 'rgb(var(--fg) / 0.6)' }} aria-hidden="true">–</span><span className="sr-only">{en ? 'Not stated, ask us' : 'ไม่ได้ระบุ ถามทีมได้'}</span></>
  return (
    <>
      <i className={`ti ${v ? 'ti-circle-check' : 'ti-x'}`} style={{ fontSize: v ? 22 : 17, color: v ? 'var(--accent)' : 'rgb(var(--fg) / 0.5)' }} aria-hidden="true" />
      <span className="sr-only">{v ? (en ? 'Included' : 'มี') : (en ? 'Not included' : 'ไม่มี')}</span>
    </>
  )
}

export function CompareTable({ en, heads, groups }: { en: boolean; heads: Head[]; groups: CompareGroup[] }) {
  const row = 'grid grid-cols-[repeat(var(--n),minmax(0,1fr))] md:grid-cols-[1.4fr_repeat(var(--n),minmax(0,1fr))] items-center'
  const unknown = groups.some((g) => g.rows.some((r) => r.cells.includes(null)))
  return (
    <>
      <div className="rounded-[24px] text-left" style={{ border: '1px solid var(--line)', background: 'var(--card)', '--n': heads.length } as React.CSSProperties}>
        <div className={`${row} sticky top-[55px] lg:top-[63px] z-10 rounded-t-[24px] text-center py-4`} style={{ background: 'var(--card)', borderBottom: '1px solid var(--line)' }} aria-hidden="true">
          <span className="hidden md:block" />
          {heads.map((x) => (
            <span key={x.name} className="px-1">
              <span className={`block leading-snug ${heads.length > 3 ? 'text-[0.82rem] md:text-base' : ''}`} style={{ color: 'var(--accent)', fontWeight: 700 }}>{x.name}</span>
              <span className="block mt-0.5" style={{ color: 'rgb(var(--fg) / 0.75)', fontSize: '0.9rem' }}>{x.price}</span>
            </span>
          ))}
        </div>
        {groups.map((g, k) => (
          <Fold key={g.title} open
            summaryClass={`flex items-center gap-3 px-5 md:px-7 py-4 ${k === groups.length - 1 ? 'rounded-b-[24px] group-open:rounded-none' : ''}`}
            summaryStyle={{ background: 'var(--bg-1)', borderBottom: '1px solid var(--line)' }}
            summary={<>
              <i className={`ti ${g.icon}`} style={{ fontSize: 21, color: 'var(--accent)' }} aria-hidden="true" />
              <span style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.1rem' }}>{g.title}</span>
              <i className="ti ti-chevron-down ml-auto transition-transform duration-300 group-open:rotate-180 group-data-[closing]:!rotate-0" style={{ fontSize: 19, color: 'rgb(var(--fg) / 0.7)' }} aria-hidden="true" />
            </>}>
            <div role="table" aria-label={g.title}>
              <div role="row" className="sr-only">
                <span role="columnheader">{en ? 'Detail' : 'รายละเอียด'}</span>
                {heads.map((x) => <span key={x.name} role="columnheader">{x.name}</span>)}
              </div>
              {g.rows.map((r, n) => (
                <div key={r.label} role="row" className={`${row} py-4 gap-y-3`} style={{ borderBottom: k === groups.length - 1 && n === g.rows.length - 1 ? undefined : '1px solid var(--line)' }}>
                  <span role="rowheader" className="col-span-full md:col-span-1 flex gap-2.5 px-5 md:px-7 leading-snug" style={{ color: 'var(--ink)', fontWeight: 500 }}>
                    <span className="flex shrink-0 gap-1" aria-hidden="true">{rowIcons(r.label).map((x) => <ColorIcon key={x.icon} {...x} />)}</span>{r.label}
                  </span>
                  {r.cells.map((v, i) => <span key={i} role="cell" className="px-2 text-center"><Value v={v} en={en} /></span>)}
                </div>
              ))}
            </div>
          </Fold>
        ))}
      </div>
      {unknown && <p className="mt-4 text-center" style={{ color: 'rgb(var(--fg) / 0.75)', fontSize: '0.95rem' }}>{en ? '– means this package does not state it. Ask us and we will confirm.' : 'เครื่องหมาย – คือแพ็กเกจนั้นไม่ได้ระบุไว้ ถามทีมได้เลย'}</p>}
    </>
  )
}

/** Small-print conditions under the package cards. */
export function Conditions({ children }: { children: React.ReactNode }) {
  return <div className="mt-9 mx-auto space-y-4 text-center leading-relaxed [&_a]:underline [&_a]:underline-offset-4" style={{ maxWidth: 860, color: 'rgb(var(--fg) / 0.75)', fontSize: '0.95rem' }}>{children}</div>
}

export type DetailCopy = { title: string; intro: string; time: string; steps: string; prepare: string; excluded: string; factors: string; terms: string }
type DetailPackage = { name: string; price: string; time: string; steps: string[]; prepare: string[]; excluded: string[] }

function DetailList({ title, icon, items, mark }: { title: string; icon: string; items: string[]; mark: 'number' | 'icon' | 'out' }) {
  const Tag = mark === 'number' ? 'ol' : 'ul'
  return (
    <div>
      <p className="flex items-center gap-2.5" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.05rem' }}><ColorIcon icon={icon} color={mark === 'out' ? 'linear-gradient(135deg,#E06B12,#F7A93B)' : BADGE_COLOR} />{title}</p>
      <Tag className="mt-4 space-y-3 list-none">
        {items.map((it, i) => (
          <li key={it} className="flex gap-3 leading-relaxed" style={{ color: 'var(--ink)' }}>
            {mark === 'number'
              ? <span className="shrink-0 text-right" style={{ minWidth: 18, color: 'var(--accent)', fontWeight: 700 }}>{i + 1}.</span>
              : <ColorIcon {...detailIcon(it)} />}
            <span>{it}</span>
          </li>
        ))}
      </Tag>
    </div>
  )
}

/** One fold per package (steps, what to prepare, what is not included), then price factors and shared terms. */
export function PackageDetails({ c, packages, factors, terms, open }: { c: DetailCopy; packages: DetailPackage[]; factors: string[]; terms: { icon: string; h: string; p: string }[]; open: number }) {
  return (
    <div className="text-left">
      <div className="rounded-[24px] overflow-hidden" style={{ border: '1px solid var(--line)', background: 'var(--card)' }}>
        {packages.map((x, i) => (
          <Fold key={x.name} open={i === open} style={{ borderTop: i ? '1px solid var(--line)' : undefined }}
            summaryClass="flex items-center gap-3 px-5 md:px-7 py-5 transition-colors duration-300 group-open:[background:var(--bg-1)]"
            summary={<>
              <span className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                <span style={{ color: 'var(--accent)', fontWeight: 700, fontSize: '1.2rem' }}>{x.name}</span>
                <span style={{ color: 'rgb(var(--fg) / 0.75)', fontSize: '0.95rem' }}>{x.price}{x.time ? ` · ${c.time} ${x.time}` : ''}</span>
              </span>
              <i className="ti ti-chevron-down ml-auto shrink-0 transition-transform duration-300 group-open:rotate-180 group-data-[closing]:!rotate-0" style={{ fontSize: 20, color: 'rgb(var(--fg) / 0.7)' }} aria-hidden="true" />
            </>}>
            <div className="grid gap-9 px-5 md:px-7 py-7 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
              {x.steps.length > 0 && <DetailList title={c.steps} icon="list-numbers" items={x.steps} mark="number" />}
              <DetailList title={c.prepare} icon="clipboard-check" items={x.prepare} mark="icon" />
              <DetailList title={c.excluded} icon="circle-x-filled" items={x.excluded} mark="out" />
            </div>
          </Fold>
        ))}
      </div>
      {factors.length > 0 && (
        <div className="mt-12">
          <h3 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.25rem' }}>{c.factors}</h3>
          <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 list-none">
            {factors.map((f) => <li key={f} className="flex gap-3 leading-relaxed" style={{ color: 'var(--ink)' }}><ColorIcon {...detailIcon(f)} />{f}</li>)}
          </ul>
        </div>
      )}
      <div className="mt-12">
        <h3 style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.25rem' }}>{c.terms}</h3>
        <dl className="mt-5 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {terms.map((x) => (
            <div key={x.h}>
              <dt className="flex gap-2.5" style={{ color: 'var(--ink)', fontWeight: 600 }}><ColorIcon icon={x.icon} color={BADGE_COLOR} />{x.h}</dt>
              <dd className="mt-1.5 leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.8)' }}>{x.p}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  )
}
