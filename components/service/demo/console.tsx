import React from 'react'
import type { Demo, T } from './LiveDemo'
import { Ic, Tap } from './parts'

// Business consoles: a dark control room on the iPad and the matching app on the phone.
// Every screen is drawn in code, no photos. One spec gives all three steps:
// 0 something needs attention, 1 look into the cause, 2 fixed and recorded.
export type B = readonly [th: string, en: string]
/** One value, or [before, after the fix]. */
type V = string | readonly [string, string]
export type Viz =
  | { k: 'line'; base: number[]; bad: number[]; fix: number[]; lim?: number; y: [string, string]; x: string[] }
  | { k: 'grid'; cols: number; cells: [string, V][]; hot: number; off?: number[] }
  | { k: 'flow'; nodes: [ic: string, name: B, val: V][]; hot: number }
  | { k: 'gantt'; x: string[]; rows: [B, [from: number, to: number, B?][]][]; hot: [row: number, bar: number]; to: [row: number, from: number, to: number] }
  | { k: 'map'; pins: [x: number, y: number, B][]; hot: number }
  | { k: 'table'; head: B[]; rows: [B, V, number][]; hot: number }
  | { k: 'wave'; rows: [B, V, 'ecg' | 'sine' | 'step'][]; hot: number }
  | { k: 'canvas'; names: B[]; ic: string[] }
export type Spec = {
  ic: string; app: B; who: B
  caps: [B, B, B]
  kpi: [B, V][]
  big: [B, V]
  viz: Viz; vt: B
  list: B; rows: [ic: string, B, B, B][]; hot: B; now: [B, B, B]
  why: [B, number][]; ai: B
  kv: [B, B][]; cta: B; done: B; log: [B, B, B]
}

const at = (v: V, s: number, t: T) => { const [a, b = a] = (typeof v === 'string' ? v : v[s === 2 ? 1 : 0]).split('~'); return t(a, b) }
const NAV = ['layout-dashboard', 'chart-line', 'bell', 'users', 'settings']

const curve = (p: [number, number][]) => p.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`
  const [a, b] = p[i - 1], m = (a + x) / 2
  return `C${m} ${b} ${m} ${y} ${x} ${y}`
}).join(' ')

function Line({ v, s, id }: { v: Extract<Viz, { k: 'line' }>; s: number; id: string }) {
  const n = v.base.length + v.bad.length - 1
  const pt = (y: number, i: number): [number, number] => [+((i / n) * 300).toFixed(1), 100 - y]
  const a = v.base.map(pt), end = a[a.length - 1], tail = (t: number[]) => [end, ...t.map((y, i) => pt(y, v.base.length + i))]
  const main = s === 2 ? [...a, ...v.fix.map((y, i) => pt(y, v.base.length + i))] : a, tip = main[main.length - 1]
  return (
    <div className="lx-line">
      <span className="lx-y"><small>{v.y[1]}</small><small>{v.y[0]}</small></span>
      <div className="lx-plot">
        <svg viewBox="0 0 300 100" preserveAspectRatio="none">
          <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7B6EF6" stopOpacity=".5" /><stop offset="1" stopColor="#7B6EF6" stopOpacity="0" /></linearGradient></defs>
          {[20, 40, 60, 80].map((y) => <path key={y} d={`M0 ${y}H300`} className="lx-gl" />)}
          {v.lim != null && <path d={`M0 ${100 - v.lim}H300`} className="lx-lim" />}
          <path d={curve(tail(v.bad))} className={`lx-fc${s === 0 ? ' h' : ''}`} />
        </svg>
        <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="lx-draw">
          <path d={`${curve(main)}V100H0Z`} fill={`url(#${id})`} />
          <path d={curve(main)} className="lx-ln" />
        </svg>
        <i className="lx-dot" style={{ left: `${tip[0] / 3}%`, top: `${tip[1]}%` }} />
        <i className="lx-scan" />
      </div>
      <span className="lx-x">{v.x.map((x) => <small key={x}>{x}</small>)}</span>
    </div>
  )
}

function Grid({ v, s, t }: { v: Extract<Viz, { k: 'grid' }>; s: number; t: T }) {
  return (
    <div className="lx-grid" style={{ ['--n' as string]: v.cols }}>
      {v.cells.map(([l, x], i) => (
        <div key={l} className={i === v.hot ? (s === 2 ? 'fx' : 'hot') : v.off?.includes(i) ? 'off' : ''} style={{ ['--d' as string]: `${(i * 0.37) % 2.1}s` }}>
          <small>{l}</small><b>{at(x, s, t)}</b><u><i /></u>
        </div>
      ))}
    </div>
  )
}

