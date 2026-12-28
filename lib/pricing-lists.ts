// Turns the package text in lib/pricing-data.ts into lists for the price cards and the comparison table.
// "Label::value" means the row shows a value (for example "Pages" = "1–3") instead of a check mark.
import { DISCOUNT_PCT, type Market, type PricedService, type Tier } from './pricing-data'

type Lang = 'th' | 'en'
export type Cell = boolean | string | null
export type Row = { label: string; cells: Cell[] }

// Thai package text has no commas, so the lists are written out here. Update them together with lib/pricing-data.ts.
const TH: Record<string, Record<string, string>> = {
  web: {
    Starter: 'ดีไซน์เฉพาะ::1–3 หน้า|รองรับมือถือ|ฟอร์มติดต่อ|SEO พื้นฐาน',
    Standard: 'ดีไซน์เฉพาะ::5–10 หน้า|รองรับมือถือ|ฟอร์มติดต่อ|SEO พื้นฐาน|ไทยและอังกฤษ|ระบบแก้เนื้อหาเองหลังบ้าน (CMS)|Google Analytics|อบรมการใช้งาน',
  },
  ecom: {
    Starter: 'ดีไซน์เฉพาะ|หน้าสินค้าและตะกร้า|ชำระเงิน (PromptPay บัตร)|จัดการสินค้าและออเดอร์|แจ้งเตือนออเดอร์|รองรับมือถือ|SEO พื้นฐาน',
    Standard: 'เชื่อมระบบสต็อกและบัญชี|ระบบสมาชิกและคูปอง|ส่งต่อขนส่ง|รายงานยอดขาย|AI แนะนำสินค้า|แชตบอตตอบลูกค้า',
  },
  ai: {
    Mini: 'แชตบอตตอบคำถามที่พบบ่อย::ไม่เกิน 30 ข้อ|ช่องทาง::LINE|ภาษา::ไทย|ส่งต่อคนเมื่อไม่รู้|แก้หลังส่งงาน 1 รอบ',
    Starter: 'แชตบอตตอบคำถามที่พบบ่อย|ช่องทาง::1 ช่องทาง (เว็บหรือ LINE)|ภาษา::1 ภาษา (ไทยหรืออังกฤษ)|ส่งต่อคนเมื่อไม่รู้|เรียนรู้จากเอกสาร FAQ',
    Standard: 'ช่องทาง::เว็บ LINE Facebook|ภาษา::2 ภาษา|เก็บข้อมูลลูกค้าและนัดหมาย|เชื่อม CRM หรือระบบจอง::1 ระบบ|รายงานการใช้งาน',
    Advanced: 'ผู้ช่วยภายในสำหรับพนักงาน|เชื่อม CRM หรือระบบจอง::หลายระบบ|ตอบจากข้อมูลจริง|ควบคุมสิทธิ์และบันทึกการใช้|ปรับน้ำเสียงเฉพาะแบรนด์',
  },
  voice: {
    Starter: 'บอทรับสาย ตอบคำถามที่ถามบ่อย|จดข้อมูลผู้โทร ส่งสรุปเข้า LINE หรืออีเมล|ภาษา::1 ภาษา',
    Standard: 'ภาษา::2 ภาษา|รับจองและนัดหมาย เชื่อมปฏิทิน::1 ระบบ|โอนสายให้คนตามเงื่อนไข|บันทึกสายตาม PDPA',
    Advanced: 'รับจองและนัดหมาย เชื่อมปฏิทิน::หลายสาขา หลายระบบ|โทรออกแจ้งเตือนหรือติดตาม|วิเคราะห์สายและรายงาน|ปรับเสียงและสำเนียงเฉพาะ',
  },
  crm: {
    Starter: 'เก็บลูกค้าและลีด|ขั้นตอนการขาย (Pipeline)|ติดตามงานและนัดหมาย|แจ้งเตือนเข้า LINE|รายงานยอดขายพื้นฐาน|มือถือใช้ได้',
    Standard: 'ใบเสนอราคาและสัญญา|สิทธิ์ตามตำแหน่ง|เชื่อมเว็บและอีเมล|เชื่อมบัญชี 1 ระบบ|แดชบอร์ดผู้บริหาร',
    'Advanced + AI': 'AI ให้คะแนนลีดและสรุปบทสนทนา|พยากรณ์ยอดขาย|งานอัตโนมัติหลายขั้นตอน|เชื่อมหลายระบบ',
  },
  erp: {
    Starter: 'โมดูล::1–2 โมดูล (เช่น ขาย + สต็อก)|ย้ายข้อมูลเดิม::พื้นฐาน|ออกแบบหน้าจอเฉพาะธุรกิจ|ผู้ใช้ไม่เกินประมาณ 10 คน|รายงานหลัก|อบรมการใช้งาน',
    Standard: 'โมดูล::หลายโมดูล (ขาย จัดซื้อ สต็อก บัญชี รายงานผู้บริหาร)|ย้ายข้อมูลเดิม|สิทธิ์ผู้ใช้หลายระดับ|เชื่อมระบบที่ใช้อยู่ (เช่น บัญชี LINE ชำระเงิน)|แดชบอร์ด|AI ช่วยถามข้อมูลและสรุปรายงาน',
    Platform: 'โมดูล::ทุกโมดูลที่จำเป็น|เชื่อมระบบเดิมหลายตัว|แอปมือถือสำหรับทีมภาคสนาม|AI ขั้นสูง (พยากรณ์ แจ้งเตือนความผิดปกติ)|ระบบหลังบ้านและสิทธิ์ครบ',
  },
  line: {
    Starter: 'หน้าจอ LINE Mini App 1 เรื่อง เช่น จองหรือสั่งซื้อ|ดูโปรโมชัน|ลงทะเบียนสมาชิกง่าย ๆ',
    Standard: 'สมาชิกและแต้มสะสม|คูปอง|ชำระเงิน|ประวัติการสั่งซื้อ|หลังบ้านจัดการสมาชิก',
    Advanced: 'เชื่อม POS และสต็อก|หลายสาขา|แจ้งเตือนอัตโนมัติ|รายงานและแคมเปญ|AI แนะนำสินค้า',
  },
  ux: {
    Starter: 'ตรวจประสบการณ์ผู้ใช้ (UX Audit)|โครงหน้าจอหลัก (Wireframe)|รายงานข้อเสนอแนะ',
    Standard: 'ดีไซน์ 10–20 หน้าจอ|ต้นแบบคลิกได้|ชุดสีและฟอนต์ตามแบรนด์|ส่งไฟล์ให้ทีมพัฒนา',
    Premium: 'วิจัยและสัมภาษณ์ผู้ใช้|Design System เต็มรูปแบบ|ทดสอบกับผู้ใช้จริง|ปรับตามผลทดสอบ',
  },
  seo: {
    Starter: 'ตรวจเว็บและแก้พื้นฐาน|คำค้นหลัก|ปรับหน้าสำคัญ|ตั้ง Google Business Profile|รายงานรายเดือน',
    Standard: 'บทความ::เดือนละ 2–4 ชิ้น|สร้างลิงก์คุณภาพ|ติดตามคู่แข่ง|ปรับให้ AI อย่าง ChatGPT แนะนำเรา (AEO/GEO)',
    Growth: 'บทความ::มากกว่าแผน Standard|หลายภาษา|SEO เชิงเทคนิคเชิงลึก|ประชุมทุกเดือน',
  },
  sec: {
    Starter: 'นโยบายความเป็นส่วนตัว|แบนเนอร์คุกกี้และขอความยินยอม|รายการตรวจ PDPA|คำแนะนำเบื้องต้น',
    Standard: 'สแกนช่องโหว่เว็บและแอป|รายงานและลำดับความเร่งด่วน|แผนแก้ไข|อบรมทีม',
    Advanced: 'ทดสอบเจาะระบบ|แก้ไขช่องโหว่|เตรียมมาตรฐาน เช่น ISO 27001|แผนรับมือเหตุ',
  },
  cloud: {
    Starter: 'ย้ายขึ้นคลาวด์|ตั้งสำรองข้อมูลอัตโนมัติ|เฝ้าระวัง::เบื้องต้น|เอกสารระบบ',
    Standard: 'เฝ้าระวัง::พร้อมแจ้งเตือน|ระบบปล่อยอัปเดตอัตโนมัติ (CI/CD)|แยกระบบทดสอบกับระบบใช้งานจริง|ลดค่าใช้จ่ายคลาวด์',
    Advanced: 'ขยายอัตโนมัติ|หลายภูมิภาค|แผนกู้คืนภัยพิบัติ|ทดสอบโหลด|ความปลอดภัยเพิ่ม',
  },
  data: {
    Starter: 'แดชบอร์ด::1 ชุด|แหล่งข้อมูล::1–2 แหล่ง|KPI สำคัญ 5 ตัว|อัปเดตอัตโนมัติ',
    Standard: 'แดชบอร์ด::หลายชุดตามบทบาท|แหล่งข้อมูล::หลายแหล่ง รวมเข้าคลังกลาง|ทำความสะอาดข้อมูล|สิทธิ์การเข้าถึง',
    'Advanced + AI': 'พยากรณ์ยอดขายหรือความต้องการ|AI สรุปรายงานเป็นภาษาธรรมดา|ถามข้อมูลด้วยแชต|แจ้งเตือนความผิดปกติ',
  },
  support: {
    Basic: 'ตรวจระบบทุกเดือน|อัปเดตความปลอดภัย|สำรองข้อมูล|แก้บั๊กเล็กน้อย|ตอบกลับ::ภายใน 1–2 วันทำการ',
    Standard: 'ตอบกลับ::ภายใน 4 ชั่วโมงทำการ|ชั่วโมงพัฒนา::เดือนละ 8–12 ชั่วโมง|เฝ้าระวังและแจ้งเตือน|รายงานรายเดือน',
    Premium: 'ตอบกลับ::ภายใน 1 ชั่วโมง|ชั่วโมงพัฒนา::มากกว่าแผน Standard|ซัพพอร์ตนอกเวลา|ที่ปรึกษาประจำ|ประชุมทบทวนรายไตรมาส',
  },
  strategy: {
    Workshop: 'เวิร์กช็อปกับทีมผู้บริหาร 1–2 ครั้ง|สรุปปัญหาและโอกาสดิจิทัล|รายการที่ควรทำก่อน',
    Roadmap: 'ตรวจระบบเดิม|แผนงาน 12 เดือนเป็นเฟส|ประมาณการงบและความคุ้มค่า|ลำดับความสำคัญ',
    Transformation: 'ออกแบบกระบวนการและโครงสร้างข้อมูล|คัดเลือกเครื่องมือ|เตรียมทีมและอบรม|ติดตามผลช่วงแรก',
  },
}

