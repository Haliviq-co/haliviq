import React from 'react'

// Small screen parts shared by every demo. Sizes live in live-demo.css.
type N = React.ReactNode
const d = (i?: number) => (i == null ? undefined : ({ ['--d']: `${i * 0.14}s` } as React.CSSProperties))
const col = (c: string, bg?: string) => ({ ['--c']: c, ...(bg ? { ['--bgc']: bg } : {}) } as React.CSSProperties)
export const Img = ({ n }: { n: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={`/images/demo/${n}.webp`} alt="" width={400} height={400} loading="lazy" decoding="async" />
)
export const Ic = ({ n }: { n: string }) => <i className={`ti ti-${n}`} />
export const Tap = ({ x }: { x?: string }) => <span className="ld-tap" style={x ? { right: x } : undefined} />

const Status = ({ pad }: { pad?: boolean }) => (
  <div className="ld-st"><span>9:41</span><span>{!pad && <Ic n="antenna-bars-5" />}<Ic n="wifi" /><Ic n="battery-3" /></span></div>
)

export function Ph({ c, title, sub, img, ic, back, cta, ctaIc, tap, grey, web, children }: { c: string; title: string; sub?: string; img?: string; ic?: string; back?: boolean; cta?: string; ctaIc?: string; tap?: boolean; grey?: boolean; web?: string; children: N }) {
  return (
    <div style={{ ...col(c), display: 'contents' }}>
      <div className="ld-top" style={web ? { background: '#f6f6f9', color: '#1d1d24' } : undefined}>
        <Status />
        {web
          ? <div className="ld-web" style={{ margin: '0 4% 3%', padding: '2% 4%' }}><Ic n="lock" />{web}</div>
          : <div className="ld-bar">{back && <Ic n="chevron-left" />}{(img || ic) && <span className="ld-av">{img ? <Img n={img} /> : <Ic n={ic!} />}</span>}<div className="ld-tx" style={{ minWidth: 0 }}><b>{title}</b>{sub && <small style={{ color: 'inherit' }}>{sub}</small>}</div></div>}
      </div>
      <div className="ld-body">{children}</div>
      {cta && <div className="ld-foot"><div className={`ld-cta${grey ? ' g' : ''}`}>{ctaIc && <Ic n={ctaIc} />}{cta}{tap && <Tap x="22%" />}</div></div>}
    </div>
  )
}

export function Pad({ c, title, nav, at = 0, live, web, cols = '1fr', children }: { c: string; title?: string; nav?: string[]; at?: number; live?: string; web?: string; cols?: string; children: N }) {
  return (
    <div style={{ ...col(c), display: 'contents' }}>
      <Status pad />
      {web && <div className="ld-web"><Ic n="lock" />{web}</div>}
      <div className="ld-pin">
        {nav && <div className="ld-nav">{nav.map((n, i) => <i key={n} className={`ti ti-${n}${i === at ? ' on' : ''}`} />)}</div>}
        <div className="ld-main">
          {title && <div className="ld-hd"><b>{title}</b>{live && <span className="ld-live">{live}</span>}</div>}
          <div className="ld-cols" style={{ gridTemplateColumns: cols }}>{children}</div>
        </div>
      </div>
    </div>
  )
}
export const Col = ({ h, ic, children }: { h?: string; ic?: string; children: N }) => <div className="ld-col">{h && <p className="ld-sec">{ic && <Ic n={ic} />}{h}</p>}{children}</div>
export const Card = ({ children, i, style }: { children: N; i?: number; style?: React.CSSProperties }) => <div className={`ld-card${i != null ? ' ld-in' : ''}`} style={{ ...d(i), ...style }}>{children}</div>

export function It({ img, ic, t, s, r, tag, tone, on, isNew, tap, flat, sm, i }: { img?: string; ic?: string; t: string; s?: string; r?: string; tag?: string; tone?: 'ok' | 'wait' | 'bad' | 'c'; on?: boolean; isNew?: boolean; tap?: boolean; flat?: boolean; sm?: boolean; i?: number }) {
  return (
    <div className={`ld-it${on || isNew ? ' on' : ''}${flat ? ' flat' : ''}${isNew ? ' ld-new' : i != null ? ' ld-in' : ''}`} style={d(i)}>
      {(img || ic) && <span className={`ld-th${sm || ic ? ' s' : ''}`}>{img ? <Img n={img} /> : <Ic n={ic!} />}</span>}
      <span className="ld-tx"><b>{t}</b>{s && <small>{s}</small>}</span>
      {r && <span className="ld-r">{r}</span>}
      {tag && <span className={`ld-tag ${tone ?? ''}`}>{tag}</span>}
      {tap && <Tap />}
    </div>
  )
}
export const Msg = ({ me, children, i }: { me?: boolean; children: N; i?: number }) => <div className={`ld-msg ld-in${me ? ' me' : ''}`} style={i == null ? undefined : { ['--d' as string]: `${i * 0.6}s` }}>{children}</div>
export const Chips = ({ o, on, tap }: { o: string[]; on?: number; tap?: number }) => <div className="ld-chips">{o.map((x, i) => <span key={x} className={i === on ? 'on' : ''}>{x}{i === tap && <Tap x="10%" />}</span>)}</div>
export const Hero = ({ img, t, s, h }: { img: string; t: string; s?: string; h?: number }) => <div className="ld-hero" style={h ? { height: `calc(${h}*var(--u))` } : undefined}><Img n={img} /><span><b>{t}</b>{s && <small>{s}</small>}</span></div>
export const Kv = ({ rows }: { rows: [string, string][] }) => <Card>{rows.map(([k, v]) => <div key={k} className="ld-kv"><span>{k}</span><b>{v}</b></div>)}</Card>
export const Done = ({ t, s, ic = 'check' }: { t: string; s?: string; ic?: string }) => <div className="ld-done"><Ic n={ic} /><b>{t}</b>{s && <small>{s}</small>}</div>
export const Time = ({ o, n }: { o: string[]; n: number }) => <Card><div className="ld-time">{o.map((x, i) => <div key={x} className={i < n ? 'ok' : ''}>{x}</div>)}</div></Card>
export const Kpis = ({ o }: { o: [string, string][] }) => <div className="ld-kpis">{o.map(([v, l]) => <div key={l}><b>{v}</b><small>{l}</small></div>)}</div>
export const Bars = ({ v, on, h }: { v: number[]; on?: number; h?: number }) => <div className="ld-bars" style={h ? { height: `calc(${h}*var(--u))` } : undefined}>{v.map((x, i) => <span key={i} className={i === (on ?? v.length - 1) ? 'on' : ''} style={{ height: `${x}%`, ['--d' as string]: `${i * 0.06}s` }} />)}</div>
export const Prog = ({ v }: { v: number }) => <div className="ld-prog"><i style={{ width: `${v}%` }} /></div>
export const Wave = () => <div className="ld-wave">{[40, 80, 55, 100, 60, 90, 45, 75, 95, 50, 70, 35].map((h, i) => <span key={i} style={{ height: `${h}%`, ['--d' as string]: `${i * 0.08}s` }} />)}</div>
export const Prods = ({ o, n = 2, on, tap, ar }: { o: [string, string, string][]; n?: number; on?: number; tap?: number; ar?: string }) => (
  <div className="ld-grid" style={{ ['--n' as string]: n, ...(ar ? { ['--ar' as string]: ar } : {}) }}>
    {o.map(([img, t, p], i) => <div key={t} className={`ld-pr${i === on ? ' on' : ''}`}><div><Img n={img} /></div><p>{t}<b>{p}</b></p>{i === tap && <Tap x="35%" />}</div>)}
  </div>
)
export const Cal = ({ days, o }: { days: string[]; o: (string | null)[] }) => <div className="ld-cal">{days.map((x) => <small key={x}>{x}</small>)}{o.map((x, i) => <span key={i} className={x ? (x.startsWith('*') ? 'n ld-new' : 'b') : ''}>{x?.replace('*', '')}</span>)}</div>
