import type { Metadata } from 'next'
import MonthlyPlanPage, { LINE, MEET_EN, MEET_TH, TABS, WHATSAPP_US, type MonthlyPlanPageProps } from '@/components/service/MonthlyPlanPage'
import { alt, OG_IMAGES } from '@/lib/seo'
import { type Lang } from '@/lib/i18n'

// Thai-owned restaurants in the United States, in Thai and in English. Prices in USD on both.
export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

const PATH = '/services/thai-restaurant-marketing-usa'

export async function generateMetadata(props: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await props.params
  const isEN = lang === 'en'
  const title = isEN ? 'Thai Restaurant Website and Marketing in the US | Haliviq' : 'ทำเว็บและการตลาดร้านอาหารไทยในอเมริกา | Haliviq'
  const description = isEN
    ? 'A website for your Thai restaurant from $99 a month: menu, call button and directions. Add Google Maps care, posts, table booking and ads. We speak Thai and English.'
    : 'ทำเว็บร้านอาหารไทยในอเมริกา เริ่ม $99 ต่อเดือน คุยกับเราเป็นภาษาไทย ส่วนเว็บ Google Maps และคำตอบรีวิวเป็นภาษาอังกฤษให้ลูกค้าที่นั่นอ่าน'
  const url = `https://www.haliviq.com/${isEN ? 'en' : 'th'}${PATH}`
  return {
    title,
    description,
    alternates: alt(url),
    openGraph: { title, description, url, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

const shared = { path: PATH, currency: 'USD', area: 'United States' } as const
const dishes: [string, string][] = [['Pad Thai', '$15'], ['Green Curry', '$17'], ['Mango Sticky Rice', '$9']]

const th: MonthlyPlanPageProps = {
  ...shared,
  lang: 'th',
  eyebrow: 'สำหรับคนไทยที่เปิดร้านอาหารในอเมริกา',
  h1: 'ทำเว็บและการตลาด ร้านอาหารไทยในอเมริกา',
  lead: 'คุยกับเราเป็นภาษาไทยได้เลย เราทำเว็บภาษาอังกฤษให้ลูกค้าที่นั่นดูเมนู โทร และกดเส้นทางมาร้าน เริ่ม $99 ต่อเดือน',
  // Exception to "no WhatsApp on Thai pages": these owners live in the US, where LINE is less common.
  contacts: [{ ...WHATSAPP_US('สวัสดีครับ/ค่ะ สนใจทำเว็บรายเดือนให้ร้านอาหารไทยในอเมริกา'), label: 'คุยทาง WhatsApp' }, { ...LINE, bg: undefined }, MEET_TH],
  mock: {
    name: 'Sample Thai Kitchen', tag: 'Open daily, 11 am to 9 pm', dishes,
    buttons: [['ti-phone', 'Call'], ['ti-map-pin', 'Directions'], ['ti-tools-kitchen-2', 'Menu']],
    note: 'ภาพตัวอย่างหน้าเว็บบนมือถือ ไม่ใช่ร้านจริง',
  },
  plansTitle: 'ราคารายเดือน เป็นดอลลาร์',
  plansLead: 'เริ่มจากมีเว็บก่อนก็ได้ พอร้านพร้อมค่อยให้เราช่วยดูแลการตลาดเพิ่ม',
  plans: [
    {
      name: 'เว็บอย่างเดียว', price: 99,
      fit: 'ร้านที่ยังไม่มีเว็บ หรือเมนูบนเว็บเก่าไม่ตรงกับที่ขายอยู่',
      cta: WHATSAPP_US('สวัสดีครับ/ค่ะ สนใจแผนเว็บอย่างเดียว สำหรับร้านอาหารไทยในอเมริกา').href,
      items: ['เว็บภาษาอังกฤษจากแบบสำเร็จ ใส่ชื่อ รูป และเมนูของร้าน', 'ปุ่มโทรและปุ่มเส้นทางมาร้าน', 'แผนที่และเวลาเปิดร้าน', 'เมนูหรือราคาเปลี่ยน ส่งมา ทีมแก้ให้'],
    },
    {
      name: 'เว็บ + การตลาด', price: 299,
      fit: 'ร้านที่อยากให้คนแถวนั้นหาเจอ แต่ไม่มีเวลาทำเอง',
      from: 'ได้ทุกอย่างในแผนเว็บอย่างเดียว และ',
      cta: WHATSAPP_US('สวัสดีครับ/ค่ะ สนใจแผนเว็บ + การตลาด สำหรับร้านอาหารไทยในอเมริกา').href,
      items: ['ดูแล Google Maps และช่วยตอบรีวิวเป็นภาษาอังกฤษ', 'ทำโพสต์ให้ 4 ชิ้นต่อเดือน', 'รายงานสรุปทุกเดือน เป็นภาษาไทย'],
    },
    {
      name: 'ขายดี', price: 599,
      fit: 'ร้านที่รับจองโต๊ะ มีคนถามเยอะ และอยากลงโฆษณา',
      from: 'ได้ทุกอย่างในแผนเว็บ + การตลาด และ',
      cta: WHATSAPP_US('สวัสดีครับ/ค่ะ สนใจแผนขายดี สำหรับร้านอาหารไทยในอเมริกา').href,
      items: ['ระบบจองโต๊ะบนเว็บ', 'แชต AI ช่วยตอบคำถามลูกค้าเป็นภาษาอังกฤษ', 'ดูแลโฆษณาให้'],
    },
  ],
  terms: [
    'แผนเว็บอย่างเดียว เริ่มต้นขั้นต่ำ 6 เดือน',
    'ราคายังไม่รวมเงินค่าโฆษณาที่จ่ายให้ Google หรือ Facebook ร้านเป็นคนกำหนดงบเอง',
    'ราคายังไม่รวมการถ่ายคลิปและถ่ายรูปที่ร้าน ใช้รูปที่ร้านมีอยู่ได้',
    'ราคายังไม่รวมภาษีและค่าชื่อเว็บ (โดเมน)',
  ],
  tabs: TABS('us'),
  compareTitle: 'เทียบแผนแบบละเอียด',
  compare: [
    { icon: 'ti-device-mobile', title: 'เว็บไซต์', rows: [
      { label: 'เว็บภาษาอังกฤษจากแบบสำเร็จ', cells: [true, true, true] },
      { label: 'ปุ่มโทรและปุ่มเส้นทางมาร้าน', cells: [true, true, true] },
      { label: 'แผนที่และเวลาเปิดร้าน', cells: [true, true, true] },
      { label: 'ส่งเมนูหรือราคาใหม่ให้ทีมแก้', cells: [true, true, true] },
      { label: 'ระบบจองโต๊ะบนเว็บ', cells: [false, false, true] },
      { label: 'แชต AI ตอบลูกค้าเป็นภาษาอังกฤษ', cells: [false, false, true] },
    ] },
    { icon: 'ti-speakerphone', title: 'การตลาด', rows: [
      { label: 'ดูแล Google Maps', cells: [false, true, true] },
      { label: 'ช่วยตอบรีวิวเป็นภาษาอังกฤษ', cells: [false, true, true] },
      { label: 'ทำโพสต์ให้', cells: [false, 'เดือนละ 4 ชิ้น', 'เดือนละ 4 ชิ้น'] },
      { label: 'ดูแลโฆษณา', cells: [false, false, true] },
      { label: 'รายงานสรุปเป็นภาษาไทย', cells: [false, 'ทุกเดือน', 'ทุกเดือน'] },
    ] },
    { icon: 'ti-receipt', title: 'การจ่ายเงิน และสิ่งที่ยังไม่รวม', rows: [
      { label: 'ระยะเวลาขั้นต่ำ', cells: ['6 เดือน', 'ตกลงก่อนเริ่ม', 'ตกลงก่อนเริ่ม'] },
      { label: 'เงินค่าโฆษณาที่จ่ายให้ Google หรือ Facebook', cells: ['ไม่รวม', 'ไม่รวม', 'ไม่รวม'] },
      { label: 'ถ่ายคลิปและถ่ายรูปที่ร้าน', cells: ['ไม่รวม', 'ไม่รวม', 'ไม่รวม'] },
      { label: 'ภาษีและค่าชื่อเว็บ (โดเมน)', cells: ['ไม่รวม', 'ไม่รวม', 'ไม่รวม'] },
    ] },
  ],
  details: {
    whyTitle: 'คุยไทย แต่ลูกค้าอ่านอังกฤษ',
    whyDesc: 'เจ้าของร้านไม่ต้องอธิบายอาหารไทยให้คนทำเว็บฟังตั้งแต่ต้น เรารู้จักเมนู และช่วยเขียนให้คนอเมริกันอ่านแล้วเข้าใจว่าจานนี้คืออะไร',
    whyPoints: [
      'สั่งงาน แก้งาน และถามเรื่องบิลเป็นภาษาไทยได้ทั้งหมด',
      'ชื่อเมนู คำอธิบายจาน และระดับความเผ็ด เขียนเป็นภาษาอังกฤษที่อ่านง่าย',
      'เมนู เวลาเปิด และเบอร์โทร บนเว็บกับ Google Maps ตรงกัน',
      'คนที่หาร้านเปิดเว็บแล้วโทรหรือกดเส้นทางมาร้านได้เลย',
    ],
    steps: [
      { no: '01', title: 'ทักมาคุยเป็นภาษาไทย', desc: 'บอกชื่อร้าน เมือง และลิงก์ Google Maps ของร้านถ้ามี เราช่วยดูว่าควรเริ่มตรงไหนก่อน' },
      { no: '02', title: 'ส่งข้อมูลร้าน', desc: 'ส่งรูปเมนูที่ใช้อยู่ รูปอาหาร เวลาเปิด และเบอร์ร้านมาทาง WhatsApp หรือ LINE ได้เลย' },
      { no: '03', title: 'ดูตัวอย่างและแก้', desc: 'เราเขียนเนื้อหาภาษาอังกฤษแล้วส่งให้ดู พร้อมอธิบายเป็นภาษาไทยว่าแต่ละส่วนเขียนว่าอะไร' },
      { no: '04', title: 'ขึ้นเว็บจริง', desc: 'ทีมตรวจปุ่มโทร แผนที่ และเมนูอีกรอบก่อนเปิดใช้ หลังจากนั้นเมนูเปลี่ยนก็ส่งมาให้แก้ได้' },
    ],
    faqs: [
      { q: 'เวลาที่อเมริกากับไทยไม่ตรงกัน คุยกันยังไง?', a: 'ทัก WhatsApp หรือ LINE ทิ้งไว้ได้ หรือนัดวิดีโอคอลในเวลาที่ร้านสะดวก' },
      { q: 'ร้านอยู่รัฐไหนก็ได้ใช่ไหม?', a: 'ได้ทุกรัฐ งานทำออนไลน์ทั้งหมด' },
      { q: 'มีเว็บอยู่แล้ว ต้องทำใหม่ไหม?', a: 'ไม่จำเป็นเสมอไป ส่งลิงก์มาให้ดูก่อน ถ้าเว็บเดิมยังใช้ได้ดี เราจะบอกตรงๆ' },
      { q: 'ใช้ Toast, Clover หรือ DoorDash อยู่ ใช้ต่อได้ไหม?', a: 'ใช้ต่อได้ เราใส่ปุ่มไปหน้าสั่งอาหารที่ร้านใช้อยู่ให้ได้ ถ้าอยากให้ข้อมูลเชื่อมกันลึกกว่านั้น ต้องดูเป็นงานแยก' },
      { q: 'รับประกันยอดขายหรืออันดับ Google ไหม?', a: 'ไม่รับประกัน เพราะขึ้นกับหลายอย่างที่เราคุมไม่ได้ แพ็กเกจแบบมีการตลาดจะมีรายงานทุกเดือน ให้ร้านเห็นว่าเราทำอะไรไปบ้าง' },
    ],
    related: [
      { label: 'ราคาบริการทั้งหมด', href: '/pricing' },
      { label: 'รับทำเว็บไซต์', href: '/services/web-development' },
      { label: 'เว็บรายเดือนสำหรับร้านในไทย', href: '/services/monthly-website' },
    ],
  },
  ctaTitle: 'เล่าเรื่องร้านให้เราฟังก่อนได้',
  ctaDesc: 'ส่งชื่อร้านกับเมืองมาทาง WhatsApp หรือ LINE เราจะช่วยดูว่าแผนไหนเหมาะ',
  proof: {
    title: 'งานเว็บร้านอาหารไทยที่เราเคยทำ',
    desc: 'Baan Khanitha ร้านอาหารไทย เว็บมีเมนู สาขา และการจอง งานนี้เป็นเว็บออกแบบเฉพาะ ไม่ใช่แบบรายเดือน',
    label: 'ดูงาน Baan Khanitha',
    href: '/th/case-studies/baan-khanitha',
  },
}

const en: MonthlyPlanPageProps = {
  ...shared,
  lang: 'en',
  eyebrow: 'For Thai restaurants in the United States',
  h1: 'A Thai restaurant website, paid by the month',
  lead: 'Send us your menu, photos and hours. We build a site where guests can read the menu, call you and get directions, from $99 a month. Talk to us in Thai or English.',
  contacts: [WHATSAPP_US("Hi Haliviq, I'm interested in a monthly website for my Thai restaurant."), MEET_EN],
  mock: {
    name: 'Sample Thai Kitchen', tag: 'Open daily, 11 am to 9 pm', dishes,
    buttons: [['ti-phone', 'Call'], ['ti-map-pin', 'Directions'], ['ti-tools-kitchen-2', 'Menu']],
    note: 'Example of the mobile site, not a real restaurant',
  },
  plansTitle: 'Monthly prices',
  plansLead: 'Start with the website alone and add marketing when your restaurant is ready for it.',
  plans: [
    {
      name: 'Website', price: 99,
      fit: 'You have no website yet, or the menu on your current one is out of date.',
      cta: WHATSAPP_US("Hi Haliviq, I'm interested in the Website plan for my Thai restaurant.").href,
      items: ['A template site with your name, photos and menu', 'Call and directions buttons', 'Map and opening hours', 'Menu or price changes: send them to us and we update the site'],
    },
    {
      name: 'Website + Marketing', price: 299,
      fit: 'You want people nearby to find you and have no time to do it yourself.',
      from: 'Everything in Website, plus',
      cta: WHATSAPP_US("Hi Haliviq, I'm interested in the Website + Marketing plan for my Thai restaurant.").href,
      items: ['Google Maps profile care and help with review replies', '4 posts made for you each month', 'A monthly report'],
    },
    {
      name: 'Growth', price: 599,
      fit: 'You take reservations, get many questions and want to run ads.',
      from: 'Everything in Website + Marketing, plus',
      cta: WHATSAPP_US("Hi Haliviq, I'm interested in the Growth plan for my Thai restaurant.").href,
      items: ['Table booking on your site', 'AI chat that answers guest questions', 'Ads management'],
    },
  ],
  terms: [
    'The Website plan has a 6-month minimum.',
    'Ad spend paid to Google or Facebook is not included. You set that budget.',
    'Photo and video shoots at your restaurant are not included. You can use the photos you have.',
    'Sales tax, where it applies, and the domain name are not included.',
  ],
  compareTitle: 'Compare plans in detail',
  compare: [
    { icon: 'ti-device-mobile', title: 'Website', rows: [
      { label: 'Template site with your name, photos and menu', cells: [true, true, true] },
      { label: 'Call and directions buttons', cells: [true, true, true] },
      { label: 'Map and opening hours', cells: [true, true, true] },
      { label: 'Menu and price updates by our team', cells: [true, true, true] },
      { label: 'Table booking', cells: [false, false, true] },
      { label: 'AI chat for guest questions', cells: [false, false, true] },
    ] },
    { icon: 'ti-speakerphone', title: 'Marketing', rows: [
      { label: 'Google Maps profile care', cells: [false, true, true] },
      { label: 'Help with review replies', cells: [false, true, true] },
      { label: 'Posts made for you', cells: [false, '4 a month', '4 a month'] },
      { label: 'Ads management', cells: [false, false, true] },
      { label: 'Report', cells: [false, 'Monthly', 'Monthly'] },
    ] },
    { icon: 'ti-receipt', title: 'Payment and what is not included', rows: [
      { label: 'Minimum term', cells: ['6 months', 'Agreed before we start', 'Agreed before we start'] },
      { label: 'Ad spend paid to Google or Facebook', cells: ['Not included', 'Not included', 'Not included'] },
      { label: 'Photo and video shoots', cells: ['Not included', 'Not included', 'Not included'] },
      { label: 'Sales tax and domain name', cells: ['Not included', 'Not included', 'Not included'] },
    ] },
  ],
  details: {
    whyTitle: 'We know the food, so you explain less',
    whyDesc: 'Our team is Thai and works in both languages. You can explain a dish in Thai and we write it in English your guests understand.',
    whyPoints: [
      'Dish names, descriptions and spice levels written in clear English.',
      'The same menu, hours and phone number on your website and on Google Maps.',
      'Guests can call or get directions from any page on their phone.',
      'A monthly price instead of one large payment at the start.',
    ],
    steps: [
      { no: '01', title: 'Tell us about your restaurant', desc: 'Send the name, city and your Google Maps link if you have one. We help you decide what to do first.' },
      { no: '02', title: 'Send your menu and photos', desc: 'A photo of your current menu, some food photos, your hours and your phone number are enough to start.' },
      { no: '03', title: 'Review the site', desc: 'We put your content into the template and send it to you. Tell us what is wrong or what you want changed.' },
      { no: '04', title: 'Go live', desc: 'We check every button, the map and the menu before guests see the site. When the menu changes, send it to us and we update it.' },
    ],
    faqs: [
      { q: 'Do you work with restaurants in every state?', a: 'Yes. All the work is done online, and we agree on call times that fit your restaurant hours.' },
      { q: 'I already have a website. Do I need a new one?', a: 'Not always. Send us the link first. If your current site still does its job, we will tell you.' },
      { q: 'Can I keep Toast, Clover or DoorDash?', a: 'Yes. We can add a button to the ordering page you already use. A deeper connection between systems is quoted separately.' },
      { q: 'Do you guarantee more sales or a Google ranking?', a: 'No. Both depend on things we do not control. On the marketing plans you get a monthly report that shows what we did.' },
      { q: 'What if I want a custom design?', a: 'The monthly plans use a template. For a design made only for you, see our web development service, which is priced per project.' },
    ],
    related: [
      { label: 'All prices', href: '/pricing' },
      { label: 'Web Development', href: '/services/web-development' },
      { label: 'Website design by US city', href: '/web-design' },
    ],
  },
  ctaTitle: 'Tell us about your restaurant',
  ctaDesc: 'Send the restaurant name and city on WhatsApp. We will tell you which plan fits.',
  proof: {
    title: 'A Thai restaurant site we made',
    desc: 'Baan Khanitha, with its menu, branches and booking. That site was a custom design, not a monthly plan.',
    label: 'See the Baan Khanitha project',
    href: '/en/case-studies/baan-khanitha',
  },
}

export default async function Page(props: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await props.params
  return <MonthlyPlanPage {...(lang === 'en' ? en : th)} />
}
