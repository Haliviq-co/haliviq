// Picks a coloured icon from the words in a feature line (Thai or English). First match wins, so keep specific rules on top.
const AI = 'linear-gradient(135deg,#4C7DF0 10%,#8B5CF6 38%,#EC5C8D 62%,#F5B02E 90%)'
const PURPLE = 'linear-gradient(135deg,#5A4ED4,#9A7CF8)'
const BLUE = 'linear-gradient(135deg,#1F6FEB,#4FB3F6)'
const TEAL = 'linear-gradient(135deg,#0E8FA8,#3CC8C8)'
const GREEN = 'linear-gradient(135deg,#128A4F,#3CC47C)'
const RED = 'linear-gradient(135deg,#DC3B45,#F4776B)'
const ORANGE = 'linear-gradient(135deg,#E06B12,#F7A93B)'
const PINK = 'linear-gradient(135deg,#C93A86,#F07CB4)'
const LINE = 'linear-gradient(135deg,#06B34C,#06C755)'

const RULES: [RegExp, string, string][] = [
  [/^(ราคาเริ่มต้น|ราคาก่อนลด|จ่ายครั้งแรก|starting price|price before)/i, 'credit-card-filled', GREEN],
  [/^(ระยะเวลา|timeline|minimum term)/i, 'clock-filled', TEAL],
  [/^(ไม่รวมในราคา|not in the price)/i, 'info-circle-filled', ORANGE],
  [/ถ่ายคลิป|video shoots/i, 'camera-filled', PINK],
  [/\bVAT\b|ภาษี|sales tax/i, 'receipt', TEAL],
  [/HIS/, 'database', TEAL],
  [/แพทย์|doctor/i, 'user-filled', TEAL],
  [/^(แพ็กเกจ|packages)$/i, 'discount', PINK],
  [/ความเร็ว|^speed/i, 'bolt', ORANGE],
  [/เจ้าของ|ownership/i, 'shield-check-filled', GREEN],
  [/^ad spend/i, 'speakerphone', PINK],
  [/เว็บจากแบบ|เว็บภาษาอังกฤษ|template site/i, 'device-mobile-filled', PURPLE],
  [/ปุ่ม LINE/i, 'brand-line', LINE],
  [/ไฟล์ครบ|complete files/i, 'file-text', BLUE],
  [/โมดูล|module/i, 'database', TEAL],
  [/คุกกี้|cookie/i, 'shield-check-filled', GREEN],
  [/บอทรับสาย|voice bot|สำเนียง|accent/i, 'microphone', PINK],
  [/โอนสาย|โทรออก|จดข้อมูลผู้โทร|บันทึกสาย|วิเคราะห์สาย|ปุ่มโทร|^call |caller|transfer to a person|outbound/i, 'phone-filled', GREEN],
  [/แชตบอต|แชต AI|chatbot|AI chat|in-app chat|แชตหรือ AI/i, 'message-chatbot', AI],
  [/ChatGPT|\bAI\b|พยากรณ์|forecast|ถามข้อมูลด้วยแชต|ask your data|live data|ข้อมูลจริง/i, 'sparkles', AI],
  [/LINE Mini App|ปุ่ม LINE|เข้า LINE|LINE alerts|ช่องทาง|channels/i, 'brand-line', LINE],
  [/Google Maps|Business Profile|แผนที่|^map /i, 'map-pin-filled', RED],
  [/Google Analytics|แดชบอร์ด|dashboard|รายงาน|report|KPI/i, 'chart-pie-filled', BLUE],
  [/สำรองข้อมูล|backup|คลาวด์|cloud/i, 'cloud-filled', BLUE],
  [/PDPA|ความปลอดภัย|security|privacy|นโยบาย|ช่องโหว่|vulnerab|เจาะระบบ|penetration|\bISO\b|รับมือเหตุ|incident|compliance|สิทธิ์|permission|access control/i, 'shield-check-filled', GREEN],
  [/ชำระเงิน|payment|ใบเสนอราคา|quotes|ประมาณการงบ|budget|บัญชี|accounting/i, 'credit-card-filled', GREEN],
  [/จอง|นัดหมาย|appointment|booking|calendar|ประชุม|meeting|12 เดือน|12 month/i, 'calendar-filled', ORANGE],
  [/ตะกร้า|cart|สั่งซื้อ|ออเดอร์|order|สินค้า|product pages|ขนส่ง|shipping|\bPOS\b|สต็อก|stock/i, 'shopping-cart-filled', ORANGE],
  [/คูปอง|coupon|โปรโมชัน|promotion|แคมเปญ|ของพรีเมียม|merch/i, 'discount', PINK],
  [/เมนู|menu/i, 'tools-kitchen-2', ORANGE],
  [/โฆษณา|^ads |ป้าย|banner/i, 'speakerphone', PINK],
  [/แจ้งเตือน|เฝ้าระวัง|alert|notification|monitor/i, 'bell-filled', ORANGE],
  [/โพสต์|โซเชียล|social|posts made|รูปโปรไฟล์|packaging|บรรจุภัณฑ์/i, 'photo-filled', PINK],
  [/โลโก้|logo|ชุดสี|main colors|brand colours|กราฟิก|graphics|ดีไซน์|design|สโลแกน|slogan|ต้นแบบ|prototype/i, 'palette', PINK],
  [/มือถือ|mobile|iOS|App Store|หน้าจอ|screen|wireframe|แอป|template site|เว็บจาก|เว็บภาษา/i, 'device-mobile-filled', PURPLE],
  [/ภาษา|ไทย|language|Thai/i, 'world', TEAL],
  [/ฟอร์ม|contact form|อีเมล|email|ตอบกลับ|reply/i, 'mail-filled', BLUE],
  [/SEO|คำค้น|keyword|ตรวจ|audit|วิจัย|research|คู่แข่ง|competitor|review of/i, 'zoom-filled', BLUE],
  [/บทความ|article|content|คู่มือ|guide|เอกสาร|document|ไฟล์|files|CMS|นามบัตร|business card|เครื่องเขียน|stationery|เทมเพลต|template|แผน|plan|รายการ/i, 'file-text', BLUE],
  [/ชั่วโมง|hours|ความสำคัญ|priorit|do first/i, 'clock-filled', TEAL],
  [/ลูกค้า|customer|สมาชิก|member|ผู้ใช้|user|ทีม|team|เวิร์กช็อป|workshop|สัมภาษณ์|interview|อบรม|training|ส่งต่อคน|person|ที่ปรึกษา|advisor|คุยสรุป|briefing/i, 'user-filled', TEAL],
  [/ข้อมูล|data|โมดูล|module|หลังบ้าน|back office/i, 'database', TEAL],
  [/เชื่อม|integrat|อัตโนมัติ|automat|CI\/CD|ขยาย|scaling|scal/i, 'bolt', ORANGE],
  [/สาขา|ภูมิภาค|branches|region/i, 'map-pin-filled', RED],
  [/ลิงก์|link/i, 'link', BLUE],
  [/กลยุทธ์|strategy|คำแนะนำ|guidance|ปัญหาและโอกาส|problems and/i, 'bulb-filled', ORANGE],
  [/ทดสอบ|testing|health check|test and/i, 'circle-check-filled', GREEN],
  [/ผู้ช่วย|assistant|ซัพพอร์ต|support/i, 'user-filled', TEAL],
  [/แก้|fix|เครื่องมือ|tool|ปรับ|optimi|tuning/i, 'settings-filled', PURPLE],
]

export function featureIcon(text: string): { icon: string; color: string } {
  const hit = RULES.find(([re]) => re.test(text))
  return hit ? { icon: hit[1], color: hit[2] } : { icon: 'star-filled', color: PURPLE }
}
export const BADGE_COLOR = BLUE

/** Icons for a comparison row. Rows about both phone systems show both logos. */
export const rowIcons = (label: string) =>
  /iOS.*Android/i.test(label) ? [{ icon: 'brand-apple-filled', color: PURPLE }, { icon: 'brand-android', color: GREEN }] : [featureIcon(label)]