// Same detail worded differently per package: put it on one row with a value.
const SAME: Record<string, string> = {
  'โลโก้ 2 แนวทาง แก้ได้ 2 รอบ': 'แนวทางโลโก้::2 แนวทาง แก้ได้ 2 รอบ', 'โลโก้ 3 แนวทาง แก้ได้ 3 รอบ': 'แนวทางโลโก้::3 แนวทาง แก้ได้ 3 รอบ',
  'คู่มือโลโก้และสี 2 หน้า': 'คู่มือแบรนด์::โลโก้และสี 2 หน้า', 'คู่มือแบรนด์ 15–25 หน้า': 'คู่มือแบรนด์::15–25 หน้า',
  'แชตบอต AI ตอบคำถามลูกค้า': 'แชตบอต AI::ตอบคำถามลูกค้า', 'แชตบอตขั้นสูง': 'แชตบอต AI::ขั้นสูง',
  '2 logo directions with 2 revision rounds': 'Logo directions::2, with 2 revision rounds', '3 logo directions with 3 revision rounds': 'Logo directions::3, with 3 revision rounds',
  '2-page logo and color guide': 'Brand guide::2 pages, logo and color', '15–25 page brand book': 'Brand guide::15–25 pages',
  'Custom design 1–3 pages (one long page or several)': 'Custom design::1–3 pages', 'Custom design 5–10 pages': 'Custom design::5–10 pages',
  'AI chatbot for customer questions': 'AI chatbot::Customer questions', 'advanced chatbot': 'AI chatbot::Advanced',
  'FAQ chatbot on 1 channel (web or LINE)': 'FAQ chatbot channels::1 (web or LINE)', 'several channels (web, LINE, Facebook)': 'FAQ chatbot channels::Web, LINE, Facebook',
  '1 language': 'Languages::1', 'two languages': 'Languages::2',
  '1 CRM or booking integration': 'CRM or booking integration::1 system', 'several integrations': 'CRM or booking integration::Several systems',
  'booking with 1 calendar or system integration': 'Booking and calendar integration::1 system', 'many branches and systems': 'Booking and calendar integration::Many branches and systems',
  '1–2 modules (for example sales + stock)': 'Modules::1–2 (for example sales + stock)', 'Several modules (sales, purchasing, stock, accounting, executive reports)': 'Modules::Several (sales, purchasing, stock, accounting, executive reports)', 'Every module needed': 'Modules::Every module needed',
  'basic migration of existing data': 'Existing data migration::Basic', 'migrating existing data': 'Existing data migration',
  '1 dashboard from 1–2 data sources': 'Dashboards::1, from 1–2 data sources', 'role based dashboards': 'Dashboards::Several, by role',
  'reply within 1–2 business days': 'Reply time::1–2 business days', 'reply within 4 business hours': 'Reply time::4 business hours', '1 hour response': 'Reply time::1 hour',
  '8–12 development hours a month': 'Development hours::8–12 a month', 'more development hours': 'Development hours::More than Standard',
  '2–4 articles a month': 'Articles::2–4 a month', 'more content': 'Articles::More than Standard',
  'basic monitoring': 'Monitoring::Basic', 'monitoring and alerts': 'Monitoring::With alerts',
}

