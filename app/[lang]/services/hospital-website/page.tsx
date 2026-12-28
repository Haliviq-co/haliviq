import { featureIcon } from '@/lib/feature-icons'
import { ColorIcon } from '@/components/pricing/PlanParts'
import type { Metadata } from 'next'
import Link from 'next/link'
import FAQ from '@/components/FAQ'
import ServiceLayout from '@/components/service/ServiceLayout'
import { type Lang } from '@/lib/i18n'
import { alt, OG_IMAGES } from '@/lib/seo'

export async function generateStaticParams() {
  return [{ lang: 'th' }, { lang: 'en' }]
}

export async function generateMetadata(props: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const params = await props.params;
  const isEN = params.lang === 'en'
  const title = isEN
    ? 'Hospital & Clinic Website Development in Thailand | Haliviq'
    : 'รับทำเว็บไซต์โรงพยาบาลและคลินิก พร้อมระบบนัดหมาย | Haliviq'
  const description = isEN
    ? 'Hospital and clinic websites with online booking, a doctor finder, health packages, telemedicine and LINE OA, connected to your HIS and built for PDPA health data.'
    : 'Haliviq รับทำเว็บไซต์โรงพยาบาลและคลินิก มีระบบนัดหมายออนไลน์ ค้นหาแพทย์ แพ็กเกจตรวจสุขภาพ Telemedicine และ LINE OA เชื่อมกับระบบ HIS เดิม และดูแลข้อมูลสุขภาพตาม PDPA'
  const url = `https://www.haliviq.com/${params.lang}/services/hospital-website`
  return {
    title,
    description,
    alternates: alt(url),
    openGraph: { title, description, url, images: OG_IMAGES },
    twitter: { card: 'summary_large_image', title, description, images: OG_IMAGES },
  }
}

type Item = { icon: string; title: string; desc: string }

const eyebrow = { color: 'var(--accent-2)', fontWeight: 600 } as const
const h2Style = { color: 'var(--ink)', fontSize: 'clamp(2rem,4.2vw,3.25rem)' } as const
const leadStyle = { color: 'rgb(var(--fg) / 0.85)', fontSize: '1.15rem', fontWeight: 400, maxWidth: 720 } as const
const cardStyle = { background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.07)' } as const
const bodyText = { color: 'rgb(var(--fg) / 0.85)', fontSize: '1.05rem', fontWeight: 400 } as const

function SectionHead({ kicker, title, lead }: { kicker: string; title: string; lead?: string }) {
  return (
    <>
      <p className="mb-5 text-xs tracking-widest uppercase" style={eyebrow}>{kicker}</p>
      <h2 className="t-display mb-4" style={{ ...h2Style, lineHeight: 1.25 }}>{title}</h2>
      {lead && <p className="mb-12" style={leadStyle}>{lead}</p>}
    </>
  )
}

function IconCard({ item }: { item: Item }) {
  return (
    <div className="p-7 rounded-2xl h-full" style={cardStyle}>
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(123,110,246,0.15)' }}>
        <i className={`ti ${item.icon}`} style={{ fontSize: 20, color: 'var(--accent)' }} aria-hidden="true" />
      </div>
      <h3 className="mb-2" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.2rem' }}>{item.title}</h3>
      <p className="leading-relaxed" style={bodyText}>{item.desc}</p>
    </div>
  )
}