function Flow({ v, s, t }: { v: Extract<Viz, { k: 'flow' }>; s: number; t: T }) {
  return (
    <div className="lx-flow">
      {v.nodes.map(([ic, l, x], i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className={`lx-wire${i === v.hot && s < 2 ? ' slow' : ''}`} style={{ ['--d' as string]: `${i * 0.3}s` }}><i /></span>}
          <div className={i === v.hot ? (s === 2 ? 'fx' : 'hot') : ''}><span><Ic n={ic} /></span><b>{at(x, s, t)}</b><small>{t(...l)}</small></div>
        </React.Fragment>
      ))}
    </div>
  )
}

function Gantt({ v, s, t }: { v: Extract<Viz, { k: 'gantt' }>; s: number; t: T }) {
  const n = v.x.length, w = (x: number) => `${(x / n) * 100}%`
  const [hr, hb] = v.hot, moved = v.rows[hr][1][hb]
  return (
    <div className="lx-gantt">
      <div className="lx-gh"><span /><p>{v.x.map((x) => <small key={x}>{x}</small>)}</p></div>
      {v.rows.map(([l, bars], r) => (
        <div key={r} className="lx-gr"><span>{t(...l)}</span><p>
          {bars.map(([a, b, x], i) => (r === hr && i === hb && s === 2 ? null : <i key={i} className={r === hr && i === hb ? 'hot' : ''} style={{ left: w(a), width: w(b - a), ['--d' as string]: `${(r + i) * 0.08}s` }}>{x && t(...x)}</i>))}
          {s === 2 && r === v.to[0] && <i className="fx" style={{ left: w(v.to[1]), width: w(v.to[2] - v.to[1]) }}>{moved[2] && t(...moved[2])}</i>}
        </p></div>
      ))}
      <em className="lx-now" />
    </div>
  )
}

function Net({ v, s, t }: { v: Extract<Viz, { k: 'map' }>; s: number; t: T }) {
  const [hub] = v.pins
  return (
    <div className="lx-map">
      <svg viewBox="0 0 300 130" preserveAspectRatio="none">
        {[26, 52, 78, 104].map((y) => <path key={y} d={`M0 ${y}H300`} className="lx-gl" />)}
        {[50, 100, 150, 200, 250].map((x) => <path key={x} d={`M${x} 0V130`} className="lx-gl" />)}
        {v.pins.slice(1).map(([x, y], i) => {
          const d = `M${hub[0] * 3} ${hub[1] * 1.3}Q${(hub[0] + x) * 1.5} ${Math.min(hub[1], y) * 1.3 - 14} ${x * 3} ${y * 1.3}`
          const hot = i + 1 === v.hot && s < 2
          return <g key={i}><path d={d} className={`lx-rt${hot ? ' hot' : ''}`} /><path d={d} pathLength={100} className={`lx-go${hot ? ' hot' : ''}`} style={{ ['--d' as string]: `${i * -0.9}s` }} /></g>
        })}
      </svg>
      {v.pins.map(([x, y, l], i) => <span key={i} className={i === 0 ? 'hub' : i === v.hot ? (s === 2 ? 'fx' : 'hot') : ''} style={{ left: `${x}%`, top: `${y}%` }}><i /><small>{t(...l)}</small></span>)}
    </div>
  )
}

function Table({ v, s, t }: { v: Extract<Viz, { k: 'table' }>; s: number; t: T }) {
  return (
    <div className="lx-table">
      <div className="h">{v.head.map((h, i) => <small key={i}>{t(...h)}</small>)}</div>
      {v.rows.map(([l, x, p], i) => {
        const hot = i === v.hot
        return <div key={i} className={hot ? (s === 2 ? 'fx' : 'hot') : ''}><b>{t(...l)}</b><span>{at(x, s, t)}</span><u><i style={{ width: `${hot && s === 2 ? 100 : p}%` }} /></u></div>
      })}
    </div>
  )
}

