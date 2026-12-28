// Moves a demo from one step to the next: whatever is the same stays still, cards slide to
// their new place, numbers count and new things arrive. Works on any screen built from parts.tsx.
const EASE = 'cubic-bezier(.22,.9,.3,1)'
const SEL = '.ld-main>.ld-kpis,.ld-body>*,.ld-cols>*:not(.ld-col),.ld-col>*,.ld-foot>*,.ld-it'

const units = (f: Element) => [...f.querySelectorAll<HTMLElement>(SEL)].filter((e) => e.matches('.ld-it') || !e.querySelector('.ld-it'))
const name = (e: Element) => (e.matches('.ld-it') ? e.querySelector('.ld-tx b')?.textContent ?? '' : '')
const cls = (e: Element) => e.getAttribute('class')
const same = (a: Element, b: Element) => cls(a) === cls(b) && a.innerHTML === b.innerHTML
const kind = (e: Element) => e.classList[0] ?? e.tagName

/** Animations started here, so the next step can end them cleanly. */
export type Run = { stop: () => void }

export function playStep(stage: HTMLElement, from: number | null, to: number): Run {
  const anims: Animation[] = []
  const undo: (() => void)[] = []
  let raf = 0
  const go = (e: Element, k: Keyframe[], ms: number, delay = 0, easing = EASE) => { anims.push(e.animate(k, { duration: ms, delay, easing, fill: 'backwards' })) }

  const counts: { n: Text; pre: string; a: number; b: number; post: string; end: string; at: number }[] = []
  const count = (el: Element, old: string | null, at: number) => {
    const n = el.firstChild
    if (!(n instanceof Text) || el.childNodes.length !== 1) return false
    const re = /^([^\d#]*)(\d[\d,]*)((?:[^\d:.].*)?)$/
    const b = re.exec(n.data), a = old == null ? null : re.exec(old)
    if (!b || (old != null && (!a || a[1] !== b[1] || a[3] !== b[3]))) return false
    counts.push({ n, pre: b[1], a: a ? +a[2].replace(/,/g, '') : 0, b: +b[2].replace(/,/g, ''), post: b[3], end: n.data, at })
    return true
  }
  const pop = (e: Element, at: number) => go(e, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1.14)', offset: 0.6 }, { opacity: 1, transform: 'none' }], 520, at)

  // Changes inside a block that was already on screen.
  const morph = (el: Element, old: Element, at: number) => {
    const a = [...old.querySelectorAll<HTMLElement>('*')], b = [...el.querySelectorAll<HTMLElement>('*')]
    if (a.length !== b.length) return false
    b.forEach((e, i) => {
      const o = a[i]
      if (e.closest('.ld-tap')) return
      if (e.parentElement?.matches('.ld-bars') && e.style.height !== o.style.height) {
        go(e, [{ transform: `scaleY(${parseFloat(o.style.height) / parseFloat(e.style.height)})` }, { transform: 'none' }], 800, at + i * 25)
      } else if (e.parentElement?.matches('.ld-prog')) {
        go(e, [{ transform: `scaleX(${parseFloat(o.style.width) / Math.max(1, parseFloat(e.style.width))})` }, { transform: 'none' }], 1000, at)
      } else if (!e.children.length && e.textContent !== o.textContent) {
        if (!count(e, o.textContent, at)) pop(e, at)
      } else if (!(e instanceof SVGElement) && cls(e) !== cls(o) && !e.matches('.ld-it,.lx-grid *,.lx-gantt *,.lx-canvas *,.lx-map *')) pop(e, at)
    })
    return true
  }

  const enter = (e: HTMLElement, at: number) => {
    const me = e.matches('.ld-msg.me')
    go(e, [{ opacity: 0, transform: `translate(${me ? '12%' : '0'},${me ? '0' : '14px'}) scale(.96)` }, { opacity: 1, transform: 'none' }], 480, at)
    e.querySelectorAll('.ld-bars span').forEach((x, i) => go(x, [{ transform: 'scaleY(0)' }, { transform: 'none' }], 700, at + 120 + i * 50))
    e.querySelectorAll('.ld-prog i').forEach((x) => go(x, [{ transform: 'scaleX(0)' }, { transform: 'none' }], 1200, at + 100))
    e.querySelectorAll('.ld-time .ok').forEach((x, i) => go(x, [{ opacity: 0.2, transform: 'translateX(-6px)' }, { opacity: 1, transform: 'none' }], 420, at + 200 + i * 260))
    e.querySelectorAll('.ld-cal .n').forEach((x) => pop(x, at + 500))
    if (e.matches('.ld-kpis')) e.querySelectorAll('b').forEach((x) => count(x, null, at))
  }

  const frames = (d: string) => [...stage.querySelectorAll<HTMLElement>(`${d} .ld-f`)]
  const run = (d: string, wait: number) => {
    const list = frames(d), now = list[to], old = from == null || from === to ? null : list[from]
    if (!now) return null
    const nr = now.getBoundingClientRect(), or = old?.getBoundingClientRect()
    const before = old ? units(old) : [], used = new Set<Element>()
    const take = (t: (o: HTMLElement) => boolean) => { const o = before.find((x) => !used.has(x) && t(x)); if (o) used.add(o); return o }
    const list2 = units(now)
    // Exact matches first, so a repeated name cannot steal another card's place.
    const pair = new Map<HTMLElement, HTMLElement | undefined>()
    list2.forEach((e) => pair.set(e, take((o) => same(o, e))))
    list2.forEach((e) => { if (!pair.get(e)) pair.set(e, take((o) => (name(e) ? name(o) === name(e) : !name(o) && kind(o) === kind(e) && o.querySelectorAll('*').length === e.querySelectorAll('*').length && !e.matches('.ld-msg,.ld-hero,.ld-done,.ld-cta')))) })

    const phone = d === '.ld-phone'
    const kept = list2.some((e) => pair.get(e) && !e.matches('.ld-sec,.ld-cta'))
    if (phone && old && !kept) {
      // A new page of the app slides over the last one.
      go(now, [{ transform: 'translateX(100%)', boxShadow: '-20px 0 40px rgb(0 0 0 / .25)' }, { transform: 'none', boxShadow: '-20px 0 40px rgb(0 0 0 / 0)' }], 520)
      go(old, [{ visibility: 'visible', transform: 'none' }, { visibility: 'visible', transform: 'translateX(-28%)' }], 520)
    }
    let k = 0, target: HTMLElement | null = null
    for (const e of list2) {
      const o = phone && !kept ? undefined : pair.get(e)
      if (!o) {
        enter(e, wait + (phone && old && !kept ? 200 : 0) + k)
        k += e.matches('.ld-msg') ? 650 : 90
        target ??= e.matches('.ld-it.on') ? e : null
        continue
      }
      const a = o.getBoundingClientRect(), b = e.getBoundingClientRect()
      const x = a.left - or!.left - (b.left - nr.left), y = a.top - or!.top - (b.top - nr.top)
      const moved = Math.abs(x) + Math.abs(y) > 2
      if (moved) go(e, [{ transform: `translate(${x}px,${y}px)`, zIndex: 3 }, { transform: `translate(${x / 2}px,${y / 2}px) scale(1.04)`, zIndex: 3, offset: 0.45 }, { transform: 'none', zIndex: 3 }], 760, wait)
      if (!same(o, e)) { if (!morph(e, o, wait + (moved ? 350 : 0))) enter(e, wait); if (e.matches('.ld-it.on')) target = e }
    }
    return target ?? list2.find((e) => e.matches('.ld-it.on')) ?? null
  }

  const forward = from != null && to === from + 1
  const wait = forward ? 480 : 0
  run('.ld-phone', 0)
  const hit = run('.ld-pad', wait)

  // What was pressed on the phone travels to the iPad.
  const dot = stage.querySelector<HTMLElement>('.ld-beam'), phone = stage.querySelector('.ld-phone')
  if (forward && hit && dot && phone) {
    const s = stage.getBoundingClientRect(), p = phone.getBoundingClientRect(), h = hit.getBoundingClientRect()
    const x1 = p.left - s.left + p.width / 2, y1 = p.top - s.top + p.height * (p.width > s.width * 0.5 ? 0.3 : 0.75)
    const x2 = h.left - s.left + h.width * 0.7, y2 = h.top - s.top + h.height / 2
    const at = (x: number, y: number, z: number) => `translate(${x}px,${y}px) scale(${z})`
    go(dot, [{ opacity: 0, transform: at(x1, y1, 0.4) }, { opacity: 1, transform: at(x1 + (x2 - x1) * 0.3, y1 + (y2 - y1) * 0.5 - 30, 1.2), offset: 0.4 }, { opacity: 1, transform: at(x2, y2, 0.9), offset: 0.85 }, { opacity: 0, transform: at(x2, y2, 2.4) }], 720, 0, 'ease-in-out')
    const c = getComputedStyle(hit).borderTopColor
    go(hit, [{ boxShadow: `0 0 0 0 ${c}` }, { boxShadow: `0 0 0 9px color-mix(in srgb, ${c} 25%, transparent)`, offset: 0.4 }, { boxShadow: `0 0 0 1.5px ${c}` }], 900, wait + 100)
  }

  if (counts.length) {
    const t0 = performance.now()
    const f = (c: (typeof counts)[0], v: number) => c.pre + Math.round(v).toLocaleString('en-US', { useGrouping: c.end.includes(',') || c.b < 1000 }) + c.post
    counts.forEach((c) => { c.n.data = f(c, c.a); undo.push(() => { c.n.data = c.end }) })
    const tick = () => {
      let more = false
      for (const c of counts) {
        const p = Math.min(1, Math.max(0, (performance.now() - t0 - c.at) / 900))
        c.n.data = p === 1 ? c.end : f(c, c.a + (c.b - c.a) * (1 - (1 - p) ** 3))
        if (p < 1) more = true
      }
      if (more) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
  }
  return { stop: () => { cancelAnimationFrame(raf); undo.forEach((u) => u()); anims.forEach((a) => a.cancel()) } }
}