const INHERIT = /^(ทุกอย่างใน(ระดับเริ่มต้น|\s?\S+?)(\s+บวก\s+|,\s*)|Everything in \S+?( plus |,\s*))/
const SCOPED = /ประเมินราคา|ประเมินหลัง|(priced|scoped|estimate only|final price) after/i
const cap = (s: string) => (/^i(OS|Pad)/.test(s) ? s : s.charAt(0).toUpperCase() + s.slice(1))

/** Splits on commas that are not inside brackets. */
const commas = (s: string) => s.split(/,\s+(?![^(]*\))/).map((x) => x.trim()).filter(Boolean)

/** True when the package adds to the one before it. */
export const inherits = (t: Tier, lang: Lang) => INHERIT.test(t.inc[lang])
/** True when the final price is only set after we understand the work. */
export const scoped = (t: Tier, lang: Lang) => SCOPED.test(t.inc[lang] + ' ' + t.exc[lang])
export const excluded = (t: Tier, lang: Lang) => (SCOPED.test(t.exc[lang]) ? '' : t.exc[lang])

export function items(key: string, t: Tier, lang: Lang): string[] {
  if (key === 'fix') return [t.inc[lang]]
  const own = lang === 'th' ? TH[key]?.[t.name] : undefined
  const list = own ? own.split('|') : commas(t.inc[lang].replace(INHERIT, '').replace(/\.\s.*$/, '')).filter((x) => !SCOPED.test(x))
  return list.map((x) => cap(SAME[x] ?? x))
}