export default async function Page(props: { params: Promise<{ lang: Lang }> }) {
  const params = await props.params;
  const isEN = params.lang === 'en'
  const prefix = `/${params.lang}`
  const L = (th: string, en: string) => (isEN ? en : th)

  const heroBullets = isEN ? [
    'Online booking by specialty, doctor or symptom, with confirmations sent through LINE and SMS',
    'A doctor finder with schedules, languages spoken and profiles patients can trust',
    'Health check-up and procedure packages that can be bought and paid for online',
    'Telemedicine, lab results and follow-ups in one patient portal',
    'Connected to the HIS you already run, so the front desk stops re-typing data',
    'Health data handled as PDPA sensitive data, with consent, audit logs and encryption',
  ] : [
    'นัดหมายออนไลน์ เลือกได้ตามแผนก แพทย์ หรืออาการ พร้อมยืนยันนัดผ่าน LINE และ SMS',
    'ค้นหาแพทย์ ดูตารางออกตรวจ ภาษาที่พูดได้ และประวัติแพทย์ที่คนไข้มั่นใจ',
    'แพ็กเกจตรวจสุขภาพและหัตถการ ซื้อและชำระเงินได้บนเว็บ',
    'Telemedicine ผลแล็บ และการติดตามอาการ รวมอยู่ใน Patient Portal เดียว',
    'เชื่อมกับระบบ HIS ที่โรงพยาบาลใช้อยู่ เคาน์เตอร์ไม่ต้องคีย์ข้อมูลซ้ำ',
    'ดูแลข้อมูลสุขภาพในฐานะข้อมูลอ่อนไหวตาม PDPA มีระบบขอความยินยอม Audit Log และการเข้ารหัส',
  ]

  const overviewText = L(
    'เว็บไซต์โรงพยาบาลวันนี้ไม่ได้เป็นแค่โบรชัวร์ออนไลน์อีกต่อไป คนไข้ค้นอาการใน Google เทียบแพทย์ เทียบราคาแพ็กเกจ และอยากจองคิวได้ทันทีจากมือถือ ส่วนทีมในโรงพยาบาลอยากให้ข้อมูลที่คนไข้กรอกไหลเข้าระบบ HIS ไม่ต้องโทรยืนยันและคีย์ซ้ำ Haliviq ออกแบบและพัฒนาเว็บไซต์โรงพยาบาลและคลินิกที่เชื่อมทั้งสองฝั่งเข้าด้วยกัน ตั้งแต่หน้าแรกที่คนไข้เห็น ไปจนถึงระบบนัดหมาย Telemedicine การชำระเงิน และหลังบ้านที่ทีมการตลาดแก้เนื้อหาเองได้ โดยวางเรื่องความปลอดภัยของข้อมูลสุขภาพและ PDPA ไว้ตั้งแต่วันแรก',
    'A hospital website is no longer an online brochure. Patients search their symptoms, compare doctors and package prices, and expect to book from their phone in a minute. Inside the hospital, teams want what patients type to flow into the HIS without confirmation calls and re-keying. Haliviq designs and builds hospital and clinic websites that join both sides: the pages patients see, booking, telemedicine and payment, and a back office the marketing team can update on its own. Health-data security and PDPA are planned in from day one.',
  )

  const patientSide: Item[] = isEN ? [
    { icon: 'ti-calendar-plus', title: 'Online Appointment Booking', desc: 'Patients choose a specialty, a doctor or a symptom, then pick a free slot from the live schedule. They get a booking number, reminders the day before, and can reschedule without calling.' },
    { icon: 'ti-stethoscope', title: 'Doctor Finder', desc: 'Filter by specialty, centre, language, gender and day of the week. Each profile shows qualifications, sub-specialties, clinic hours and a booking button.' },
    { icon: 'ti-heart-rate-monitor', title: 'Centres of Excellence', desc: 'A page for each centre (heart, bone and joint, women’s health, check-up, and so on) explaining conditions treated, technology, doctors and related packages, written for patients rather than for clinicians.' },
    { icon: 'ti-package', title: 'Health Packages & Online Payment', desc: 'Check-up, vaccine and procedure packages with clear inclusions and prices. Patients pay by card or PromptPay and receive an e-voucher they show at the counter.' },
    { icon: 'ti-device-mobile-message', title: 'Patient Portal & LINE OA', desc: 'Upcoming appointments, lab results, prescriptions and receipts in one place, with log-in through LINE. Notifications reach patients in the app they already open every day.' },
    { icon: 'ti-world', title: 'Multilingual for Medical Tourism', desc: 'Thai and English as standard, plus Chinese, Arabic, Japanese or Myanmar as needed, with an international patient centre page, visa and airport-transfer requests, and price estimates.' },
  ] : [
    { icon: 'ti-calendar-plus', title: 'ระบบนัดหมายออนไลน์', desc: 'คนไข้เลือกแผนก แพทย์ หรืออาการ แล้วเลือกช่วงเวลาว่างจากตารางจริง ได้เลขนัดทันที มีแจ้งเตือนก่อนวันนัด และเลื่อนนัดเองได้โดยไม่ต้องโทร' },
    { icon: 'ti-stethoscope', title: 'ค้นหาแพทย์', desc: 'กรองตามสาขา ศูนย์ ภาษา เพศ และวันออกตรวจ หน้าประวัติแพทย์แสดงวุฒิการศึกษา อนุสาขา เวลาออกตรวจ และปุ่มนัดหมายในหน้าเดียว' },
    { icon: 'ti-heart-rate-monitor', title: 'ศูนย์การแพทย์เฉพาะทาง', desc: 'หน้าสำหรับแต่ละศูนย์ เช่น หัวใจ กระดูกและข้อ สุขภาพสตรี ตรวจสุขภาพ อธิบายโรคที่รักษา เทคโนโลยี แพทย์ และแพ็กเกจที่เกี่ยวข้อง ด้วยภาษาที่คนไข้อ่านเข้าใจ' },
    { icon: 'ti-package', title: 'แพ็กเกจและชำระเงินออนไลน์', desc: 'แพ็กเกจตรวจสุขภาพ วัคซีน และหัตถการ แสดงรายการตรวจและราคาชัดเจน จ่ายด้วยบัตรหรือ PromptPay ได้ E-Voucher ไปยื่นที่เคาน์เตอร์' },
    { icon: 'ti-device-mobile-message', title: 'Patient Portal และ LINE OA', desc: 'ดูนัดหมาย ผลแล็บ รายการยา และใบเสร็จในที่เดียว เข้าสู่ระบบด้วย LINE แจ้งเตือนถึงคนไข้ในแอปที่เปิดทุกวันอยู่แล้ว' },
    { icon: 'ti-world', title: 'หลายภาษา รองรับ Medical Tourism', desc: 'ไทยและอังกฤษเป็นมาตรฐาน เพิ่มจีน อาหรับ ญี่ปุ่น หรือเมียนมาได้ตามกลุ่มคนไข้ มีหน้าศูนย์ผู้ป่วยต่างชาติ คำขอวีซ่าและรถรับส่งสนามบิน และขอใบประเมินราคา' },
  ]

  const hospitalSide: Item[] = isEN ? [
    { icon: 'ti-plug-connected', title: 'HIS Integration', desc: 'We connect bookings, patient registration and results to the HIS you already run through its API, HL7 or FHIR, or a secure middleware layer when the HIS has no API.' },
    { icon: 'ti-video', title: 'Telemedicine', desc: 'Video consultations with a waiting room, e-consent, an e-prescription handed to the pharmacy, and medicine delivery, recorded back to the patient’s record.' },
    { icon: 'ti-file-invoice', title: 'Payments, Insurance & Claims', desc: 'Online payment, insurance and corporate-contract checks before the visit, and data prepared for NHSO, Social Security and Comptroller General claims so fewer claims are rejected.' },
    { icon: 'ti-layout-dashboard', title: 'CMS for the Marketing Team', desc: 'Doctors, packages, promotions, articles and banners are edited by your own team, with an approval step so medical content is reviewed before it goes live.' },
    { icon: 'ti-users', title: 'Patient CRM & Follow-up', desc: 'Leads from forms, LINE and calls in one list, with follow-up reminders for check-up results, vaccine schedules and annual packages.' },
    { icon: 'ti-chart-bar', title: 'Dashboards & Analytics', desc: 'Bookings by channel, centre and doctor, package sales, no-show rates and campaign results, so the team can see what brings patients in.' },
  ] : [
    { icon: 'ti-plug-connected', title: 'เชื่อมระบบ HIS', desc: 'เชื่อมนัดหมาย การลงทะเบียน และผลตรวจเข้ากับ HIS ที่ใช้อยู่ ผ่าน API, HL7 หรือ FHIR หรือทำ Middleware ที่ปลอดภัยในกรณีที่ HIS ไม่มี API' },
    { icon: 'ti-video', title: 'Telemedicine', desc: 'ปรึกษาแพทย์ผ่านวิดีโอ มีห้องรอ ระบบขอความยินยอมออนไลน์ ใบสั่งยาอิเล็กทรอนิกส์ส่งต่อห้องยา และจัดส่งยาถึงบ้าน บันทึกกลับเข้าเวชระเบียน' },
    { icon: 'ti-file-invoice', title: 'ชำระเงิน ประกัน และเคลม', desc: 'ชำระเงินออนไลน์ ตรวจสิทธิ์ประกันและบริษัทคู่สัญญาก่อนมา และเตรียมข้อมูลเบิกจ่าย สปสช. ประกันสังคม และกรมบัญชีกลาง ให้ถูกต้อง ลดเคลมตีกลับ' },
    { icon: 'ti-layout-dashboard', title: 'CMS ให้ทีมการตลาด', desc: 'แก้ข้อมูลแพทย์ แพ็กเกจ โปรโมชัน บทความ และแบนเนอร์ได้เอง มีขั้นตอนอนุมัติ ให้เนื้อหาทางการแพทย์ผ่านการตรวจก่อนขึ้นเว็บ' },
    { icon: 'ti-users', title: 'CRM และติดตามคนไข้', desc: 'รวม Lead จากฟอร์ม LINE และโทรศัพท์ไว้ในรายการเดียว พร้อมเตือนติดตามผลตรวจ นัดวัคซีน และแพ็กเกจรายปี' },
    { icon: 'ti-chart-bar', title: 'Dashboard และ Analytics', desc: 'ดูยอดนัดแยกตามช่องทาง ศูนย์ และแพทย์ ยอดขายแพ็กเกจ อัตราไม่มาตามนัด และผลแคมเปญ ทีมจะรู้ว่าคนไข้มาจากไหน' },
  ]

  const journey = isEN ? [
    { icon: 'ti-search', title: 'Search', desc: 'Finds a symptom article or centre page on Google' },
    { icon: 'ti-stethoscope', title: 'Choose', desc: 'Compares doctors, schedules and package prices' },
    { icon: 'ti-calendar-check', title: 'Book', desc: 'Picks a slot and confirms with a LINE log-in' },
    { icon: 'ti-credit-card', title: 'Pay', desc: 'Pays a deposit or package, or checks insurance' },
    { icon: 'ti-building-hospital', title: 'Visit', desc: 'Checks in with a QR code; data is already in the HIS' },
    { icon: 'ti-message-heart', title: 'Follow up', desc: 'Gets results, medicine and the next reminder in LINE' },
  ] : [
    { icon: 'ti-search', title: 'ค้นหา', desc: 'เจอบทความอาการหรือหน้าศูนย์จาก Google' },
    { icon: 'ti-stethoscope', title: 'เลือก', desc: 'เทียบแพทย์ ตารางออกตรวจ และราคาแพ็กเกจ' },
    { icon: 'ti-calendar-check', title: 'นัดหมาย', desc: 'เลือกเวลาและยืนยันด้วย LINE Login' },
    { icon: 'ti-credit-card', title: 'ชำระเงิน', desc: 'จ่ายมัดจำหรือแพ็กเกจ หรือตรวจสิทธิ์ประกัน' },
    { icon: 'ti-building-hospital', title: 'มาโรงพยาบาล', desc: 'เช็กอินด้วย QR ข้อมูลอยู่ใน HIS แล้ว' },
    { icon: 'ti-message-heart', title: 'ติดตามผล', desc: 'รับผลตรวจ ยา และนัดครั้งต่อไปทาง LINE' },
  ]

  const modules = isEN ? [
    'Doctor directory & schedules', 'Appointment booking & queue', 'Centres & treatments', 'Health packages & e-voucher',
    'Online payment (card / PromptPay)', 'Insurance & corporate check', 'Telemedicine & e-prescription', 'Patient portal & lab results',
    'LINE OA & notifications', 'International patient centre', 'Health articles & SEO', 'Careers & doctor recruitment',
    'Patient CRM', 'Marketing CMS with approval', 'Reports & dashboards', 'AI chatbot for triage questions',
  ] : [
    'ข้อมูลแพทย์และตารางออกตรวจ', 'นัดหมายและคิวออนไลน์', 'ศูนย์การแพทย์และการรักษา', 'แพ็กเกจและ E-Voucher',
    'ชำระเงินออนไลน์ (บัตร / PromptPay)', 'ตรวจสิทธิ์ประกันและคู่สัญญา', 'Telemedicine และใบสั่งยาออนไลน์', 'Patient Portal และผลแล็บ',
    'LINE OA และการแจ้งเตือน', 'ศูนย์ผู้ป่วยต่างชาติ', 'บทความสุขภาพและ SEO', 'ร่วมงานและรับสมัครแพทย์',
    'CRM คนไข้', 'CMS การตลาดพร้อมขั้นตอนอนุมัติ', 'รายงานและ Dashboard', 'AI Chatbot ตอบคำถามเบื้องต้น',
  ]

  const trust: Item[] = isEN ? [
    { icon: 'ti-shield-lock', title: 'PDPA for Health Data', desc: 'Health data is sensitive personal data under the PDPA, so it needs explicit consent. We build consent records, a privacy notice for each purpose, data-subject request handling and retention rules into the system.' },
    { icon: 'ti-lock', title: 'Security by Design', desc: 'Encryption in transit and at rest, role-based access, audit logs of who viewed which record, regular backups, and penetration testing before launch, following ISO/IEC 27001 practice.' },
    { icon: 'ti-cookie', title: 'Cookie Consent That Works', desc: 'Analytics and advertising tags only fire after consent. Pages that show health information never send personal data to ad platforms.' },
    { icon: 'ti-certificate', title: 'Accreditation & Advertising Rules', desc: 'JCI and HA accreditations shown with the real certificate. Promotion and package wording is prepared so it can be submitted for approval under the Department of Health Service Support advertising rules.' },
    { icon: 'ti-file-certificate', title: 'Medical Content Review', desc: 'Every article and centre page has a named reviewing doctor, a review date and a medical disclaimer, which also helps search engines judge the page as trustworthy health content.' },
    { icon: 'ti-accessible', title: 'Accessible to Every Patient', desc: 'Large text, strong contrast, screen-reader support and simple forms, tested with older patients and on low-end phones, following WCAG 2.2 AA.' },
  ] : [
    { icon: 'ti-shield-lock', title: 'PDPA สำหรับข้อมูลสุขภาพ', desc: 'ข้อมูลสุขภาพเป็นข้อมูลอ่อนไหวตาม PDPA ต้องได้รับความยินยอมโดยชัดแจ้ง เราวางระบบบันทึกความยินยอม ประกาศความเป็นส่วนตัวแยกตามวัตถุประสงค์ ช่องทางใช้สิทธิของเจ้าของข้อมูล และระยะเวลาเก็บข้อมูลไว้ในระบบ' },
    { icon: 'ti-lock', title: 'ความปลอดภัยตั้งแต่การออกแบบ', desc: 'เข้ารหัสทั้งระหว่างส่งและขณะจัดเก็บ กำหนดสิทธิ์ตามบทบาท มี Audit Log ว่าใครเปิดดูข้อมูลใคร สำรองข้อมูลสม่ำเสมอ และทำ Penetration Test ก่อนเปิดใช้งาน ตามแนวทาง ISO/IEC 27001' },
    { icon: 'ti-cookie', title: 'Cookie Consent ที่ใช้งานได้จริง', desc: 'แท็ก Analytics และโฆษณาทำงานหลังผู้ใช้ยินยอมเท่านั้น หน้าที่แสดงข้อมูลสุขภาพไม่ส่งข้อมูลส่วนบุคคลไปยังแพลตฟอร์มโฆษณา' },
    { icon: 'ti-certificate', title: 'มาตรฐานและกฎการโฆษณา', desc: 'แสดงการรับรอง JCI และ HA พร้อมใบรับรองจริง ข้อความโปรโมชันและแพ็กเกจเตรียมให้พร้อมยื่นขออนุญาตโฆษณาสถานพยาบาลกับกรมสนับสนุนบริการสุขภาพ (สบส.)' },
    { icon: 'ti-file-certificate', title: 'ตรวจทานเนื้อหาทางการแพทย์', desc: 'ทุกบทความและหน้าศูนย์มีชื่อแพทย์ผู้ตรวจทาน วันที่ตรวจทาน และข้อความปฏิเสธความรับผิดทางการแพทย์ ช่วยให้ Search Engine มองว่าเป็นเนื้อหาสุขภาพที่น่าเชื่อถือด้วย' },
    { icon: 'ti-accessible', title: 'ใช้งานได้กับคนไข้ทุกวัย', desc: 'ตัวอักษรใหญ่ สีตัดกันชัด รองรับโปรแกรมอ่านหน้าจอ ฟอร์มสั้นและง่าย ทดสอบกับผู้สูงอายุและมือถือรุ่นประหยัด ตามมาตรฐาน WCAG 2.2 AA' },
  ]

  const compareRows = isEN ? [
    ['Booking', 'A form that emails the call centre', 'Live slots from the doctor schedule, confirmed in LINE'],
    ['Doctor data', 'Typed into pages by hand, often out of date', 'Synced from the HIS or edited once in the CMS'],
    ['Packages', 'PDF or image, call to buy', 'Buy and pay online, e-voucher at the counter'],
    ['HIS link', 'None, staff re-key everything', 'API, HL7/FHIR or secure middleware'],
    ['PDPA', 'One generic privacy page', 'Consent per purpose, audit logs, request handling'],
    ['Speed on mobile', 'Heavy theme and sliders', 'Core Web Vitals in the green, tested on real phones'],
    ['Languages', 'Machine-translated English', 'Written TH/EN plus languages of your target patients'],
    ['Ownership', 'Locked to a theme or vendor', 'You own the code, the data and the hosting account'],
  ] : [
    ['การนัดหมาย', 'ฟอร์มส่งอีเมลให้ Call Center โทรกลับ', 'เลือกเวลาว่างจากตารางแพทย์จริง ยืนยันผ่าน LINE'],
    ['ข้อมูลแพทย์', 'พิมพ์ลงหน้าเว็บเอง มักไม่อัปเดต', 'ซิงก์จาก HIS หรือแก้ครั้งเดียวใน CMS'],
    ['แพ็กเกจ', 'เป็นไฟล์ PDF หรือรูป ต้องโทรซื้อ', 'ซื้อและจ่ายบนเว็บ ได้ E-Voucher'],
    ['การเชื่อม HIS', 'ไม่มี เจ้าหน้าที่คีย์ซ้ำ', 'API, HL7/FHIR หรือ Middleware ที่ปลอดภัย'],
    ['PDPA', 'มีหน้านโยบายทั่วไปหน้าเดียว', 'ความยินยอมแยกวัตถุประสงค์ Audit Log ระบบรับคำร้อง'],
    ['ความเร็วบนมือถือ', 'Theme หนัก สไลด์เยอะ', 'Core Web Vitals ผ่านเกณฑ์ ทดสอบบนมือถือจริง'],
    ['ภาษา', 'อังกฤษแปลด้วยเครื่อง', 'เขียนไทย/อังกฤษ และภาษาของกลุ่มคนไข้เป้าหมาย'],
    ['ความเป็นเจ้าของ', 'ผูกติด Theme หรือผู้ให้บริการ', 'โรงพยาบาลเป็นเจ้าของโค้ด ข้อมูล และบัญชี Hosting'],
  ]

  const guide = isEN ? [
    { title: 'Start from the patient journey, not the page list', desc: 'Ask the vendor to walk through how a patient finds a doctor and books. If the plan starts with a sitemap of 40 pages, booking will be an afterthought.' },
    { title: 'Check how it connects to your HIS', desc: 'Get a clear answer on API, HL7/FHIR or middleware, who maintains the link, and what happens when the HIS is down.' },
    { title: 'Ask how health data is protected', desc: 'Where the data is hosted, who can see it, how consent is stored, and whether logs record each access. Vague answers are a warning sign.' },
    { title: 'Make sure your team can update it', desc: 'Doctors, schedules and promotions change every week. The CMS should let marketing make those changes without a ticket to the developer.' },
    { title: 'Measure speed and search, not only looks', desc: 'Ask for Core Web Vitals targets, structured data for doctors and the hospital, and a plan to keep rankings when moving from the old site.' },
    { title: 'Own the code and the data', desc: 'The contract should give the hospital the source code, the database and the hosting account, so you can change vendor without rebuilding.' },
  ] : [
    { title: 'เริ่มจากเส้นทางของคนไข้ ไม่ใช่รายการหน้าเว็บ', desc: 'ให้ผู้พัฒนาเล่าว่าคนไข้จะหาแพทย์และนัดหมายอย่างไร ถ้าแผนเริ่มจากผังเว็บ 40 หน้า ระบบนัดหมายมักถูกคิดทีหลัง' },
    { title: 'ถามให้ชัดว่าเชื่อม HIS อย่างไร', desc: 'ผ่าน API, HL7/FHIR หรือ Middleware ใครดูแลการเชื่อมต่อ และถ้า HIS ล่ม หน้าเว็บจะทำงานอย่างไร' },
    { title: 'ถามว่าข้อมูลสุขภาพถูกปกป้องอย่างไร', desc: 'เก็บข้อมูลที่ไหน ใครเห็นได้บ้าง เก็บความยินยอมอย่างไร และมี Log ทุกครั้งที่มีคนเปิดดูหรือไม่ ถ้าคำตอบไม่ชัดคือสัญญาณเตือน' },
    { title: 'ทีมต้องแก้เนื้อหาเองได้', desc: 'แพทย์ ตารางออกตรวจ และโปรโมชันเปลี่ยนทุกสัปดาห์ CMS ควรให้ทีมการตลาดแก้เองได้ ไม่ต้องเปิดงานให้โปรแกรมเมอร์' },
    { title: 'วัดผลที่ความเร็วและการค้นหา ไม่ใช่แค่หน้าตา', desc: 'ขอเป้าหมาย Core Web Vitals, Structured Data สำหรับแพทย์และโรงพยาบาล และแผนรักษาอันดับ Google ตอนย้ายจากเว็บเดิม' },
    { title: 'เป็นเจ้าของโค้ดและข้อมูล', desc: 'สัญญาควรให้โรงพยาบาลได้ Source Code ฐานข้อมูล และบัญชี Hosting เพื่อเปลี่ยนผู้ดูแลได้โดยไม่ต้องสร้างใหม่' },
  ]

  const approachSteps = isEN ? [
    { no: '01', title: 'Discovery', desc: 'Interviews with patients, front desk, marketing and IT; review of the current site and HIS' },
    { no: '02', title: 'Journey & IA', desc: 'Patient journeys, sitemap, content plan per centre and integration map' },
    { no: '03', title: 'Design', desc: 'Prototype tested with real patients, including older users, on mobile first' },
    { no: '04', title: 'Build & Integrate', desc: 'Website, booking, payment and HIS links in two-week sprints you can click through' },
    { no: '05', title: 'Test & Launch', desc: 'Security test, PDPA review, data migration, redirects and staff training' },
    { no: '06', title: 'Care & Growth', desc: 'Monitoring, updates, SEO and conversion improvements month by month' },
  ] : [
    { no: '01', title: 'ทำความเข้าใจ', desc: 'คุยกับคนไข้ เคาน์เตอร์ ทีมการตลาด และ IT ดูเว็บเดิมและระบบ HIS' },
    { no: '02', title: 'วางเส้นทางและโครงสร้าง', desc: 'Patient Journey ผังเว็บ แผนเนื้อหาแต่ละศูนย์ และแผนการเชื่อมระบบ' },
    { no: '03', title: 'ออกแบบ', desc: 'ทำ Prototype ทดสอบกับคนไข้จริงรวมถึงผู้สูงอายุ เน้นมือถือก่อน' },
    { no: '04', title: 'พัฒนาและเชื่อมระบบ', desc: 'เว็บ นัดหมาย ชำระเงิน และเชื่อม HIS ทีละสปรินต์ 2 สัปดาห์ กดดูได้จริง' },
    { no: '05', title: 'ทดสอบและเปิดใช้งาน', desc: 'ทดสอบความปลอดภัย ตรวจ PDPA ย้ายข้อมูล ทำ Redirect และอบรมทีม' },
    { no: '06', title: 'ดูแลและเติบโต', desc: 'Monitoring อัปเดต และปรับ SEO กับ Conversion ทุกเดือน' },
  ]

  const faqs = isEN ? [
    { q: 'Can you connect the website to our existing HIS?', a: 'Usually, yes. Most HIS products used in Thai hospitals offer an API, HL7 or FHIR interface. If yours does not, we build a secure middleware layer that exchanges only the data the website needs, such as doctor schedules, free slots and booking records. We agree the scope with your IT team and the HIS vendor before building.' },
    { q: 'Do you build an HIS?', a: 'Our focus is the patient-facing side and the systems around it: website, booking, portal, telemedicine, CRM and dashboards. We connect these to the HIS you already have rather than replacing it, which keeps the project shorter and the risk lower.' },
    { q: 'How do you handle PDPA for health data?', a: 'Health data is sensitive data, so we collect explicit consent per purpose, keep a consent record, limit who can see which data, log every access, encrypt data, and set retention periods. We work with your DPO on the privacy notice and the process for data-subject requests.' },
    { q: 'Can patients book with a specific doctor and time?', a: 'Yes. The booking reads the doctor schedule from the HIS or from the CMS, shows only free slots, and writes the booking back. Patients get a confirmation and a reminder through LINE or SMS, and can reschedule or cancel themselves.' },
    { q: 'Can we sell health packages online?', a: 'Yes. Packages have their own pages with inclusions, conditions and prices. Patients pay by card or PromptPay and receive an e-voucher. The finance team sees each sale in the back office and in reports.' },
    { q: 'Do you support telemedicine?', a: 'Yes. We build or integrate a video consultation with a waiting room, consent, an e-prescription sent to the pharmacy, and delivery tracking, and record the visit back to the patient’s record.' },
    { q: 'Will our marketing team be able to update the site?', a: 'Yes. The CMS covers doctors, centres, packages, promotions, articles and banners. Medical content can go through an approval step so a doctor reviews it before it is published.' },
    { q: 'How long does a hospital website take?', a: 'A clinic or small hospital website with booking typically takes 8 to 12 weeks. A multi-centre hospital with HIS integration, payment, a patient portal and several languages typically takes 4 to 6 months, often launched in phases.' },
    { q: 'How much does it cost?', a: 'It depends on the number of centres and languages, the integrations, and whether telemedicine and a patient portal are included. After a short discovery call we send a fixed-scope proposal with a price per phase.' },
    { q: 'Can you migrate our old website without losing Google rankings?', a: 'Yes. We map every old URL to its new page, keep redirects, carry over content that ranks, add structured data for the hospital and doctors, and watch Search Console closely for the first weeks after launch.' },
  ] : [
    { q: 'เชื่อมเว็บไซต์กับระบบ HIS ที่ใช้อยู่ได้ไหม?', a: 'ส่วนใหญ่ได้ HIS ที่โรงพยาบาลในไทยใช้มักมี API, HL7 หรือ FHIR ถ้าระบบของคุณไม่มี เราทำ Middleware ที่ปลอดภัย แลกเปลี่ยนเฉพาะข้อมูลที่เว็บต้องใช้ เช่น ตารางแพทย์ ช่วงเวลาว่าง และข้อมูลนัดหมาย เราตกลงขอบเขตกับทีม IT และผู้ให้บริการ HIS ก่อนเริ่มพัฒนา' },
    { q: 'Haliviq ทำระบบ HIS ด้วยไหม?', a: 'เราเน้นฝั่งคนไข้และระบบรอบๆ ได้แก่ เว็บไซต์ นัดหมาย Patient Portal Telemedicine CRM และ Dashboard แล้วเชื่อมกับ HIS ที่มีอยู่แทนการเปลี่ยนระบบ ทำให้โปรเจกต์สั้นลงและความเสี่ยงน้อยลง' },
    { q: 'ดูแลเรื่อง PDPA ของข้อมูลสุขภาพอย่างไร?', a: 'ข้อมูลสุขภาพเป็นข้อมูลอ่อนไหว เราขอความยินยอมโดยชัดแจ้งแยกตามวัตถุประสงค์ เก็บบันทึกความยินยอม จำกัดสิทธิ์ว่าใครเห็นข้อมูลใด บันทึก Log ทุกการเข้าถึง เข้ารหัสข้อมูล และกำหนดระยะเวลาเก็บ ทำงานร่วมกับ DPO ของโรงพยาบาลเรื่องประกาศความเป็นส่วนตัวและขั้นตอนรับคำร้อง' },
    { q: 'คนไข้เลือกนัดแพทย์และเวลาที่ต้องการได้ไหม?', a: 'ได้ ระบบอ่านตารางแพทย์จาก HIS หรือจาก CMS แสดงเฉพาะเวลาที่ว่าง แล้วบันทึกนัดกลับเข้าระบบ คนไข้ได้ข้อความยืนยันและแจ้งเตือนทาง LINE หรือ SMS และเลื่อนหรือยกเลิกนัดเองได้' },
    { q: 'ขายแพ็กเกจตรวจสุขภาพออนไลน์ได้ไหม?', a: 'ได้ แต่ละแพ็กเกจมีหน้าของตัวเอง แสดงรายการตรวจ เงื่อนไข และราคา จ่ายด้วยบัตรหรือ PromptPay แล้วได้ E-Voucher ฝ่ายการเงินเห็นยอดขายทุกรายการในหลังบ้านและรายงาน' },
    { q: 'รองรับ Telemedicine ไหม?', a: 'รองรับ เราสร้างหรือเชื่อมระบบปรึกษาแพทย์ทางวิดีโอ มีห้องรอ ระบบขอความยินยอม ใบสั่งยาออนไลน์ส่งต่อห้องยา และติดตามการจัดส่งยา แล้วบันทึกการรักษากลับเข้าเวชระเบียน' },
    { q: 'ทีมการตลาดแก้ไขเว็บเองได้ไหม?', a: 'ได้ CMS ครอบคลุมข้อมูลแพทย์ ศูนย์ แพ็กเกจ โปรโมชัน บทความ และแบนเนอร์ เนื้อหาทางการแพทย์ตั้งให้ผ่านขั้นตอนอนุมัติ ให้แพทย์ตรวจทานก่อนเผยแพร่ได้' },
    { q: 'ทำเว็บไซต์โรงพยาบาลใช้เวลานานแค่ไหน?', a: 'เว็บคลินิกหรือโรงพยาบาลขนาดเล็กพร้อมระบบนัดหมาย โดยทั่วไปใช้ 8 ถึง 12 สัปดาห์ โรงพยาบาลหลายศูนย์ที่ต้องเชื่อม HIS ชำระเงิน Patient Portal และหลายภาษา โดยทั่วไปใช้ 4 ถึง 6 เดือน และมักเปิดใช้งานเป็นระยะ' },
    { q: 'ค่าใช้จ่ายประมาณเท่าไหร่?', a: 'ขึ้นอยู่กับจำนวนศูนย์และภาษา ระบบที่ต้องเชื่อม และต้องการ Telemedicine หรือ Patient Portal หรือไม่ หลังคุยทำความเข้าใจโจทย์สั้นๆ เราส่งใบเสนอราคาที่กำหนดขอบเขตชัดเจนและราคาแยกตามระยะ' },
    { q: 'ย้ายจากเว็บเดิมโดยไม่เสียอันดับ Google ได้ไหม?', a: 'ได้ เราจับคู่ URL เดิมกับหน้าใหม่ทุกหน้า ทำ Redirect ย้ายเนื้อหาที่ติดอันดับ เพิ่ม Structured Data ของโรงพยาบาลและแพทย์ และเฝ้าดู Search Console ใกล้ชิดในช่วงสัปดาห์แรกหลังเปิด' },
  ]

  const heroSlot = (
    <div className="relative pb-10 pr-6">
      <div className="theme-dark rounded-2xl overflow-hidden" style={{ background: '#141329', border: '1px solid rgba(123,110,246,0.35)', boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}>
        <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgb(var(--fg) / 0.08)' }}>
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#F87171' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#FBBF24' }} />
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#34D399' }} />
          <span className="ml-3 flex-1 rounded-md px-3 py-1 text-[11px]" style={{ background: 'rgb(var(--fg) / 0.06)', color: 'rgb(var(--fg) / 0.7)' }}>yourhospital.co.th/{isEN ? 'book' : 'นัดหมาย'}</span>
        </div>
        <div className="p-4 grid gap-3">
          <div className="flex items-center gap-3 rounded-xl p-3" style={{ background: '#1B1A33', border: '1px solid rgb(var(--fg) / 0.08)' }}>
            <div className="w-11 h-11 rounded-full flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg,#53C3D7,#7B6EF6)' }}>
              <i className="ti ti-stethoscope" style={{ fontSize: 20, color: '#fff' }} aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div style={{ fontSize: 12, color: 'rgb(var(--fg) / 0.92)', fontWeight: 600 }}>{L('อายุรแพทย์โรคหัวใจ', 'Cardiologist')}</div>
              <div style={{ fontSize: 10, color: 'rgb(var(--fg) / 0.6)' }}>{L('ศูนย์หัวใจ · ไทย / English', 'Heart Centre · Thai / English')}</div>
            </div>
            <span className="rounded-full px-2 py-0.5" style={{ fontSize: 9, background: 'rgba(197,242,108,0.15)', color: 'var(--lime)' }}>{L('ว่างวันนี้', 'Free today')}</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {['09:00', '10:30', '13:00', '15:30'].map((tm, i) => (
              <div key={tm} className="rounded-lg text-center py-2 hs-card" style={{ fontSize: 11, animationDelay: `${i * 0.9}s`, background: i === 1 ? 'linear-gradient(135deg,var(--purple),var(--purple-dark))' : '#1B1A33', color: i === 1 ? '#fff' : 'rgb(var(--fg) / 0.8)', border: '1px solid rgb(var(--fg) / 0.08)' }}>{tm}</div>
            ))}
          </div>
          <div className="rounded-xl px-3.5 py-3" style={{ background: '#1B1A33', border: '1px solid rgb(var(--fg) / 0.08)' }}>
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5" style={{ fontSize: 11, color: 'rgb(var(--fg) / 0.85)' }}><i className="ti ti-shield-check" style={{ fontSize: 14, color: 'var(--accent-2)' }} aria-hidden="true" />{L('ยินยอมตาม PDPA', 'PDPA consent')}</span>
              <span style={{ fontSize: 10, color: 'var(--lime)' }}>{L('ยืนยันนัด', 'Confirm')}</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgb(var(--fg) / 0.1)' }}><div className="h-full svc-fill" style={{ width: '100%', transformOrigin: 'left', background: 'linear-gradient(90deg,var(--purple),var(--lime))' }} /></div>
          </div>
        </div>
      </div>
      <div className="theme-dark absolute -bottom-2 -right-2 w-[200px] rounded-2xl p-4" style={{ background: '#1B1A33', border: '1px solid rgb(var(--fg) / 0.1)', boxShadow: '0 20px 50px -10px rgba(0,0,0,0.6)' }}>
        <div className="flex items-center gap-2 mb-2">
          <i className="ti ti-brand-line" style={{ fontSize: 18, color: '#06C755' }} aria-hidden="true" />
          <span className="text-[10px] tracking-widest uppercase" style={{ color: 'rgb(var(--fg) / 0.85)' }}>LINE OA</span>
          <span className="ml-auto w-2 h-2 rounded-full svc-ping" style={{ background: 'var(--lime)' }} />
        </div>
        <p style={{ fontSize: 11, lineHeight: 1.5, color: 'rgb(var(--fg) / 0.85)' }}>{L('ยืนยันนัดพรุ่งนี้ 10:30 น. ศูนย์หัวใจ ชั้น 3', 'Booked: tomorrow 10:30, Heart Centre, 3rd floor')}</p>
      </div>
    </div>
  )

  const postHeroSlot = (
    <>
      <section className="relative overflow-hidden" style={{ background: 'var(--bg)' }}>
        <div className="relative max-w-7xl mx-auto px-4 lg:px-10 pb-24 lg:pb-32">
          <div className="rounded-2xl p-8 lg:p-16 mb-16 lg:mb-24" style={{ background: 'rgb(var(--fg) / 0.03)', border: '1px solid rgb(var(--fg) / 0.06)' }}>
            <div className="w-12 h-[3px] rounded-full mb-8" style={{ background: 'linear-gradient(90deg, var(--purple-light), var(--lime))' }} />
            <p className="leading-relaxed" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: 'clamp(1.05rem,1.6vw,1.3rem)', fontWeight: 400, maxWidth: 920 }}>
              {overviewText}
            </p>
          </div>

          <SectionHead
            kicker={L('สำหรับคนไข้', 'For Patients')}
            title={L('สิ่งที่คนไข้ต้องการจากเว็บโรงพยาบาล', 'What patients need from a hospital website')}
            lead={L('ทุกฟีเจอร์ออกแบบให้คนไข้หาข้อมูล ตัดสินใจ และนัดหมายได้เองจากมือถือในไม่กี่นาที', 'Every feature is designed so a patient can find answers, decide and book from a phone in a few minutes.')}
          />
          <div className="card-slider card-slider-3">
            {patientSide.map((c) => <IconCard key={c.title} item={c} />)}
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('สำหรับโรงพยาบาล', 'For the Hospital')}
              title={L('ระบบหลังบ้านที่ทำให้ทีมทำงานง่ายขึ้น', 'Back-office systems that make the team’s work easier')}
              lead={L('เว็บที่ดีต้องช่วยลดงานของเคาน์เตอร์ Call Center และการเงิน ไม่ใช่เพิ่มงาน', 'A good website should take work off the front desk, the call centre and finance, not add to it.')}
            />
            <div className="card-slider card-slider-3">
              {hospitalSide.map((c) => <IconCard key={c.title} item={c} />)}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker="Patient Journey"
              title={L('เส้นทางคนไข้ ตั้งแต่ค้นหาจนติดตามผล', 'The patient journey, from search to follow-up')}
              lead={L('เราออกแบบเว็บจากเส้นทางนี้ แต่ละขั้นมีข้อมูลส่งต่อกันอัตโนมัติ คนไข้ไม่ต้องกรอกซ้ำ', 'We design the site around this journey. Data passes from step to step automatically, so patients never fill in the same thing twice.')}
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {journey.map((j, i) => (
                <div key={j.title} className="rounded-2xl p-5" style={cardStyle}>
                  <div className="flex items-center justify-between mb-4">
                    <i className={`ti ${j.icon}`} style={{ fontSize: 24, color: 'var(--accent)' }} aria-hidden="true" />
                    <span className="font-mono" style={{ fontSize: 12, color: 'rgb(var(--fg) / 0.5)' }}>0{i + 1}</span>
                  </div>
                  <h3 className="mb-1.5" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.1rem' }}>{j.title}</h3>
                  <p className="leading-relaxed" style={{ ...bodyText, fontSize: '0.95rem' }}>{j.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('โมดูล', 'Modules')}
              title={L('เลือกโมดูลตามขนาดโรงพยาบาล', 'Pick the modules that fit your hospital')}
              lead={L('คลินิกเริ่มจากไม่กี่โมดูลได้ แล้วเพิ่มเมื่อโตขึ้น โรงพยาบาลใหญ่เปิดใช้ทีละระยะได้', 'A clinic can start with a few modules and add more as it grows. A large hospital can roll them out in phases.')}
            />
            <div className="flex flex-wrap gap-3">
              {modules.map((m) => (
                <span key={m} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-base" style={{ ...cardStyle, color: 'rgb(var(--fg) / 0.85)', fontWeight: 400 }}>
                  <i className="ti ti-circle-check" style={{ fontSize: 16, color: 'var(--accent-2)' }} aria-hidden="true" />
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('ความปลอดภัยและความน่าเชื่อถือ', 'Security & Trust')}
              title={L('ข้อมูลสุขภาพต้องปลอดภัยตั้งแต่วันแรก', 'Health data has to be safe from day one')}
              lead={L('โรงพยาบาลถือข้อมูลที่อ่อนไหวที่สุดของคนไข้ เราจึงวางเรื่องนี้ไว้ในการออกแบบ ไม่ได้มาเติมทีหลัง', 'Hospitals hold patients’ most sensitive data, so we design for it from the start instead of adding it later.')}
            />
            <div className="card-slider card-slider-3">
              {trust.map((c) => <IconCard key={c.title} item={c} />)}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('เปรียบเทียบ', 'Comparison')}
              title={L('เว็บโรงพยาบาลทั่วไป กับเว็บที่ Haliviq ทำ', 'A typical hospital site vs. what we build')}
            />
            <div className="rounded-[24px] overflow-hidden" role="table" style={{ background: 'var(--card)', border: '1px solid var(--line)' }}>
              <div role="row" className="grid grid-cols-2 md:grid-cols-[1fr_1.3fr_1.3fr] gap-x-5 px-5 md:px-7 py-4" style={{ background: 'var(--bg-1)', fontWeight: 600 }}>
                <span role="columnheader" className="sr-only md:not-sr-only" style={{ color: 'var(--heading)' }}>{L('หัวข้อ', 'Topic')}</span>
                <span role="columnheader" style={{ color: 'rgb(var(--fg) / 0.75)' }}>{L('เว็บทั่วไป', 'Typical site')}</span>
                <span role="columnheader" style={{ color: 'var(--accent)' }}>Haliviq</span>
              </div>
              {compareRows.map(([topic, typical, ours]) => (
                <div key={topic} role="row" className="grid grid-cols-2 md:grid-cols-[1fr_1.3fr_1.3fr] gap-x-5 gap-y-2 px-5 md:px-7 py-5" style={{ borderTop: '1px solid var(--line)' }}>
                  <span role="rowheader" className="col-span-2 md:col-span-1 flex gap-2.5" style={{ color: 'var(--ink)', fontWeight: 600 }}><ColorIcon {...featureIcon(topic)} />{topic}</span>
                  <span role="cell" style={{ ...bodyText, color: 'rgb(var(--fg) / 0.75)' }}>{typical}</span>
                  <span role="cell" className="flex gap-2.5" style={bodyText}><i className="ti ti-circle-check shrink-0 mt-0.5" style={{ fontSize: 20, color: 'var(--accent)' }} aria-hidden="true" /><span>{ours}</span></span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('คู่มือเลือกผู้พัฒนา', 'Buyer’s Guide')}
              title={L('6 ข้อที่ควรถามก่อนจ้างทำเว็บโรงพยาบาล', '6 questions to ask before hiring a hospital web team')}
              lead={L('ใช้ได้ไม่ว่าคุณจะเลือกเราหรือไม่ก็ตาม', 'Useful whether you choose us or not.')}
            />
            <div className="card-slider">
              {guide.map((g, i) => (
                <div key={g.title} className="p-7 rounded-2xl flex gap-5" style={cardStyle}>
                  <span className="font-mono shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: 'rgba(123,110,246,0.15)', color: 'var(--accent)', fontWeight: 600 }}>{i + 1}</span>
                  <div>
                    <h3 className="mb-2" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.15rem' }}>{g.title}</h3>
                    <p className="leading-relaxed" style={bodyText}>{g.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <SectionHead
              kicker={L('วิธีการทำงาน', 'How We Work')}
              title={L('ขั้นตอนการทำงาน', 'Our Approach')}
              lead={L('ทดสอบกับคนไข้และทีมโรงพยาบาลจริงในทุกขั้น ไม่ใช่รอดูตอนเปิดเว็บ', 'Tested with real patients and hospital staff at every step, not only at launch.')}
            />
            <div className="relative">
              <div className="hidden lg:block absolute left-0 right-0" style={{ top: 32, height: 1, background: 'linear-gradient(90deg, rgba(123,110,246,0.5), rgba(83,195,215,0.5))' }} />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-14">
                {approachSteps.map((s) => (
                  <div key={s.no} className="relative">
                    <div className="relative z-10 w-16 h-16 rounded-full flex items-center justify-center mb-6 font-mono" style={{ background: 'linear-gradient(135deg, var(--purple) 0%, var(--purple-dark) 100%)', boxShadow: '0 8px 24px -8px rgba(123,110,246,0.6)', color: '#fff', fontSize: '1.05rem', fontWeight: 600 }}>
                      {s.no}
                    </div>
                    <h3 className="mb-2" style={{ color: 'var(--heading)', fontWeight: 600, fontSize: '1.2rem' }}>{s.title}</h3>
                    <p className="leading-relaxed" style={{ ...bodyText, fontSize: '1rem' }}>{s.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-16 lg:mt-24">
            <FAQ embedded lang={params.lang} h2={L('คำถามที่พบบ่อย', 'FAQ')} subtitle={L('คำตอบตรงๆ เรื่องการทำเว็บไซต์และระบบโรงพยาบาล', 'Straight answers about hospital websites and systems.')} items={faqs} />
          </div>

          <div className="mt-16 flex flex-wrap gap-3">
            {[
              { label: L('อุตสาหกรรมสุขภาพ', 'Healthcare Industry'), href: '/industries/healthcare' },
              { label: 'PDPA Compliance', href: '/services/pdpa-compliance' },
              { label: 'LINE Mini Apps', href: '/services/line-mini-apps' },
              { label: 'SEO / AEO / GEO', href: '/services/seo-aeo-geo' },
            ].map((r) => (
              <Link key={r.href} href={`${prefix}${r.href}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl transition-opacity hover:opacity-80" style={{ ...cardStyle, color: 'rgb(var(--fg) / 0.85)' }}>
                {r.label}
                <i className="ti ti-arrow-up-right" style={{ fontSize: 15, color: 'var(--accent)' }} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-final theme-dark relative overflow-hidden" style={{ background: 'var(--bg)' }}>
        <div className="absolute left-0 right-0 bottom-0 pointer-events-none" style={{ height: 260, background: 'radial-gradient(ellipse 70% 100% at 50% 100%, rgba(123,110,246,0.35) 0%, rgba(83,195,215,0.08) 45%, transparent 75%)' }} />
        <div className="relative max-w-7xl mx-auto px-4 lg:px-10 py-28 lg:py-36">
          <h2 className="t-display mb-5" style={{ color: 'var(--heading)', fontSize: 'clamp(2.25rem,5vw,3.8rem)', lineHeight: 1.25 }}>
            {L('อยากให้คนไข้นัดหมายได้เองภายในนาทีเดียว?', 'Want patients booking on their own in a minute?')}
          </h2>
          <p className="mb-10" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.2rem', fontWeight: 400, maxWidth: 720 }}>
            {L('เล่าให้เราฟังว่าโรงพยาบาลมีกี่ศูนย์ ใช้ HIS ระบบไหน และกลุ่มคนไข้หลักคือใคร เราจะส่งข้อเสนอพร้อมขอบเขตงานและราคาแยกตามระยะ', 'Tell us how many centres you run, which HIS you use and who your main patients are. We will send a proposal with a clear scope and a price per phase.')}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href={`${prefix}/contact`} className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-opacity hover:opacity-90" style={{ background: 'linear-gradient(135deg, var(--purple) 0%, var(--purple-dark) 100%)', color: '#fff', fontWeight: 500 }}>
              {L('ขอคำปรึกษาฟรี', 'Book a Free Consultation')}
              <i className="ti ti-arrow-right" style={{ fontSize: 17 }} aria-hidden="true" />
            </Link>
            <a href="mailto:info@haliviq.com" style={{ color: 'rgb(var(--fg) / 0.85)', fontSize: '1.1rem', fontWeight: 400 }}>info@haliviq.com</a>
          </div>
        </div>
      </section>
    </>
  )

  return (
    <ServiceLayout demo="hospital-website" pricing={["webai", "web"]}
      lang={params.lang as Lang}
      badge={L('Healthcare / เว็บไซต์โรงพยาบาล', 'Healthcare / Hospital Websites')}
      title={L('เว็บไซต์โรงพยาบาล', 'Hospital Websites')}
      subtitle={L('ที่คนไข้นัดหมายได้เอง', 'Patients Can Book Themselves')}
      heroDesc={L('เราออกแบบและพัฒนาเว็บไซต์โรงพยาบาลและคลินิก ตั้งแต่ค้นหาแพทย์ นัดหมาย ซื้อแพ็กเกจ ไปจนถึง Telemedicine และ Patient Portal เชื่อมกับระบบที่โรงพยาบาลใช้อยู่ และดูแลข้อมูลสุขภาพตาม PDPA', 'We design and build hospital and clinic websites covering doctor search, booking, package sales, telemedicine and a patient portal, connected to the systems you already run and built for PDPA health data.')}
      heroBullets={heroBullets}
      heroDark heroMotion heroSlot={heroSlot} heroShowSecondaryCta={false}
      heroCtaLabel={L('ขอคำปรึกษาฟรี', 'Get a Free Consultation')}
      postHeroSlot={postHeroSlot}
    />
  )
}
