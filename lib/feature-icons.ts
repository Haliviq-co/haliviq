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

// Lines about preparation, exclusions and price factors read differently from features, so they get their own rules first.
const DETAIL: [RegExp, string, string][] = [
  [/^(คน(ที่|ตัดสินใจ|ดูแล|รับ)|ผู้(บริหาร|ประสานงาน|ติดต่อ|รับผิดชอบ|ดูแลระบบ)|ทีม|หัวหน้า|one person|someone|a (decision maker|contact|main contact|team)|executives|department leaders|developers who|people)/i, 'users', TEAL],
  [/การเขียนโค้ด|เขียนโค้ดมาก|^coding|heavy coding|สิทธิ์เข้าโค้ด|source code|access to code|ชุดทดสอบ|automated tests|fixing the code/i, 'code', PURPLE],
  [/นาทีโทรศัพท์|phone minutes|โทรมา|by phone|เบอร์ที่|number to use|สายต่อวัน|calls per day|โทรศัพท์เดิม|phone system|รับสาย|สรุปสาย|call summary|transferred calls|โทรออก|outbound/i, 'phone-filled', GREEN],
  [/ใช้งาน AI|AI usage|AI ตามจริง|\bAI\b/, 'sparkles', AI],
  [/สิทธิ์เข้า|สิทธิ์ดู|สิทธิ์แก้|สิทธิ์เชื่อม|สิทธิ์ผู้ดูแล|access to|editing rights|admin rights|system access/i, 'key', ORANGE],
  [/ค่าโฆษณา|ad spend|โฆษณา|advertising|ประชาสัมพันธ์|outside PR|launch campaigns/i, 'speakerphone', PINK],
  [/ค่าผลิต|ค่าพิมพ์|printing|production such|packaging production/i, 'printer', ORANGE],
  [/ทนาย|lawyer|เครื่องหมายการค้า|trademark|ลิขสิทธิ์|licenses|หนังสืออนุญาต|written permission/i, 'gavel', PURPLE],
  [/รับรอง|certificat|มาตรฐาน|standard/i, 'certificate', TEAL],
  [/24 ชั่วโมง|24-hour|นอกเวลา|out-of-hours|เร่งด่วน|urgency|หยุดได้|downtime|ช่วงเวลา|quiet time|a time when|busiest|ช่วงที่ยุ่ง|peak|ใช้เยอะ|เวลาตอบ|response time|ชั่วโมงพัฒนา|development hours|ความเร่ง/i, 'clock-filled', TEAL],
  [/วันเปิดตัว|launch date|กฎการจอง|booking rules|จองและนัด|booking and app|เตือนนัด/i, 'calendar-filled', ORANGE],
  [/ค่าธรรมเนียม|ชำระเงิน|payment|งบประมาณ|การงบ|budget|ค่าบัญชี|developer fee|ค่าบริการภายนอก|outside service|ค่าจ้าง|recruiting|ค่าอบรม|บิล|bills|ยอดขาย|sales and|sales data|related sales/i, 'credit-card-filled', GREEN],
  [/คลาวด์|cloud|โฮสติ้ง|hosting|โดเมน|domain/i, 'cloud-filled', BLUE],
  [/เซิร์ฟเวอร์|server|ค่าเครื่อง(?!มือ)|hardware|อุปกรณ์เก็บ|devices/i, 'server', BLUE],
  [/รับประกัน|guarantee|\bSLA\b|ความปลอดภัย|security|PDPA|privacy|ช่องโหว่|weakness|vulnerab|เจาะระบบ|penetration|ความเสี่ยง|risk|DPO/i, 'shield-check-filled', GREEN],
  [/ภาษา|language|แปล|translation/i, 'language', TEAL],
  [/สาขา|branch|คลัง(ที่|สินค้า)|หลายคลัง|warehouse|หลายประเทศ|countries/i, 'building-store', ORANGE],
  [/ขนส่ง|carriers|shipping/i, 'truck', ORANGE],
  [/อบรม|training/i, 'school', PURPLE],
  [/เชื่อม|integrat|connect|links? to|\bPOS\b|\bERP\b|automation|อัตโนมัติ|automated|auto scaling/i, 'plug-connected', ORANGE],
  [/คำถาม|questions|แชต|chat|บทสนทนา|ส่งต่อให้คน|go to a person|ข้อความ(แจ้ง|ต่อ|ของ| LINE)|notice wording|messages per|message costs|ค่าข้อความ/i, 'messages', BLUE],
  [/คำค้น|keyword|อันดับ|ranking|การสร้างลิงก์|link building/i, 'chart-pie-filled', BLUE],
  [/รอบแก้|revision|รอบทดสอบ|test and/i, 'refresh', TEAL],
  [/โลโก้|logo|สีของ|ดีไซน์|design|แบบป้าย|sign or merch|บรรจุภัณฑ์|ของใช้|merchandise|สื่อ|หน้าจอ|screens?\b|ต้นแบบ|prototype|กลยุทธ์|items/i, 'palette', PINK],
  [/รูป(?!แบบ)|photo|image|video/i, 'photo-filled', PINK],
  [/แอป|\bapps?\b|iOS/i, 'device-mobile-filled', PURPLE],
  [/ฟีเจอร์|feature|งานที่อยาก|task list|รายการระบบ|list of (running )?systems|บริการที่อยาก|services you want/i, 'list-check', PURPLE],
  [/คน(ที่|ตัดสิน|ดูแล|รับ)|ผู้(บริหาร|ประสาน|ติดต่อ|รับผิด|ดูแล|ใช้|นำ)|ทีม|หัวหน้า|ลูกค้า|คู่แข่ง|กลุ่มเป้า|เจ้าหน้าที่|แผนก|กลุ่มผู้ใช้|รีวิว|person|people|someone|decision maker|contact|executive|sponsor|team|leaders|owner|customer|competitor|users?\b|audience|departments|developers|reviews/i, 'users', TEAL],
  [/เป้าหมาย|goal|target|metric|main goal|ตัวเลข|numbers|KPI|แดชบอร์ด|dashboard|วิเคราะห์|analytics/i, 'target', RED],
  [/ข้อมูล|data\b|เอกสาร|document|โมเดล|model/i, 'database', TEAL],
  [/แต้ม|points|คูปอง|coupon|แคมเปญ|campaign/i, 'discount', PINK],
  [/นอกขอบเขต|outside the|ปรับแต่ง|customiz|แก้ระบบ|การปรับ|changes to|fixes to|กฎ|rules|แก้เว็บ|ลงมือ|ปัญหา|problem|เครื่องมือ|tool|ดูแล|care\b|support|maintenance/i, 'tool', PURPLE],
  [/เว็บ|site|หน้า|pages|CMS/i, 'world', BLUE],
  [/บทความ|article|เนื้อหา|content|ชื่อธุรกิจ|business name|ขายอะไร|what you sell|writing/i, 'pencil', PURPLE],
]

export function detailIcon(text: string) {
  const r = DETAIL.find(([re]) => re.test(text))
  if (r) return { icon: r[1], color: r[2] }
  const f = featureIcon(text)
  return f.icon.startsWith('star') ? { icon: 'file-text', color: PURPLE } : f
}