/** Row text for a card, with the value joined on. */
export const cardText = (item: string) => {
  const [label, value] = item.split('::')
  if (!value) return label
  return /[ก-๙]/.test(item) ? `${label} ${value}` : `${label}: ${value}`
}

/** Comparison rows. true = included, a string = included with that detail, false = only in a higher package, null = not stated for this package. */
export function rows(svc: PricedService, tiers: Tier[], lang: Lang): Row[] {
  const out: Row[] = []
  let prev: Map<string, Cell> = new Map()
  tiers.forEach((t, i) => {
    const now: Map<string, Cell> = i > 0 && inherits(t, lang) ? new Map(prev) : new Map()
    for (const it of items(svc.key, t, lang)) {
      const [label, value] = it.split('::')
      now.set(label, value ?? true)
    }
    now.forEach((v, label) => {
      let r = out.find((x) => x.label === label)
      if (!r) out.push((r = { label, cells: tiers.map((_, k) => (k < i ? false : null)) }))
      r.cells[i] = v
    })
    prev = now
  })
  return out
}

const nice = (n: number, m: Market) => {
  const step = m === 'th' ? (n >= 100000 ? 1000 : 500) : n >= 10000 ? 100 : n >= 1000 ? 50 : 10
  return Math.round(n / step) * step
}
const money = (n: number | null, m: Market) => (n == null ? '' : (m === 'th' ? '฿' : '$') + n.toLocaleString('en-US'))
/** Price before the discount. */
export const listPrice = (t: Tier, m: Market) => money(t[m], m)
/** Price shown on the cards, after the discount. */
export const startPrice = (t: Tier, m: Market) => money(t[m] != null && DISCOUNT_PCT > 0 ? nice(t[m]! * (1 - DISCOUNT_PCT / 100), m) : t[m], m)
