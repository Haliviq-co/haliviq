// Local landing pages for Washington State (English, USD). The US team is based in Shelton, WA and works with clients remotely.

export type City = {
  slug: string
  name: string
  county: string
  near: string[]
  intro: string
  angle: { title: string; body: string }
  faqs: { q: string; a: string }[]
}

const common = (name: string) => [
  {
    q: `How much does a small business website cost in ${name}?`,
    a: 'A custom site starts from $2,250 for 1–3 pages and from $4,500 for a 5–10 page site with a self-edit back office, after our current 10% launch discount. Moving an existing site to faster hosting starts from $100, and adding a simple admin so you can edit menus, prices and photos yourself starts from $480. You get a fixed quote after a free 30-minute call.',
  },
  {
    q: 'Do we need to meet in person?',
    a: 'No. Most clients message us on WhatsApp and we do a short video call. We work from Shelton and can meet locally in Mason, Thurston and Pierce counties when it helps.',
  },
  {
    q: 'Will I own my website?',
    a: 'Yes. You own the domain, the hosting account and the code. We set everything up in your name and hand over the logins.',
  },
  {
    q: 'Can I update the menu, prices and photos myself?',
    a: 'Yes. We add a simple admin you can use from your phone to change menu items, prices, photos, opening hours and announcements without calling a developer.',
  },
]

export const WA_CITIES: City[] = [
  {
    slug: 'shelton-wa',
    name: 'Shelton',
    county: 'Mason County',
    near: ['Allyn', 'Belfair', 'Union', 'Hoodsport', 'Grapeview'],
    intro: 'Our US team is based right here in Shelton. We build fast, mobile-friendly websites for restaurants, shops and service businesses in Mason County, and we keep them simple enough that you can update them yourself.',
    angle: {
      title: 'Local, and easy to reach',
      body: 'Message us on WhatsApp and you are talking to the people who build your site. For Shelton businesses we can meet in person when that is easier, and we already look after local restaurant websites, including moving them to faster hosting and adding a menu admin the owner runs from a phone.',
    },
    faqs: common('Shelton'),
  },
  {
    slug: 'olympia-wa',
    name: 'Olympia',
    county: 'Thurston County',
    near: ['Lacey', 'Tumwater', 'Yelm', 'Tenino'],
    intro: 'We design and build websites for Olympia, Lacey and Tumwater businesses: restaurants and cafés, clinics, contractors, nonprofits and professional services. Every site is custom designed, loads fast on phones and is set up to be found on Google and in AI search.',
    angle: {
      title: 'Built to bring in enquiries',
      body: 'A good local site answers the questions people ask before they call: what you offer, prices or a menu, opening hours, where you are and how to book. We structure each page around those answers, connect Google Business Profile, and make it easy to message you from a phone.',
    },
    faqs: common('Olympia'),
  },
  {
    slug: 'tacoma-wa',
    name: 'Tacoma',
    county: 'Pierce County',
    near: ['Lakewood', 'Puyallup', 'University Place', 'Gig Harbor', 'Federal Way'],
    intro: 'Tacoma businesses compete with Seattle for the same customers. We build sites that load fast, rank for local searches and turn visitors into calls, bookings and orders, for restaurants, retailers, clinics and trades across Pierce County.',
    angle: {
      title: 'Online ordering, booking and AI',
      body: 'Beyond a brochure site we can add online ordering, appointment booking, a members area or an AI assistant that answers common questions after hours. You only pay for what your business actually uses, and we can add more later without rebuilding.',
    },
    faqs: common('Tacoma'),
  },
  {
    slug: 'seattle-wa',
    name: 'Seattle',
    county: 'King County',
    near: ['Bellevue', 'Redmond', 'Kirkland', 'Renton', 'Bothell'],
    intro: 'We build websites, web apps and AI tools for Seattle-area startups and small businesses, at small-studio prices. Strategy, design and engineering sit in one team, so you get one point of contact from the first call to launch.',
    angle: {
      title: 'From website to product',
      body: 'Many Seattle clients start with a marketing site and come back for a customer portal, an internal tool or an AI feature. We also fix and finish apps built with AI tools like Lovable, Bolt and Cursor so they are secure and ready for real users.',
    },
    faqs: common('Seattle'),
  },
]
