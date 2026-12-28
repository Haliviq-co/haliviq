import type { Demo } from './LiveDemo'
import { consoleDemo as c } from './console'
import { SERVICE_CONSOLES_B } from './consoles-service-b'

export const SERVICE_CONSOLES: Record<string, Demo> = {
  ...SERVICE_CONSOLES_B,
  'data-analytics': c({
    ic: 'building-factory', app: ['ภาพรวม 3 โรงงาน', 'Three plants, one view'], who: ['ผู้จัดการโรงงาน', 'Plant manager'],
    caps: [['เห็นทุกโรงงานในจอเดียว ระบบเตือนเมื่อตัวเลขผิดปกติ', 'See every plant on one screen, with alerts when a number looks wrong'], ['กดดูว่ายอดผลิตตกเพราะอะไร', 'Open the drop and see what caused it'], ['สั่งงานต่อ แล้วดูยอดกลับมา', 'Assign the fix and watch output recover']],
    kpi: [[['ผลิตได้วันนี้', 'Units today'], ['18,420', '19,860']], [['ใช้เครื่องคุ้มแค่ไหน', 'OEE'], ['71%', '82%']], [['ของเสีย', 'Scrap'], ['3.8%', '1.9%']], [['ส่งทันกำหนด', 'On time'], ['91%', '96%']]],
    big: [['เทียบกับแผน', 'Against plan'], ['-14%', '-2%']],
    vt: ['ชิ้นต่อชั่วโมง โรงงานระยอง', 'Units per hour, Rayong plant'],
    viz: { k: 'line', base: [52, 60, 64, 70, 73, 76, 58, 38], bad: [32, 28, 24, 22], fix: [52, 68, 78, 84], lim: 66, y: ['0', '900'], x: ['06:00', '09:00', '12:00', '15:00', '18:00'] },
    list: ['แต่ละโรงงาน', 'Plants'],
    rows: [['building-factory', ['ระยอง', 'Rayong'], ['ไลน์ 3 ช้าลง', 'Line 3 slowed'], ['', '']], ['building-factory', ['ชลบุรี', 'Chonburi'], ['6,240 ชิ้น', '6,240 units'], ['ตามแผน', 'On plan']], ['building-factory', ['อยุธยา', 'Ayutthaya'], ['7,010 ชิ้น', '7,010 units'], ['ตามแผน', 'On plan']]],
    hot: ['ระยองผลิตช้ากว่าแผน 14%', 'Rayong is 14% behind plan'], now: [['ช้ากว่าแผน', 'Behind'], ['กำลังดู', 'Reviewing'], ['ดีขึ้นแล้ว', 'Recovering']],
    why: [[['รอวัตถุดิบเข้าไลน์', 'Waiting for material'], 62], [['เปลี่ยนแม่พิมพ์นาน', 'Long tool change'], 27], [['เครื่องหยุดสั้นๆ', 'Short stops'], 11]],
    ai: ['ย้ายวัตถุดิบล็อต B-208 จากคลัง 2 เข้าไลน์ 3', 'Move material lot B-208 from store 2 to line 3'],
    kv: [[['เริ่มตกตอน', 'Dropped at'], ['11:42 น.', '11:42 am']], [['หายไปแล้ว', 'Lost so far'], ['1,440 ชิ้น', '1,440 units']], [['คนดูแล', 'Owner'], ['หัวหน้ากะ A', 'Shift lead A']]],
    cta: ['สั่งย้ายวัตถุดิบ', 'Send the job'], done: ['สั่งงานแล้ว', 'Job sent'], log: [['ระบบพบยอดผิดปกติ', 'Drop detected'], ['ดูสาเหตุและสั่งงาน', 'Cause reviewed'], ['ไลน์ 3 กลับมาเดิน', 'Line 3 back on pace']],
  }),
  'hospital-website': c({
    ic: 'stethoscope', app: ['คิวและตารางแพทย์', 'Doctors and appointments'], who: ['คนไข้และเคาน์เตอร์', 'Patients and front desk'],
    caps: [['คนไข้เลือกแผนกและหมอจากเว็บบนมือถือ', 'A patient picks a department and doctor on their phone'], ['ระบบหาเวลาว่างที่ไม่ชนกัน', 'The system finds a time with no clash'], ['นัดเข้าตารางหมอทันที เคาน์เตอร์เห็นพร้อมกัน', 'It lands in the doctor’s schedule and the front desk sees it']],
    kpi: [[['นัดวันนี้', 'Visits today'], ['146', '147']], [['รอเฉลี่ย', 'Avg wait'], ['24 นาที~24 min', '16 นาที~16 min']], [['หมอออกตรวจ', 'Doctors in'], '18'], [['นัดผ่านเว็บ', 'Booked online'], ['61', '62']]],
    big: [['คิวว่างถัดไป', 'Next free slot'], ['11:00', '13:30']],
    vt: ['ตารางแพทย์วันนี้', "Today's doctor schedule"],
    viz: { k: 'gantt', x: ['09', '10', '11', '12', '13', '14'], rows: [[['หัวใจ', 'Cardiology'], [[0, 1.2, ['ตรวจ', 'Visit']], [1.2, 2.7, ['นัดซ้อน', 'Clash']], [3.5, 5, ['ตรวจ', 'Visit']]]], [['กระดูก', 'Orthopedics'], [[0.3, 1.6, ['ตรวจ', 'Visit']], [4, 5.6, ['ตรวจ', 'Visit']]]], [['เด็ก', 'Pediatrics'], [[0, 2.2, ['ตรวจ', 'Visit']], [3.2, 5.1, ['วัคซีน', 'Vaccines']]]], [['ตา', 'Eye'], [[1, 2.8, ['ตรวจ', 'Visit']], [4.2, 6, ['ตรวจ', 'Visit']]]]], hot: [0, 1], to: [1, 1.8, 3.3] },
    list: ['คิวที่ต้องดู', 'Needs attention'],
    rows: [['user', ['คุณแนน', 'Anna'], ['ปวดเข่า นัดครั้งแรก', 'Knee pain, first visit'], ['', '']], ['user', ['คุณต้น', 'Tom'], ['ตรวจตา 13:30', 'Eye check 1:30 pm'], ['ยืนยันแล้ว', 'Confirmed']], ['user', ['น้องมายด์', 'Mia'], ['วัคซีน 12:20', 'Vaccine 12:20 pm'], ['ยืนยันแล้ว', 'Confirmed']]],
    hot: ['คำขอนัดใหม่ 1 ราย เวลาชนกัน', 'New request clashes with another visit'], now: [['เวลาชน', 'Clash'], ['กำลังจัด', 'Arranging'], ['นัดแล้ว', 'Booked']],
    why: [[['หมอกระดูกว่าง', 'Orthopedics is free'], 88], [['ใกล้เวลาที่ขอ', 'Close to the time asked'], 74], [['ห้องตรวจพร้อม', 'Room ready'], 95]],
    ai: ['ย้ายไปแผนกกระดูก เวลา 11:00 ห้อง 204', 'Move to orthopedics at 11:00, room 204'],
    kv: [[['แผนก', 'Department'], ['กระดูกและข้อ', 'Orthopedics']], [['เวลา', 'Time'], ['11:00 น.', '11:00 am']], [['ห้อง', 'Room'], ['204', '204']]],
    cta: ['ยืนยันนัด', 'Confirm visit'], done: ['นัดเรียบร้อย', 'Visit booked'], log: [['คนไข้ส่งคำขอ', 'Request received'], ['ระบบจัดเวลาให้', 'Time arranged'], ['แจ้งคนไข้และหมอแล้ว', 'Patient and doctor told']],
  }),
}
