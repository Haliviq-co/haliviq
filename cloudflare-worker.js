// Worker entry: the OpenNext worker plus one header fix.
//
// Prerendered pages come out with "s-maxage=1y, stale-while-revalidate=30d".
// Browsers honour stale-while-revalidate, so returning visitors were given page
// data from an earlier deploy. That data names JS files the new deploy deleted,
// and the page crashed. Make browsers ask us every time instead.
import handler from './.open-next/worker.js'

export * from './.open-next/worker.js'

const worker = {
  async fetch(request, env, ctx) {
    const res = await handler.fetch(request, env, ctx)
    if (!/stale-while-revalidate/.test(res.headers.get('cache-control') || '')) return res
    const out = new Response(res.body, res)
    out.headers.set('cache-control', 'public, max-age=0, must-revalidate')
    return out
  },
}

export default worker
