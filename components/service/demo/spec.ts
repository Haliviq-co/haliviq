import type { Demo } from './LiveDemo'
import { consoleDemo, type B, type Viz } from './console'

// Consoles are written as short lines so a whole system fits in one block:
//   text   'ไทย|English'
//   value  'before>after', and 'ไทย~English' when the unit differs
type V = string | readonly [string, string]
const b = (s: string): B => { const [a, c = a] = s.split('|'); return [a, c] }
const v = (s: string): V => { const [a, c] = s.split('>'); return c === undefined ? a : [a, c] }
const three = (s: string): [B, B, B] => { const [x, y, z] = s.split(' / ').map(b); return [x, y, z] }
const num = (s: string) => s.split(' ').map(Number)

export const line = (base: string, bad: string, fix: string, lim: number, y: [string, string], x: string): Viz => ({ k: 'line', base: num(base), bad: num(bad), fix: num(fix), lim, y, x: x.split(' ') })
export const grid = (cols: number, hot: number, cells: string): Viz => ({ k: 'grid', cols, hot, cells: cells.split(' / ').map((c) => { const [l, x] = c.split('|'); return [l, v(x)] }) })
export const flow = (hot: number, nodes: string): Viz => ({ k: 'flow', hot, nodes: nodes.split(' / ').map((c) => { const [ic, a, e, x] = c.split('|'); return [ic, [a, e], v(x)] }) })
export const table = (hot: number, head: string, rows: string): Viz => ({ k: 'table', hot, head: head.split(' / ').map(b), rows: rows.split(' / ').map((c) => { const [a, e, x, p] = c.split('|'); return [[a, e], v(x), +p] }) })
export const map = (hot: number, pins: string): Viz => ({ k: 'map', hot, pins: pins.split(' / ').map((c) => { const [x, y, a, e] = c.split('|'); return [+x, +y, [a, e]] }) })
export const wave = (hot: number, rows: string): Viz => ({ k: 'wave', hot, rows: rows.split(' / ').map((c) => { const [a, e, x, k] = c.split('|'); return [[a, e], v(x), k as 'ecg'] }) })
export const gantt = (x: string, hot: [number, number], to: [number, number, number], rows: string): Viz => ({ k: 'gantt', x: x.split(' '), hot, to, rows: rows.split(' / ').map((c) => { const [l, ...bars] = c.split('; '); return [b(l), bars.map((q) => { const [f, g, a, e] = q.split('|'); return [+f, +g, [a, e]] })] }) })
export const canvas = (names: string, ic: string): Viz => ({ k: 'canvas', names: names.split(' / ').map(b), ic: ic.split(' ') })

export type Short = { ic: string; app: string; who: string; caps: string; kpi: string; big: string; vt: string; viz: Viz; list: string; rows: string; hot: string; now: string; why: string; ai: string; kv: string; cta: string; done: string; log: string }
const lv = (s: string): [B, V] => { const [a, e, x] = s.split('|'); return [[a, e], v(x)] }
export const con = (o: Short): Demo => consoleDemo({
  ic: o.ic, app: b(o.app), who: b(o.who), caps: three(o.caps), kpi: o.kpi.split(' / ').map(lv), big: lv(o.big), vt: b(o.vt), viz: o.viz, list: b(o.list),
  rows: o.rows.split(' / ').map((r) => { const [ic, a, ae, s, se, g = '', ge = g] = r.split('|'); return [ic, [a, ae], [s, se], [g, ge]] }),
  hot: b(o.hot), now: three(o.now), why: o.why.split(' / ').map((r) => { const [a, e, p] = r.split('|'); return [[a, e], +p] }), ai: b(o.ai),
  kv: o.kv.split(' / ').map((r) => { const [k, ke, x, xe = x] = r.split('|'); return [[k, ke], [x, xe]] }), cta: b(o.cta), done: b(o.done), log: three(o.log),
})