const WAVE = {
  ecg: 'M0 22H14l4-5 4 5h6l3 4 4-22 4 32 4-14h7l5-6 6 6H60',
  sine: 'M0 20C10 2 20 2 30 20S50 38 60 20',
  step: 'M0 30H10V12H22V24H34V8H46V30H60',
}
const wave = (k: keyof typeof WAVE) => [0, 60, 120, 180, 240, 300, 360].map((x) => <path key={x} d={WAVE[k]} transform={`translate(${x})`} />)
function Waves({ v, s, t }: { v: Extract<Viz, { k: 'wave' }>; s: number; t: T }) {
  return (
    <div className="lx-waves">
      {v.rows.map(([l, x, k], i) => (
        <div key={i} className={i === v.hot ? (s === 2 ? 'fx' : 'hot') : ''}>
          <p><svg viewBox="0 0 300 40" preserveAspectRatio="none"><g>{wave(k)}</g></svg></p>
          <span><b>{at(x, s, t)}</b><small>{t(...l)}</small></span>
        </div>
      ))}
    </div>
  )
}

function Canvas({ v, s, t }: { v: Extract<Viz, { k: 'canvas' }>; s: number; t: T }) {
  return (
    <div className="lx-canvas">
      {v.names.map((l, i) => (
        <div key={i} className={`${s === 0 ? 'wf' : ''}${i === 1 && s === 1 ? ' hot' : ''}`} style={{ ['--d' as string]: `${i * 0.18}s` }}>
          <small>{t(...l)}</small>
          <p><span className="a"><Ic n={v.ic[i]} /></span><span className="b" /><span className="c" />
            <span className="g">{[40, 70, 55, 90].map((h, j) => <i key={j} style={{ height: `${h}%` }} />)}</span>
            <span className="r" /><span className="r" /><span className="d" /></p>
        </div>
      ))}
      <em className="cu" /><em className="cu two" />
    </div>
  )
}

function View({ v, s, t, id }: { v: Viz; s: number; t: T; id: string }) {
  switch (v.k) {
    case 'line': return <Line v={v} s={s} id={id} />
    case 'grid': return <Grid v={v} s={s} t={t} />
    case 'flow': return <Flow v={v} s={s} t={t} />
    case 'gantt': return <Gantt v={v} s={s} t={t} />
    case 'map': return <Net v={v} s={s} t={t} />
    case 'table': return <Table v={v} s={s} t={t} />
    case 'wave': return <Waves v={v} s={s} t={t} />
    case 'canvas': return <Canvas v={v} s={s} t={t} />
  }
}

const Row = ({ ic, a, b, tag, tone, tap }: { ic: string; a: string; b: string; tag: string; tone: string; tap?: boolean }) => (
  <div className={`ld-it${tone ? ' on' : ''}`}><span className="ld-th s"><Ic n={ic} /></span><span className="ld-tx"><b>{a}</b><small>{b}</small></span><span className={`ld-tag ${tone || 'ok'}`}>{tag}</span>{tap && <Tap />}</div>
)
const Why = ({ o, t }: { o: Spec['why']; t: T }) => <div className="lx-why">{o.map(([l, p], i) => <div key={i}><span>{t(...l)}</span><b>{p}%</b><div className="ld-prog"><i style={{ width: `${p}%` }} /></div></div>)}</div>

