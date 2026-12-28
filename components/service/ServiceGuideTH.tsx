import Link from 'next/link'
import FAQ from '@/components/FAQ'
import { TH_GUIDES } from '@/lib/th-service-guides'
import { getArticle } from '@/lib/blog-data'

const body = { color: 'rgb(var(--fg) / 0.85)', fontSize: '1.05rem', lineHeight: 1.85 } as const

export default function ServiceGuideTH({ guide }: { guide: string }) {
  const g = TH_GUIDES[guide]
  if (!g) return null
  const posts = g.posts.map(getArticle).filter((a): a is NonNullable<typeof a> => !!a)
  return (
    <section className="py-20" style={{ background: 'var(--bg-1)' }}>
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="font-semibold" style={{ color: 'var(--heading)', fontSize: 'clamp(1.8rem,3.5vw,2.6rem)', lineHeight: 1.4 }}>{g.h}</h2>
        {g.p.map((x) => <p key={x} className="mt-4" style={{ ...body, maxWidth: 780 }}>{x}</p>)}
        <div className={`mt-10 grid gap-6 md:grid-cols-2${g.blocks.length === 3 ? ' lg:grid-cols-3' : ''}`}>
          {g.blocks.map((b) => (
            <div key={b.h} className="rounded-2xl p-7" style={{ background: 'var(--bg)', border: '1px solid rgb(var(--fg) / 0.08)' }}>
              <h3 className="font-semibold" style={{ color: 'var(--heading)', fontSize: '1.25rem', lineHeight: 1.5 }}>{b.h}</h3>
              {b.p && <p className="mt-3" style={body}>{b.p}</p>}
              {b.list && (
                <ul className="mt-3 space-y-2">
                  {b.list.map((x) => (
                    <li key={x} className="flex gap-3" style={body}>
                      <i className="ti ti-check shrink-0" style={{ color: 'var(--accent)', marginTop: 8, fontSize: 15 }} aria-hidden="true" />
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        {g.faq && <div className="mt-14"><FAQ embedded lang="th" h2="คำถามที่พบบ่อย" items={g.faq} /></div>}
        {posts.length > 0 && (
          <div className="mt-12">
            <h3 className="font-semibold" style={{ color: 'var(--heading)', fontSize: '1.25rem' }}>อ่านต่อ</h3>
            <ul className="mt-3 space-y-2">
              {posts.map((a) => (
                <li key={a.slug}><Link href={`/th/blog/${a.slug}`} className="underline" style={{ color: 'var(--accent)', lineHeight: 1.8 }}>{a.th.title}</Link></li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
