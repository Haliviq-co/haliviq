import type { Demo } from './LiveDemo'
import { con, flow, gantt, grid, map } from './spec'

// Restaurant plans: table booking and AI chat are in the top plan only, so the caption says so.
export const MORE_CONSOLES: Record<string, Demo> = {
  'monthly-website': con({
    ic: 'tools-kitchen-2', app: 'ร้านอาหารตัวอย่าง|Sample restaurant', who: 'เจ้าของร้าน|Restaurant owner',
    caps: 'ลูกค้าเจอร้าน เปิดเว็บ ดูเมนู แล้วทักมา|Customers find you, open the menu and message / มีคนขอโต๊ะ 8 คน เห็นเลยว่าโต๊ะไหนว่าง|A party of 8 asks and you see which tables are free / กดยืนยันโต๊ะ ลูกค้ารู้ทันที (ระบบจองอยู่ในแผนขายดี)|Confirm the table and they know at once (booking is in the top plan)',
    kpi: 'คนดูเมนูวันนี้|Menu views|184 / ทัก LINE|LINE chats|12>13 / กดโทร|Calls|9 / จองโต๊ะ|Bookings|17>18', big: 'ที่นั่งคืนนี้|Seats tonight|52/80>60/80', vt: 'จากคนหาร้านถึงโต๊ะ|From search to table',
    viz: flow(3, 'map-pin|เจอในแผนที่|Maps|312 / world|เปิดเว็บ|Website|228 / tools-kitchen-2|ดูเมนู|Menu|184 / message-circle|ทักร้าน|Message|12>13 / armchair|จองโต๊ะ|Table|17>18'),
    list: 'โต๊ะที่จองคืนนี้|Tonight’s tables', rows: 'users|คุณแนน 8 คน|Anna, 8 guests|18:30 ขอโต๊ะยาว|6:30 pm, long table / users|คุณต้น 4 คน|Tom, 4 guests|19:00 ริมหน้าต่าง|7 pm, window|ยืนยัน|Set / users|คุณมด 2 คน|Mia, 2 guests|19:30|7:30 pm|ยืนยัน|Set',
    hot: 'คุณแนนขอโต๊ะ 8 คน 18:30|Anna asks for 8 seats at 6:30 pm', now: 'รอตอบ|Waiting / กำลังจัดโต๊ะ|Placing / ยืนยันแล้ว|Confirmed', why: 'โต๊ะ 6+7 ว่างติดกัน|Tables 6 and 7 are free|100 / เสร็จก่อนรอบ 20:30|Done before 8:30 pm|82 / มีเด็ก 2 คน|Two children|40',
    ai: 'ต่อโต๊ะ 6 กับ 7 และเตรียมเก้าอี้เด็ก 2 ตัว|Join tables 6 and 7 and set two high chairs', kv: 'จำนวน|Party|8 คน|8 people / เวลา|Time|18:30|6:30 pm / มาจาก|From|เว็บร้าน|Website', cta: 'ยืนยันโต๊ะ 6+7|Confirm tables 6+7', done: 'จองแล้ว แจ้งลูกค้าแล้ว|Booked and customer told', log: 'ลูกค้าขอโต๊ะบนเว็บ|Requested on the site / ร้านยืนยันโต๊ะ|Restaurant confirmed / ส่งข้อความหาลูกค้า|Message sent',
  }),
  'thai-restaurant-marketing-usa': con({
    ic: 'tools-kitchen-2', app: 'ร้านอาหารไทยตัวอย่าง|Sample Thai Kitchen', who: 'เจ้าของร้านในอเมริกา|Owner in the US',
    caps: 'เห็นโต๊ะคืนนี้ คนเปิดเมนู และสายที่โทรเข้า|See tonight’s tables, menu views and calls / มีคนขอโต๊ะ 8 คนเป็นภาษาอังกฤษ ดูโต๊ะว่างได้เลย|A party of 8 asks and you see which tables are free / กดยืนยัน ลูกค้าได้ข้อความทันที (ระบบจองอยู่ในแผนขายดี)|Confirm and they get a message (booking is in the Growth plan)',
    kpi: 'คนดูเมนูวันนี้|Menu views|146 / กดโทร|Calls|14 / กดเส้นทาง|Directions|31 / จองโต๊ะ|Bookings|11>12', big: 'ที่นั่งคืนนี้|Seats tonight|38/64>46/64', vt: 'โต๊ะคืนนี้ 6:30 pm|Tables tonight, 6:30 pm',
    viz: grid(4, 5, 'TABLE 1|จอง~Booked / TABLE 2|จอง~Booked / TABLE 3|ว่าง~Free / TABLE 4|จอง~Booked / TABLE 5|ว่าง~Free / TABLE 6+7|ว่าง~Free>8 คน~8 guests / TABLE 8|จอง~Booked / PATIO|จอง~Booked'),
    list: 'การจองคืนนี้|Tonight’s bookings', rows: 'users|Anna 8 คน|Anna, 8 guests|6:30 pm มีคนแพ้ถั่ว|6:30 pm, nut allergy / users|Tom 4 คน|Tom, 4 guests|7 pm|7 pm|ยืนยัน|Set / star|รีวิวใหม่|New review|ร่างคำตอบแล้ว|Reply drafted|รอดู|Review',
    hot: 'Anna ขอโต๊ะ 8 คน 6:30 pm|Anna asks for 8 seats at 6:30 pm', now: 'รอตอบ|Waiting / กำลังจัดโต๊ะ|Placing / ยืนยันแล้ว|Confirmed', why: 'โต๊ะ 6 กับ 7 ว่างติดกัน|Tables 6 and 7 are free|100 / เสร็จก่อนรอบ 8:30 pm|Done before 8:30 pm|82 / มีคนแพ้ถั่ว 1 คน|One nut allergy|60',
    ai: 'ต่อโต๊ะ 6 กับ 7 และแจ้งครัวเรื่องแพ้ถั่ว|Join tables 6 and 7 and tell the kitchen about the allergy', kv: 'จำนวน|Party|8 คน|8 people / เวลา|Time|6:30 pm / แพ้อาหาร|Allergy|ถั่วลิสง|Peanuts', cta: 'ยืนยันโต๊ะ 6+7|Confirm tables 6+7', done: 'จองแล้ว แจ้งลูกค้าแล้ว|Booked and guest told', log: 'ลูกค้าขอโต๊ะบนเว็บ|Requested on the site / ร้านยืนยันโต๊ะ|Restaurant confirmed / ส่งข้อความภาษาอังกฤษ|Message sent',
  }),
  'web-design': con({
    ic: 'world', app: 'เว็บคลินิกตัวอย่าง|Sample clinic website', who: 'เจ้าของธุรกิจ|Business owner',
    caps: 'เห็นว่าคนในเมืองเจอเว็บและเปิดหน้าไหน|See local people find the site and what they open / มีคนขอนัดพร้อมบอกอาการ|A visit request arrives with the details / ตอบกลับและลงนัดได้จากมือถือ|Reply and book it from your phone',
    kpi: 'คนเข้าวันนี้|Visits|214 / กดโทร|Calls|18 / ขอนัด|Requests|7>8 / เปิดหน้า|Page load|0.9 วิ~0.9 s', big: 'ตอบลูกค้าใน|Replied in|2 ชม.~2 h>3 นาที~3 min', vt: 'จากค้นหาถึงนัด|From search to visit',
    viz: flow(3, 'search|ค้นหา|Search|640 / world|เปิดเว็บ|Website|214 / stethoscope|ดูบริการ|Services|96 / mail|ขอนัด|Request|7>8 / calendar-check|ลงนัด|Booked|5>6'),
    list: 'คำขอวันนี้|Today’s requests', rows: 'user|Anna|Anna|ปวดฟันตั้งแต่เมื่อคืน|Toothache since last night / user|Tom|Tom|ตรวจประจำปี|Yearly checkup|ลงนัดแล้ว|Booked / phone|Mia|Mia|ถามเรื่องประกัน|Insurance question|ตอบแล้ว|Replied',
    hot: 'Anna ขอนัดด่วนวันนี้|Anna needs a visit today', now: 'เข้าใหม่|New / กำลังตอบ|Replying / ลงนัดแล้ว|Booked', why: 'มีเวลาว่าง 2:30 pm|2:30 pm is open|100 / อยู่ห่าง 4 ไมล์|4 miles away|86 / ลูกค้าใหม่|New patient|70',
    ai: 'เสนอ 2:30 pm วันนี้ และส่งแบบฟอร์มให้กรอกก่อน|Offer 2:30 pm today and send the intake form', kv: 'อาการ|Reason|ปวดฟัน|Toothache / มาจากหน้า|From page|/emergency / เวลาว่าง|Open time|2:30 pm', cta: 'ตอบและลงนัด|Reply and book', done: 'ลงนัดแล้ว 2:30 pm|Booked for 2:30 pm', log: 'ส่งคำขอบนเว็บ|Sent from the website / คลินิกตอบกลับ|Clinic replied / ส่งแบบฟอร์มแล้ว|Intake form sent',
  }),
  services: con({
    ic: 'layout-kanban', app: 'โครงการระบบโรงพยาบาล|Hospital system project', who: 'ผู้จัดการโครงการ|Project manager',
    caps: 'เห็นทุกขั้น ตั้งแต่ออกแบบถึงเปิดใช้|Every stage in one plan, from design to launch / ขอเพิ่มงาน เห็นทันทีว่ากระทบวันไหน|A change request shows which dates it moves / อนุมัติแล้ว แผนใหม่ถึงทุกทีมพร้อมกัน|Approve it and every team gets the new plan',
    kpi: 'คืบหน้า|Progress|62%>64% / งานเสร็จ|Tasks done|118/190>121/190 / รออนุมัติ|To approve|1>0 / ตรงกำหนด|On schedule|96%', big: 'วันเปิดใช้|Launch|เสี่ยงเลื่อน~At risk>ตามแผน~On plan', vt: 'แผนโครงการแต่ละสัปดาห์|Project plan by week',
    viz: gantt('W1 W3 W5 W7 W9 W11', [1, 1], [1, 3.2, 4.8], 'ออกแบบ|Design; 0|1.8|หน้าจอ|Screens / พัฒนา|Build; 1|3|ระบบนัด|Booking; 2.4|4|ผลแล็บ|Lab / ทดสอบ|Test; 3|5|ทดสอบ|Testing / เปิดใช้|Launch; 4.8|6|อบรม|Train'),
    list: 'งานสัปดาห์นี้|This week', rows: 'flask|เชื่อมผลแล็บ|Lab results link|ขอเพิ่ม 2 หน้า|Two extra screens / palette|หน้าพยาบาล|Nurse screens|ทดลองใช้ 8 คน|Tested with 8|ผ่าน|Passed / shield-check|สิทธิ์ผู้ใช้|User access|ตรวจแล้ว|Checked|เสร็จ|Done',
    hot: 'ขอเพิ่มหน้าผลแล็บ งานชนกัน|Extra lab screens overlap with other work', now: 'รอตัดสินใจ|Undecided / กำลังจัดแผน|Replanning / อนุมัติแล้ว|Approved', why: 'ทีมเดียวกันทำสองงาน|One team, two jobs|78 / รอข้อมูลจากแล็บ|Waiting on lab data|46 / วันทดสอบชน|Test dates overlap|30',
    ai: 'ทำต่อจากระบบนัด วันเปิดใช้ไม่เลื่อน|Start after booking is done and keep the launch date', kv: 'งานเพิ่ม|Extra work|5 วัน|5 days / กระทบ|Affects|ทีมพัฒนา|Build team / วันเปิดใช้|Launch|ไม่เปลี่ยน|No change', cta: 'อนุมัติแผนใหม่|Approve the plan', done: 'แผนใหม่ถึงทุกทีมแล้ว|New plan sent to all teams', log: 'รับคำขอเพิ่ม|Request received / ลูกค้าอนุมัติแผน|Client approved / ทุกทีมได้รับแล้ว|Teams updated',
  }),
  industries: con({
    ic: 'building-skyscraper', app: 'ศูนย์ควบคุมทุกสาขา|All-site control room', who: 'ผู้บริหารกลุ่มธุรกิจ|Group management',
    caps: 'โรงงาน โรงพยาบาล และคลัง อยู่ในจอเดียว|Plants, hospitals and warehouses on one screen / ที่ไหนมีเรื่อง เปิดดูสาเหตุได้เลย|Open the site with a problem and see why / สั่งงานข้ามสาขา ทุกที่เห็นพร้อมกัน|Act across sites and everyone sees it',
    kpi: 'สาขา|Sites|18 / ทำงานปกติ|Running well|17>18 / พนักงานวันนี้|Staff today|2,416 / เรื่องด่วน|Urgent|1>0', big: 'ยาสำรองโรงพยาบาล|Hospital reserve|1.5 วัน~1.5 days>6 วัน~6 days', vt: 'แผนที่ทุกสาขา|Map of all sites',
    viz: map(2, '46|50|ศูนย์กลาง|Head office / 16|22|โรงงาน|Plant / 80|26|โรงพยาบาล|Hospital / 74|78|คลังยา|Pharmacy hub / 20|76|ท่าเรือ|Port'),
    list: 'สถานะสาขา|Site status', rows: 'building-hospital|โรงพยาบาล|Hospital|ยาสำรองเหลือน้อย|Reserve is low / building-factory|โรงงาน|Plant|ผลิตตามแผน|Output on plan|ปกติ|OK / ship|ท่าเรือ|Port|เรือเข้า 14:00|Ship in at 2 pm|ปกติ|OK',
    hot: 'ยาสำรองโรงพยาบาลเหลือ 1.5 วัน|Hospital reserve is down to 1.5 days', now: 'ของน้อย|Low / กำลังส่ง|Sending / พอใช้แล้ว|Restocked', why: 'คนไข้เพิ่มขึ้น 22%|22% more patients|71 / รอบส่งเลื่อน|Delivery moved|22 / นับคลาดเคลื่อน|Count error|7',
    ai: 'ส่งจากคลังยา ถึงใน 3 ชั่วโมง|Send from the pharmacy hub, 3 hours away', kv: 'รายการ|Items|24 รายการ|24 items / คลังมี|Hub stock|พอ 30 วัน|30 days / รถว่าง|Free vans|2 คัน|2', cta: 'สั่งส่งจากคลัง|Send from hub', done: 'รถออกแล้ว|Van on the way', log: 'ระบบเตือนของน้อย|Low stock flagged / อนุมัติโอนของ|Transfer approved / รถออกจากคลัง|Van left the hub',
  }),
}
