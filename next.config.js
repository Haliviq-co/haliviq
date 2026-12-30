const mergedWork = require('./lib/merged-work.json')

// Blog posts removed on 30 Dec 2026 -> our closest remaining post.
const removedPosts = {
  'check-shop-stock-on-phone': 'shop-app-or-line-oa',
  'automate-repetitive-shop-work': 'ai-for-small-shops',
  'shop-website-features': 'before-hiring-web-developer-checklist',
  'choose-custom-web-app-development-company': 'before-hiring-web-developer-checklist',
  'shop-website-that-brings-customers': 'website-redesign-keep-google-rankings',
  'business-app-where-to-start': 'shop-app-or-line-oa',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // Send the bare domain to the English home page with a real redirect.
  // (A redirect() inside app/page.tsx was prerendered as Next's error shell:
  // a 307 with no Location header and <html id="__next_error__">.)
  async redirects() {
    return [
      // haliviq.com -> www.haliviq.com (as on Vercel)
      { source: '/:path*', has: [{ type: 'host', value: 'haliviq.com' }], destination: 'https://www.haliviq.com/:path*', permanent: true },
      { source: '/', destination: '/en', permanent: true },
      // /work pages that duplicated their case study (see lib/work-links.ts)
      ...mergedWork.map((slug) => ({ source: `/:lang(en|th)/work/${slug}`, destination: `/:lang/case-studies/${slug}`, permanent: true })),
      ...Object.entries(removedPosts).map(([from, to]) => ({ source: `/:lang(en|th)/blog/${from}`, destination: `/:lang/blog/${to}`, permanent: true })),
    ]
  },
}

module.exports = nextConfig
