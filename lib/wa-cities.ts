// Local landing pages for Washington State (English, USD). The US team is based in Shelton, WA and works with clients remotely.

export type City = {
  slug: string
  name: string
  state: string
  stateCode: string
  local: boolean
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

const remote = (name: string) => [
  common(name)[0],
  {
    q: `Do you have an office in ${name}?`,
    a: 'No. Our US team is based in Shelton, Washington and works with clients across the country by WhatsApp and video call. You get the same team from the first call to launch, with no travel costs added to your price.',
  },
  common(name)[2],
  common(name)[3],
]

export const WA_CITIES: City[] = [
  {
    slug: 'shelton-wa',
    state: 'Washington',
    stateCode: 'WA',
    local: true,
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
    state: 'Washington',
    stateCode: 'WA',
    local: true,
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
    state: 'Washington',
    stateCode: 'WA',
    local: true,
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
    state: 'Washington',
    stateCode: 'WA',
    local: true,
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
  {
    slug: 'new-york-ny', name: 'New York', state: 'New York', stateCode: 'NY', local: false, county: 'New York City',
    near: ['Brooklyn', 'Queens', 'Jersey City', 'Hoboken', 'Long Island'],
    intro: 'New York restaurants, salons, studios and professional firms compete for attention on every block. We build fast, custom websites that make your business easy to choose on a phone: clear services, prices or menus, reviews and one-tap booking or messaging.',
    angle: { title: 'Studio quality without the agency overhead', body: 'You work directly with a small senior team instead of an account manager. Fixed prices, a clear timeline, and you own the code and accounts when we hand over.' },
    faqs: [],
  },
  {
    slug: 'los-angeles-ca', name: 'Los Angeles', state: 'California', stateCode: 'CA', local: false, county: 'Los Angeles County',
    near: ['Santa Monica', 'Pasadena', 'Burbank', 'Long Beach', 'Glendale'],
    intro: 'For Los Angeles brands, creators, restaurants and wellness businesses, the website is often the first impression. We design sites that look as good as your Instagram and load just as fast, with booking, online ordering or a shop built in.',
    angle: { title: 'Brand and website in one team', body: 'Need a logo refresh or a full brand before the site? Our design and engineering teams work together, so the brand, the website and your social templates match from day one.' },
    faqs: [],
  },
  {
    slug: 'houston-tx', name: 'Houston', state: 'Texas', stateCode: 'TX', local: false, county: 'Harris County',
    near: ['Sugar Land', 'Katy', 'The Woodlands', 'Pearland', 'Pasadena'],
    intro: 'Houston has one of the most varied small-business scenes in the country, from family restaurants to energy services and medical practices. We build bilingual-ready websites that are fast, easy to update and set up to be found across the metro.',
    angle: { title: 'English and Spanish, done properly', body: 'Many Houston customers search in Spanish. We can build your site in two languages with proper SEO for each, so you are found by both audiences without duplicating work.' },
    faqs: [],
  },
  {
    slug: 'dallas-tx', name: 'Dallas', state: 'Texas', stateCode: 'TX', local: false, county: 'Dallas County',
    near: ['Fort Worth', 'Plano', 'Irving', 'Frisco', 'Arlington'],
    intro: 'Dallas–Fort Worth businesses move fast. We build websites and web apps for service companies, franchises, real estate teams and restaurants that need to launch quickly and look polished from the first visit.',
    angle: { title: 'Room to grow', body: 'Start with a strong marketing site, then add a customer portal, online booking or an AI assistant as you grow. We build on a modern stack so new features do not mean starting over.' },
    faqs: [],
  },
  {
    slug: 'austin-tx', name: 'Austin', state: 'Texas', stateCode: 'TX', local: false, county: 'Travis County',
    near: ['Round Rock', 'Cedar Park', 'Georgetown', 'San Marcos', 'Pflugerville'],
    intro: 'For Austin startups and local businesses we build marketing sites, MVPs and web apps, and we fix and finish apps built with AI tools like Lovable, Bolt and Cursor so they are secure and ready for real users.',
    angle: { title: 'From prototype to production', body: 'If you built a first version yourself with AI, we can audit it, fix what breaks under real users, and take it to a stable launch at a fixed price, without throwing away what you made.' },
    faqs: [],
  },
  {
    slug: 'miami-fl', name: 'Miami', state: 'Florida', stateCode: 'FL', local: false, county: 'Miami-Dade County',
    near: ['Miami Beach', 'Coral Gables', 'Fort Lauderdale', 'Doral', 'Hialeah'],
    intro: 'Miami restaurants, hospitality brands, real estate and wellness businesses serve visitors and locals in more than one language. We design websites that feel premium, load fast and make it easy to book, reserve or message you.',
    angle: { title: 'Built for hospitality', body: 'Menus you can update yourself, reservations, events and multilingual pages: the parts hospitality businesses need most, built in from the start.' },
    faqs: [],
  },
  {
    slug: 'atlanta-ga', name: 'Atlanta', state: 'Georgia', stateCode: 'GA', local: false, county: 'Fulton County',
    near: ['Marietta', 'Decatur', 'Sandy Springs', 'Alpharetta', 'Roswell'],
    intro: 'Atlanta is one of the fastest places in the US to start a business. We build websites for new Atlanta restaurants, salons, contractors and service companies that need to look established from day one and turn visitors into messages.',
    angle: { title: 'Launch-ready for new businesses', body: 'A fixed-price site with booking or a lead form, Google Business Profile basics and analytics set up, so a new business can start taking enquiries in weeks, not months.' },
    faqs: [],
  },
]

for (const c of WA_CITIES) if (!c.faqs.length) c.faqs = remote(c.name)

export const US_CITIES = WA_CITIES
