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
    slug: 'bremerton-wa', name: 'Bremerton', state: 'Washington', stateCode: 'WA', local: true, county: 'Kitsap County',
    near: ['Silverdale', 'Port Orchard', 'Poulsbo', 'Gig Harbor', 'Belfair'],
    intro: 'Bremerton and the Kitsap Peninsula are right next door to our Shelton base. We build websites for Kitsap restaurants, contractors, marinas and service businesses that want more WhatsApp messages and enquiries from local searches.',
    angle: { title: 'Next door to our team', body: 'We are a short drive from Bremerton, so a coffee meeting is easy when you want one. Everything else runs over WhatsApp.' },
    faqs: common('Bremerton'),
  },
  {
    slug: 'spokane-wa', name: 'Spokane', state: 'Washington', stateCode: 'WA', local: false, county: 'Spokane County',
    near: ['Spokane Valley', 'Liberty Lake', 'Cheney', 'Airway Heights', 'Coeur d\'Alene'],
    intro: 'Spokane is the business center of Eastern Washington. We build fast websites for Spokane restaurants, home services, clinics and outdoor brands that want to show up when locals search.',
    angle: { title: 'Washington-based, statewide', body: 'Same state, same time zone, same sales-tax rules. We handle Spokane projects remotely with clear weekly updates.' },
    faqs: [],
  },
  {
    slug: 'sacramento-ca', name: 'Sacramento', state: 'California', stateCode: 'CA', local: false, county: 'Sacramento County',
    near: ['Elk Grove', 'Roseville', 'Folsom', 'Davis', 'Rancho Cordova'],
    intro: 'Sacramento has a busy mix of restaurants, family businesses, contractors and professional firms. We design websites that load fast on phones and turn visits into bookings and messages.',
    angle: { title: 'Built to convert local searches', body: 'Service pages for each area you cover, Google Business Profile basics and a clear message button, so Sacramento customers can reach you in one tap.' },
    faqs: [],
  },
  {
    slug: 'fresno-ca', name: 'Fresno', state: 'California', stateCode: 'CA', local: false, county: 'Fresno County',
    near: ['Clovis', 'Madera', 'Visalia', 'Sanger', 'Selma'],
    intro: 'Many Fresno and Central Valley businesses still run on an old site or only a Facebook page. We build simple, modern websites for restaurants, farms, trades and family businesses at a fixed price.',
    angle: { title: 'Your first proper website', body: 'We set up the domain, pages, menu or services, contact form and Google basics, then show you how to update it yourself.' },
    faqs: [],
  },
  {
    slug: 'el-paso-tx', name: 'El Paso', state: 'Texas', stateCode: 'TX', local: false, county: 'El Paso County',
    near: ['Las Cruces', 'Horizon City', 'Socorro', 'Canutillo', 'Anthony'],
    intro: 'El Paso businesses serve customers on both sides of the border, often in English and Spanish. We build bilingual websites for restaurants, clinics, contractors and shops that work well on any phone.',
    angle: { title: 'English and Spanish', body: 'Two languages from one easy dashboard, so every customer can read your menu, services and prices.' },
    faqs: [],
  },
  {
    slug: 'corpus-christi-tx', name: 'Corpus Christi', state: 'Texas', stateCode: 'TX', local: false, county: 'Nueces County',
    near: ['Portland', 'Robstown', 'Port Aransas', 'Rockport', 'Kingsville'],
    intro: 'Corpus Christi and the Coastal Bend run on tourism, restaurants, marine services and trades. We build websites that help visitors and locals find you, book you and message you.',
    angle: { title: 'Ready for the season', body: 'Bookings, events and seasonal menus you can change yourself, so your site keeps up when the visitors arrive.' },
    faqs: [],
  },
  {
    slug: 'tallahassee-fl', name: 'Tallahassee', state: 'Florida', stateCode: 'FL', local: false, county: 'Leon County',
    near: ['Midway', 'Crawfordville', 'Quincy', 'Havana', 'Monticello'],
    intro: 'Tallahassee businesses serve students, state workers and families. We design fast, clear websites for restaurants, clinics, tutors, law offices and local services.',
    angle: { title: 'Clear and trustworthy', body: 'Clean pages, reviews, opening hours and an easy contact button: what people check before they pick a local business.' },
    faqs: [],
  },
  {
    slug: 'pensacola-fl', name: 'Pensacola', state: 'Florida', stateCode: 'FL', local: false, county: 'Escambia County',
    near: ['Gulf Breeze', 'Navarre', 'Pace', 'Milton', 'Perdido Key'],
    intro: 'Pensacola and the Gulf Coast mix beach tourism with military families and local trades. We build websites for restaurants, rentals, contractors and service businesses that need more bookings.',
    angle: { title: 'Bookings and rentals', body: 'Booking forms, rental listings and seasonal offers, built in so you take enquiries straight from your site.' },
    faqs: [],
  },
  {
    slug: 'rochester-ny', name: 'Rochester', state: 'New York', stateCode: 'NY', local: false, county: 'Monroe County',
    near: ['Henrietta', 'Greece', 'Irondequoit', 'Pittsford', 'Webster'],
    intro: 'Rochester has a strong base of family businesses, restaurants, healthcare practices and manufacturers. We build modern websites that replace dated sites and bring in steady local enquiries.',
    angle: { title: 'Upgrade an old site', body: 'We move your content to a fast, mobile-friendly site without losing the Google rankings you already have.' },
    faqs: [],
  },
  {
    slug: 'albany-ny', name: 'Albany', state: 'New York', stateCode: 'NY', local: false, county: 'Albany County',
    near: ['Schenectady', 'Troy', 'Saratoga Springs', 'Colonie', 'Clifton Park'],
    intro: 'Albany and the Capital Region are full of professional firms, restaurants, clinics and service businesses. We design websites that look credible and make it easy for customers to get in touch.',
    angle: { title: 'Professional and easy to update', body: 'A polished site your team can edit without a developer, with forms that send enquiries straight to WhatsApp or email.' },
    faqs: [],
  },
  {
    slug: 'savannah-ga', name: 'Savannah', state: 'Georgia', stateCode: 'GA', local: false, county: 'Chatham County',
    near: ['Pooler', 'Richmond Hill', 'Tybee Island', 'Rincon', 'Hilton Head'],
    intro: 'Savannah runs on hospitality, tours, restaurants and boutique shops. We build websites with personality that load fast and turn visitors into bookings.',
    angle: { title: 'Made for hospitality', body: 'Menus, tour bookings, events and gift cards, built in from the start and easy to update yourself.' },
    faqs: [],
  },
  {
    slug: 'augusta-ga', name: 'Augusta', state: 'Georgia', stateCode: 'GA', local: false, county: 'Richmond County',
    near: ['Evans', 'Martinez', 'Grovetown', 'North Augusta', 'Aiken'],
    intro: 'Augusta is growing fast, with new families, healthcare, military and trades businesses. We build websites for local businesses that want to be found first when people search nearby.',
    angle: { title: 'Found in local search', body: 'Area pages, Google Business Profile basics and fast load times: the parts that help Augusta customers find you.' },
    faqs: [],
  },
]

for (const c of WA_CITIES) if (!c.faqs.length) c.faqs = remote(c.name)

export const US_CITIES = WA_CITIES