/** Turns a spec into a three-step demo. */
export const consoleDemo = (o: Spec): Demo => ({
  caps: o.caps.map(([a, b]) => [a, b]),
  view: (s, t) => {
    const tone = ['bad', 'wait', 'fx'][s], hot = o.rows[0]
    const st = (h: string) => <div className="ld-st"><span>9:41</span><span>{h && <Ic n="antenna-bars-5" />}<Ic n="wifi" /><Ic n="battery-3" /></span></div>
    const log = <div className="ld-time">{o.log.map((x, i) => <div key={i} className={i <= s ? 'ok' : ''}>{t(...x)}</div>)}</div>
    const big = <div className="ld-card lx-big"><p><span>{t(...o.big[0])}</span><i /></p><b>{at(o.big[1], s, t)}</b></div>
    return {
      pad: (
        <div className="ld-dk">
          {st('')}
          <div className="ld-pin">
            <div className="ld-nav">{[o.ic, ...NAV.slice(1)].map((n, i) => <i key={n} className={`ti ti-${n}${i === 0 ? ' on' : ''}`} />)}</div>
            <div className="ld-main">
              <div className="ld-hd"><b>{t(...o.app)}</b><span className="ld-live">{t('ข้อมูลตัวอย่าง', 'Sample data')}</span></div>
              <div className="ld-kpis">{o.kpi.map(([l, v], i) => <div key={i}><b>{at(v, s, t)}</b><small>{t(...l)}</small></div>)}</div>
              <div className="ld-cols" style={{ gridTemplateColumns: 'minmax(0,1.38fr) minmax(0,1fr)' }}>
                <div className="ld-col">
                  <div className="ld-card lx-viz"><p className="ld-sec">{t(...o.vt)}</p><View v={o.viz} s={s} t={t} id="lxp" /></div>
                  {s === 0 && <div className="ld-card lx-feed"><p className="ld-sec"><Ic n="activity" />{t('ความเคลื่อนไหวล่าสุด', 'Live activity')}</p><div className="lx-spark">{Array.from({ length: 34 }, (_, i) => <i key={i} style={{ height: `${28 + ((i * 37) % 61)}%`, ['--d' as string]: `${(i % 9) * -0.23}s` }} />)}</div></div>}
                  {s === 1 && <div className="ld-card lx-deep"><p className="ld-sec"><Ic n="sparkles" />{t('ข้อมูลที่ระบบดู', 'What the system sees')}</p><Why o={o.why} t={t} /></div>}
                  {s === 2 && <div className="ld-card lx-log"><p className="ld-sec"><Ic n="history" />{t('บันทึกการทำงาน', 'Activity log')}</p>{log}</div>}
                </div>
                <div className="ld-col">
                  <p className="ld-sec">{t(...o.list)}</p>
                  {o.rows.map(([ic, a, b, g], i) => <Row key={i} ic={ic} a={t(...a)} b={t(...b)} tag={i ? t(...g) : t(...o.now[s])} tone={i ? '' : tone} />)}
                  {big}
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      phone: (
        <div className="ld-dk">
          <div className="ld-top">{st('5')}<div className="ld-bar">{s > 0 ? <Ic n="chevron-left" /> : <span className="ld-av"><Ic n={o.ic} /></span>}<div className="ld-tx" style={{ minWidth: 0 }}><b>{s ? t(...hot[1]) : t(...o.app)}</b><small style={{ color: 'inherit' }}>{s ? t(...o.now[s]) : t(...o.who)}</small></div></div></div>
          <div className="ld-body">
            {s === 0 && <>
              <div className="ld-kpis">{o.kpi.slice(0, 2).map(([l, v], i) => <div key={i}><b>{at(v, 0, t)}</b><small>{t(...l)}</small></div>)}</div>
              <div className="ld-card lx-push"><span className="ld-th s"><Ic n="bell-ringing" /></span><div><b>{t(...o.hot)}</b><small>{t('เมื่อสักครู่', 'Just now')}</small></div><Tap /></div>
              <div className="ld-card lx-viz"><p className="ld-sec">{t(...o.vt)}</p><View v={o.viz} s={0} t={t} id="lxn" /></div>
              {o.rows.slice(0, 2).map(([ic, a, b, g], i) => <Row key={i} ic={ic} a={t(...a)} b={t(...b)} tag={i ? t(...g) : t(...o.now[0])} tone={i ? '' : 'bad'} />)}
            </>}
            {s === 1 && <>
              {o.viz.k === 'line' || o.viz.k === 'wave' ? <div className="ld-card lx-viz"><p className="ld-sec">{t(...o.vt)}</p><View v={o.viz} s={1} t={t} id="lxm" /></div> : <div className="ld-card lx-alert"><Ic n="alert-triangle" /><b>{t(...o.hot)}</b></div>}
              <div className="ld-card">{o.kv.map(([k, v], i) => <div key={i} className="ld-kv"><span>{t(...k)}</span><b>{t(...v)}</b></div>)}</div>
              {o.viz.k !== 'line' && o.viz.k !== 'wave' && <div className="ld-card"><Why o={o.why} t={t} /></div>}
              <div className="ld-card lx-ai"><p className="ld-sec"><Ic n="sparkles" />{t('ระบบแนะนำ', 'Suggested next step')}</p><p>{t(...o.ai)}</p></div>
            </>}
            {s === 2 && <>
              <div className="ld-done"><Ic n="check" /><b>{t(...o.done)}</b></div>
              {big}
              <div className="ld-card">{o.kpi.filter(([, v]) => typeof v !== 'string').slice(0, 3).map(([l, v], i) => <div key={i} className="ld-kv lx-ba"><span>{t(...l)}</span><b><s>{at(v, 0, t)}</s><Ic n="arrow-right" />{at(v, 2, t)}</b></div>)}</div>
              <div className="ld-card">{log}</div>
            </>}
          </div>
          {s === 1 && <div className="ld-foot"><div className="ld-cta">{t(...o.cta)}<Tap x="22%" /></div></div>}
        </div>
      ),
    }
  },
})
