import { Bars, Card, Chips, Col, Done, Hero, It, Kpis, Kv, Msg, Pad, Ph, Prog, Time } from './parts'
import type { Demo } from './LiveDemo'

const OFFICE = ['layout-dashboard', 'file-text', 'package', 'users', 'chart-bar']

// Two support services share one flow: a customer reports a problem, the team fixes it.
const support = (app: boolean): Demo => ({
  caps: [['ลูกค้าแจ้งปัญหาพร้อมรูป', 'A user reports a problem with a photo'], ['ทีมรับเรื่องและแก้ทันที', 'The team picks it up and starts fixing'], ['แก้เสร็จ แจ้งกลับให้รู้', 'Fixed, and the user is told']],
  view: (s, t) => {
    const c = app ? '#5A4BD6' : '#5A4BD6'
    const what = app ? t('หน้าจ่ายเงินโหลดช้า', 'Checkout loads slowly') : t('ใบเสร็จไม่ออก', 'Receipt not printing')
    const st = [t('รอรับเรื่อง', 'Waiting'), t('กำลังแก้', 'Fixing'), t('แก้แล้ว', 'Fixed')][s]
    const tone = (['wait', 'c', 'ok'] as const)[s]
    return {
      phone: s === 0
        ? <Ph c={c} title={t('แจ้งปัญหา', 'Report a problem')} back cta={t('ส่งเรื่อง', 'Send')} ctaIc="send" tap><p className="ld-sec">{t('เกิดอะไรขึ้น', 'What happened?')}</p><Card>{what}</Card><p className="ld-sec">{t('เร่งด่วนไหม', 'How urgent?')}</p><Chips o={[t('ทั่วไป', 'Normal'), t('ด่วน', 'Urgent')]} on={1} /><It ic="photo" t={t('แนบรูปหน้าจอแล้ว', 'Screenshot attached')} s="screen-01.jpg" /></Ph>
        : <Ph c={c} title={t('เรื่องที่แจ้ง #218', 'Report #218')} sub={st} back><Msg me i={0}>{what}</Msg><Msg i={1}>{t('รับเรื่องแล้วค่ะ กำลังตรวจให้', "Got it. We're checking now")}</Msg>{s === 2 && <Msg i={2}>{t('แก้เรียบร้อย ลองใช้ได้เลยค่ะ', "It's fixed. Please try again")}</Msg>}<Time o={[t('รับเรื่อง', 'Received'), t('กำลังแก้', 'Fixing'), t('แก้แล้ว', 'Fixed')]} n={s + 1} />{s === 2 && <It ic="star" t={t('ให้คะแนนการช่วยเหลือ', 'Rate this help')} />}</Ph>,
      pad: <Pad c={c} title={t('งานซัพพอร์ต', 'Support desk')} live={t('อัปเดตสด', 'Live')} nav={['ticket', 'message-circle', 'users', 'settings']} cols="1.2fr 1fr">
        <Col h={t('เรื่องที่เข้ามา', 'Reports')} ic="ticket"><It ic="alert-triangle" t={what} s={`#218 · ${t('ด่วน', 'Urgent')}`} tag={st} tone={tone} isNew={s === 0} on /><It ic="help" t={t('ลืมรหัสผ่าน', 'Forgot password')} s="#217" tag={t('แก้แล้ว', 'Fixed')} tone="ok" /><It ic="file-text" t={t('ขอรายงานเดือนนี้', 'Needs monthly report')} s="#216" tag={t('แก้แล้ว', 'Fixed')} tone="ok" /></Col>
        <Col h={t('รายละเอียด', 'Details')} ic="file-text"><Kv rows={[[t('คนดูแล', 'Owner'), s ? t('คุณนก', 'Nora') : t('กำลังมอบหมาย', 'Assigning')], [t('แจ้งจาก', 'From'), t('มือถือ', 'Phone')]]} /><Time o={[t('ดูรูปหน้าจอ', 'Check screenshot'), t('หาสาเหตุ', 'Find the cause'), t('แก้และทดสอบ', 'Fix and test')]} n={s === 2 ? 3 : s} /></Col>
      </Pad>,
    }
  },
})

export const TEAM_SCENES: Record<string, Demo> = {
  support: support(false),
  'support-maintenance': support(true),

  ai: {
    caps: [['พนักงานถาม AI จากมือถือ', 'Staff ask the AI from their phone'], ['AI หาคำตอบจากเอกสารของบริษัท', 'It answers from your own documents'], ['คนตรวจและกดอนุมัติก่อนส่ง', 'A person checks it before it is sent']],
    view: (s, t) => {
      const c = '#5A4BD6'
      const q = t('ลูกค้าขอคืนของ ต้องทำยังไง', 'A customer wants a refund. What do I do?'), a = t('คืนได้ใน 7 วัน ถ้าของยังไม่ใช้ ขอรูปสินค้ากับเลขออเดอร์', 'Refunds are allowed within 7 days if unused. Ask for a photo and the order number.')
      return {
        phone: <Ph c={c} title={t('ผู้ช่วย AI', 'AI Assistant')} sub={t('ใช้ข้อมูลของบริษัทคุณ', 'Uses your company documents')} ic="sparkles" cta={s === 0 ? t('ถามเลย', 'Ask') : s === 1 ? t('ร่างข้อความตอบลูกค้า', 'Draft a reply') : undefined} ctaIc="send" tap={s < 2}><Msg me i={0}>{q}</Msg>{s > 0 && <><Msg i={1}>{a}</Msg><It ic="file-text" t={t('นโยบายคืนสินค้า.pdf', 'Refund policy.pdf')} s={t('หน้า 2', 'Page 2')} i={8} /></>}{s === 2 && <><Msg me i={2}>{t('ร่างข้อความให้หน่อย', 'Draft the reply')}</Msg><It ic="check" t={t('หัวหน้าอนุมัติแล้ว', 'Approved by your lead')} s={t('ส่งให้ลูกค้าแล้ว', 'Sent to the customer')} isNew /></>}</Ph>,
        pad: <Pad c={c} title={s < 2 ? t('AI กำลังอ่านเอกสาร', 'AI reading your documents') : t('รอคนตรวจ', 'Waiting for review')} live={t('ทำงานอยู่', 'Working')} nav={['message-circle', 'file-text', 'users', 'settings']} at={s < 2 ? 1 : 0} cols="1fr 1.25fr">
          <Col h={t('เอกสารของบริษัท', 'Company documents')} ic="file-text"><It ic="file-text" t={t('นโยบายคืนสินค้า', 'Refund policy')} on={s > 0} tag={s ? t('เจอแล้ว', 'Found') : undefined} tone="ok" /><It ic="file-text" t={t('คู่มือพนักงาน', 'Staff handbook')} /><It ic="table" t={t('ราคาสินค้า', 'Price list')} /></Col>
          <Col h={s === 2 ? t('ข้อความที่จะส่ง', 'Reply to send') : t('ข้อความในเอกสาร', 'In the document')} ic={s === 2 ? 'send' : 'search'}><Card><p>{s === 2 ? t('สวัสดีค่ะ คืนสินค้าได้ภายใน 7 วันนะคะ รบกวนส่งรูปสินค้าและเลขออเดอร์มาให้ร้านด้วยค่ะ', 'Hi! You can return it within 7 days. Please send a photo of the item and your order number.') : <>{t('ข้อ 4 การคืนสินค้า ', 'Section 4. Returns. ')}<mark style={{ background: s ? '#d9d3fb' : 'none', color: 'inherit' }}>{t('ลูกค้าคืนได้ภายใน 7 วัน หากยังไม่ได้ใช้งาน', 'Customers may return unused items within 7 days')}</mark>{t(' พร้อมรูปและเลขออเดอร์', ' with a photo and order number.')}</>}</p></Card>{s === 2 ? <It ic="check" t={t('อนุมัติและส่ง', 'Approve and send')} tag={t('อนุมัติแล้ว', 'Approved')} tone="ok" isNew /> : <Prog v={s ? 100 : 45} />}</Col>
        </Pad>,
      }
    },
  },

  'ai-erp': {
    caps: [['ถามสต็อกเหมือนคุยกับคน', 'Ask about stock in plain words'], ['AI ร่างใบสั่งซื้อให้', 'AI drafts the purchase order'], ['คุณกดอนุมัติ ระบบอัปเดตทุกฝ่าย', 'You approve and every team is updated']],
    view: (s, t) => {
      const c = '#5A4BD6'
      return {
        phone: s < 2
          ? <Ph c={c} title={t('ผู้ช่วยร้าน', 'Business Assistant')} ic="sparkles" cta={s ? t('อนุมัติใบสั่งซื้อ', 'Approve order') : t('ร่างใบสั่งซื้อ', 'Draft the order')} ctaIc={s ? 'check' : 'file-text'} tap><Msg me i={0}>{t('อะไรใกล้หมดบ้าง', 'What is running low?')}</Msg><Msg i={1}>{t('กระเป๋าหนังเหลือ 3 ใบ ปกติขายหมดในไม่กี่วัน', 'Leather totes: 3 left. They usually sell out in a few days')}</Msg>{s === 1 ? <Kv rows={[[t('สินค้า', 'Item'), t('กระเป๋าหนัง', 'Leather tote')], [t('จำนวน', 'Quantity'), '30'], [t('ยอดรวม', 'Total'), t('฿18,000', '$600')]]} /> : <It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} tag={t('เหลือ 3', '3 left')} tone="bad" i={7} />}</Ph>
          : <Ph c={c} title={t('ใบสั่งซื้อ', 'Purchase order')} back><Done t={t('อนุมัติแล้ว', 'Approved')} s={t('ส่งให้ผู้ขายและบัญชีแล้ว', 'Sent to the supplier and accounts')} /><Time o={[t('อนุมัติ', 'Approved'), t('ผู้ขายรับออเดอร์', 'Supplier confirmed'), t('ของเข้าคลัง', 'In the warehouse')]} n={1} /></Ph>,
        pad: <Pad c={c} title={t('คลังสินค้า', 'Stock')} live={t('อัปเดตสด', 'Live')} nav={OFFICE} at={2} cols="1.3fr 1fr">
          <Col><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s={s === 2 ? t('สั่งเพิ่ม 30 ใบแล้ว', '30 more ordered') : t('เหลือ 3 ใบ', '3 left')} tag={s === 2 ? t('กำลังมา', 'On the way') : t('ใกล้หมด', 'Low')} tone={s === 2 ? 'c' : 'bad'} on /><It img="mug" t={t('แก้วเซรามิก', 'Ceramic mug')} s={t('เหลือ 64', '64 left')} tag={t('พอ', 'OK')} tone="ok" /><It img="sneakers" t={t('รองเท้าผ้าใบ', 'Sneakers')} s={t('เหลือ 41', '41 left')} tag={t('พอ', 'OK')} tone="ok" /><It img="shirt" t={t('เสื้อลินิน', 'Linen shirt')} s={t('เหลือ 28', '28 left')} tag={t('พอ', 'OK')} tone="ok" /></Col>
          <Col h={s ? t('ใบสั่งซื้อ PO-0087', 'Order PO-0087') : t('ขายได้ต่อวัน', 'Sold per day')} ic={s ? 'file-invoice' : 'chart-bar'}>{s ? <><Kv rows={[[t('จำนวน', 'Quantity'), '30'], [t('ยอดรวม', 'Total'), t('฿18,000', '$600')]]} /><It ic="user-check" t={t('อนุมัติ', 'Approval')} tag={s === 2 ? t('ผ่านแล้ว', 'Done') : t('รอคุณ', 'Waiting')} tone={s === 2 ? 'ok' : 'wait'} isNew={s === 2} />{s === 2 && <It ic="receipt" t={t('ลงบัญชีให้แล้ว', 'Added to accounts')} tag={t('แล้ว', 'Done')} tone="ok" />}</> : <Card><Bars v={[40, 55, 50, 72, 85, 95]} h={110} /></Card>}</Col>
        </Pad>,
      }
    },
  },

  'erp-crm': {
    caps: [['บันทึกลูกค้าใหม่จากหน้างาน', 'Add a new customer on the spot'], ['ส่งใบเสนอราคาจากมือถือ', 'Send a quote from your phone'], ['ปิดงานได้ ทุกฝ่ายเห็นพร้อมกัน', 'Win the deal and every team sees it']],
    view: (s, t) => {
      const c = '#5A4BD6', who = t('ร้านกาแฟตัวอย่าง', 'Sample Coffee'), v = t('฿45,000', '$1,500')
      const deal = <It ic="building-store" t={who} s={v} isNew />
      const cols: [string, React.ReactNode][] = [[t('ลูกค้าใหม่', 'New'), <It key="a" ic="user" t={t('ร้านดอกไม้', 'Flower shop')} s={t('โทรกลับ', 'Call back')} />], [t('เสนอราคา', 'Quoted'), <It key="b" ic="user" t={t('คลินิก', 'Clinic')} s={t('฿80,000', '$2,600')} />], [t('ปิดได้', 'Won'), <It key="c" ic="check" t={t('โรงแรม', 'Hotel')} s={t('฿120,000', '$4,000')} />]]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ลูกค้าใหม่', 'New customer')} back cta={t('บันทึก', 'Save')} tap><Kv rows={[[t('ชื่อร้าน', 'Business'), who], [t('สนใจ', 'Interested in'), t('เมล็ดกาแฟ', 'Coffee beans')], [t('เจอที่', 'Met at'), t('งานแสดงสินค้า', 'Trade show')]]} /><Hero img="coffee" t={t('แนบรูปแล้ว', 'Photo attached')} h={140} /><Chips o={[t('สนใจมาก', 'Hot'), t('ขอคิดก่อน', 'Thinking')]} on={0} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('ใบเสนอราคา', 'Quote')} sub={who} back cta={t('ส่งให้ลูกค้า', 'Send to customer')} ctaIc="send" tap><It img="coffee" t={t('เมล็ดกาแฟ', 'Coffee beans')} s="× 100" r={t('฿32,000', '$1,100')} /><It img="mug" t={t('แก้วเซรามิก', 'Ceramic mugs')} s="× 40" r={t('฿13,000', '$400')} /><Kv rows={[[t('ยอดรวม', 'Total'), v]]} /></Ph>
            : <Ph c={c} title={who} back><Done t={t('ลูกค้าตกลงแล้ว', 'Deal won')} s={v} ic="confetti" /><Time o={[t('ส่งใบเสนอราคา', 'Quote sent'), t('ลูกค้าตกลง', 'Accepted'), t('คลังเตรียมของ', 'Warehouse packing')]} n={2} /></Ph>,
        pad: <Pad c={c} title={t('งานขาย', 'Sales board')} live={t('อัปเดตสด', 'Live')} nav={OFFICE} at={3} cols="1fr 1fr 1fr">{cols.map(([h, x], i) => <Col key={h} h={h}><div className="ld-col" style={{ background: '#ededf3', borderRadius: '6% / 3%', padding: '5%', flex: 1 }}>{i === s && deal}{x}</div></Col>)}</Pad>,
      }
    },
  },

  automation: {
    caps: [['ถ่ายรูปใบเสร็จส่งเข้าระบบ', 'Take a photo of a receipt'], ['ระบบอ่านและกรอกให้เอง', 'The system reads it and fills the form'], ['ลงบัญชีและแจ้งคนเกี่ยวข้อง', 'It is filed and the right people are told']],
    view: (s, t) => {
      const c = '#5A4BD6', v = t('฿1,840', '$62.40')
      const flow = [['camera', t('รับรูปใบเสร็จ', 'Receive the photo')], ['scan', t('อ่านร้าน วันที่ ยอด', 'Read shop, date, total')], ['table', t('ลงตารางบัญชี', 'Add to the accounts')], ['bell', t('แจ้งฝ่ายบัญชี', 'Tell the accountant')]]
      const n = [1, 2, 4][s]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ส่งใบเสร็จ', 'Send a receipt')} back cta={t('ส่งรูปนี้', 'Use this photo')} ctaIc="camera" tap><div className="ld-card" style={{ padding: '9%', margin: '4% 9%', boxShadow: '0 8px 24px rgb(0 0 0 / .12)' }}><p className="ld-sec" style={{ justifyContent: 'center' }}>{t('ร้านวัสดุตัวอย่าง', 'SAMPLE SUPPLIES')}</p>{[[t('กล่องส่งของ', 'Shipping boxes'), t('1,200', '40.00')], [t('เทปกาว', 'Tape'), t('240', '8.40')], [t('ถุงกระดาษ', 'Paper bags'), t('400', '14.00')]].map(([a, b]) => <div className="ld-kv" key={a}><span>{a}</span><b>{b}</b></div>)}<div className="ld-kv" style={{ borderTop: '1px dashed #aaa', marginTop: '4%' }}><b>{t('รวม', 'Total')}</b><b>{v}</b></div></div></Ph>
          : s === 1
            ? <Ph c={c} title={t('ตรวจข้อมูล', 'Check the details')} back cta={t('ถูกต้อง', 'Looks right')} ctaIc="check" tap><Kv rows={[[t('ร้าน', 'Shop'), t('ร้านวัสดุตัวอย่าง', 'Sample Supplies')], [t('วันที่', 'Date'), t('5 ม.ค.', 'Jan 5')], [t('ยอด', 'Total'), v]]} /><p className="ld-sec">{t('หมวด', 'Category')}</p><Chips o={[t('ค่าแพ็กของ', 'Packing'), t('อื่นๆ', 'Other')]} on={0} /><It ic="sparkles" t={t('ระบบกรอกให้แล้ว', 'Filled in for you')} s={t('ตรวจแล้วกดยืนยัน', 'Check it and confirm')} isNew /></Ph>
            : <Ph c={c} title={t('ใบเสร็จเดือนนี้', 'This month')} back><Done t={t('ลงบัญชีแล้ว', 'Filed')} s={v} /><It ic="receipt" t={t('ค่าแพ็กของ', 'Packing')} s={t('5 ม.ค.', 'Jan 5')} r={v} isNew /><It ic="receipt" t={t('ค่าไฟ', 'Electricity')} s={t('3 ม.ค.', 'Jan 3')} r={t('฿3,210', '$108.00')} /></Ph>,
        pad: <Pad c={c} title={t('งานที่ระบบทำให้', 'Automatic workflow')} live={t('ทำงานอยู่', 'Running')} nav={['route', 'receipt', 'bell', 'settings']} cols="1fr 1.15fr">
          <Col h={t('ขั้นตอน', 'Steps')} ic="route">{flow.map(([ic, l], i) => <It key={l} ic={ic} t={l} on={i === n - 1 && s < 2} tag={i < n ? t('เสร็จ', 'Done') : t('รอ', 'Next')} tone={i < n ? 'ok' : undefined} i={i} />)}</Col>
          <Col h={t('ตารางบัญชี', 'Accounts')} ic="table"><Card>{s === 2 && <div className="ld-kv ld-new"><span>{t('ค่าแพ็กของ', 'Packing')}</span><b>{v}</b></div>}<div className="ld-kv"><span>{t('ค่าไฟ', 'Electricity')}</span><b>{t('฿3,210', '$108.00')}</b></div><div className="ld-kv"><span>{t('อินเทอร์เน็ต', 'Internet')}</span><b>{t('฿690', '$45.00')}</b></div></Card><Kpis o={[[s === 2 ? '24' : '23', t('ใบเสร็จเดือนนี้', 'Receipts this month')], ['0', t('รอกรอกมือ', 'Typed by hand')]]} /></Col>
        </Pad>,
      }
    },
  },

  'data-analytics': {
    caps: [['เปิดดูยอดขายทุกสาขาจากมือถือ', 'See every branch from your phone'], ['กดดูสาขาที่ยอดตก', 'Open the branch that dropped'], ['รู้สาเหตุ แล้วสั่งงานต่อได้เลย', 'Find the cause and assign the fix']],
    view: (s, t) => {
      const c = '#5A4BD6', br = t('สาขาเมือง,สาขาหาด,สาขาสนามบิน', 'Downtown,Beach,Airport').split(',')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ยอดขายวันนี้', 'Sales today')} sub={t('ทุกสาขา', 'All branches')} ic="chart-bar"><Kpis o={[[t('฿84,200', '$8,420'), t('รวม', 'Total')], ['312', t('บิล', 'Orders')]]} /><Card><Bars v={[45, 60, 52, 75, 68, 88, 80]} /></Card><It ic="building-store" t={br[0]} r={t('฿38,100', '$3,810')} /><It ic="building-store" t={br[1]} r={t('฿14,600', '$1,460')} tag={t('ลดลง', 'Down')} tone="bad" tap /><It ic="building-store" t={br[2]} r={t('฿31,500', '$3,150')} /></Ph>
          : s === 1
            ? <Ph c={c} title={br[1]} sub={t('เทียบกับสัปดาห์ก่อน', 'Compared with last week')} back cta={t('มอบหมายงาน', 'Assign a fix')} tap><Card><p className="ld-sec">{t('ยอดแต่ละชั่วโมง', 'Sales by hour')}</p><Bars v={[60, 66, 18, 14, 58, 70]} on={3} /></Card><It ic="alert-triangle" t={t('ช่วงเที่ยงยอดหาย', 'Lunch sales dropped')} s={t('แกงส้มหมดตั้งแต่ 11.30 น.', 'Sour curry sold out at 11:30')} isNew /><It img="gaengsom" t={t('แกงส้มปลากะพง', 'Sour curry')} tag={t('ของหมด', 'Sold out')} tone="bad" /></Ph>
            : <Ph c={c} title={br[1]} back><Done t={t('สั่งงานแล้ว', 'Task assigned')} s={t('ครัวเตรียมเพิ่มพรุ่งนี้', 'The kitchen will prep more tomorrow')} /><Kv rows={[[t('คนทำ', 'Owner'), t('หัวหน้าครัว', 'Head chef')], [t('เสร็จก่อน', 'Due'), t('พรุ่งนี้ 10:00', 'Tomorrow 10 am')]]} /></Ph>,
        pad: <Pad c={c} title={s === 0 ? t('ภาพรวมธุรกิจ', 'Business overview') : br[1]} live={t('ข้อมูลตัวอย่าง', 'Sample data')} nav={OFFICE} at={4} cols="1.5fr 1fr">
          <Col><Kpis o={s === 0 ? [[t('฿84,200', '$8,420'), t('ยอดวันนี้', 'Sales')], ['312', t('บิล', 'Orders')], [t('฿270', '$27'), t('ต่อบิล', 'Per order')]] : [[t('฿14,600', '$1,460'), t('ยอดวันนี้', 'Sales')], ['58', t('บิล', 'Orders')], [t('เที่ยง', 'Lunch'), t('ช่วงที่ยอดตก', 'Weak hours')]]} /><Card><p className="ld-sec">{s === 0 ? t('ยอดขาย 12 วัน', 'Sales, 12 days') : t('ยอดแต่ละชั่วโมง', 'Sales by hour')}</p><Bars v={s === 0 ? [40, 52, 46, 60, 72, 66, 58, 70, 78, 74, 90, 84] : [44, 60, 66, 18, 14, 40, 58, 70, 76, 62]} on={s === 0 ? 11 : 4} h={150} /></Card></Col>
          <Col h={s === 0 ? t('แต่ละสาขา', 'Branches') : t('ขายดี', 'Top dishes')} ic="list">{s === 0 ? br.map((b, i) => <It key={b} ic="building-store" t={b} s={[t('฿38,100', '$3,810'), t('฿14,600', '$1,460'), t('฿31,500', '$3,150')][i]} tag={i === 1 ? t('ลดลง', 'Down') : t('ปกติ', 'Normal')} tone={i === 1 ? 'bad' : 'ok'} />) : <><It img="gaengsom" t={t('แกงส้ม', 'Sour curry')} tag={s === 2 ? t('เตรียมเพิ่ม', 'Prep more') : t('ของหมด', 'Sold out')} tone={s === 2 ? 'ok' : 'bad'} on /><It img="khuakling" t={t('คั่วกลิ้ง', 'Khua kling')} r="24" /><It img="thaitea" t={t('ชาไทย', 'Thai tea')} r="31" /></>}</Col>
        </Pad>,
      }
    },
  },

  'digital-transformation': {
    caps: [['พนักงานเบิกของผ่านมือถือ แทนกระดาษ', 'Staff request supplies by phone, not paper'], ['หัวหน้ากดอนุมัติได้ทุกที่', 'The manager approves from anywhere'], ['คลังเห็นงานทันที ไม่ต้องตามเอกสาร', 'The warehouse sees it with no paper to chase']],
    view: (s, t) => {
      const c = '#5A4BD6', it = t('กล่องส่งของ × 50', 'Shipping boxes × 50')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ขอเบิกของ', 'Request supplies')} back cta={t('ส่งคำขอ', 'Send request')} tap><Hero img="warehouse" t={t('คลังกลาง', 'Main warehouse')} h={130} /><It ic="package" t={t('กล่องส่งของ', 'Shipping boxes')} r="50" on /><It ic="package" t={t('เทปกาว', 'Tape')} r="0" /><p className="ld-sec">{t('ต้องใช้วันไหน', 'Needed by')}</p><Chips o={[t('วันนี้', 'Today'), t('พรุ่งนี้', 'Tomorrow')]} on={1} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('รออนุมัติ', 'To approve')} sub={t('หัวหน้าสาขา', 'Branch manager')} ic="user-check" cta={t('อนุมัติ', 'Approve')} ctaIc="check" tap><It ic="package" t={it} s={t('จากคุณแนน สาขาเมือง', 'From Anna, Downtown')} isNew /><Kv rows={[[t('ใช้วันที่', 'Needed'), t('พรุ่งนี้', 'Tomorrow')], [t('งบคงเหลือ', 'Budget left'), t('พอ', 'Enough')], [t('ของในคลัง', 'In stock'), '420']]} /></Ph>
            : <Ph c={c} title={t('คำขอของฉัน', 'My requests')} back><Done t={t('อนุมัติแล้ว', 'Approved')} s={it} /><Time o={[t('ส่งคำขอ', 'Requested'), t('หัวหน้าอนุมัติ', 'Approved'), t('คลังจัดของ', 'Being packed')]} n={2} /></Ph>,
        pad: <Pad c={c} title={t('คำขอทุกสาขา', 'Requests, all branches')} live={t('อัปเดตสด', 'Live')} nav={OFFICE} at={1} cols="1.35fr 1fr">
          <Col><It ic="package" t={it} s={t('สาขาเมือง · คุณแนน', 'Downtown · Anna')} tag={[t('คำขอใหม่', 'New'), t('รออนุมัติ', 'Waiting'), t('จัดของ', 'Packing')][s]} tone={(['c', 'wait', 'ok'] as const)[s]} isNew /><It ic="shirt" t={t('เสื้อพนักงาน × 6', 'Uniforms × 6')} s={t('สาขาหาด', 'Beach')} tag={t('ส่งแล้ว', 'Sent')} tone="ok" /><It ic="printer" t={t('กระดาษ × 10', 'Paper × 10')} s={t('สาขาสนามบิน', 'Airport')} tag={t('ส่งแล้ว', 'Sent')} tone="ok" /></Col>
          <Col><Hero img="warehouse" t={t('คลังกลาง', 'Main warehouse')} s={t('ของพร้อมส่ง', 'Stock ready')} h={120} /><Kpis o={[[s === 2 ? '370' : '420', t('กล่องคงเหลือ', 'Boxes left')], ['0', t('เอกสารกระดาษ', 'Paper forms')]]} /></Col>
        </Pad>,
      }
    },
  },

  'enterprise-solutions': {
    caps: [['คำขอจากฝ่ายหนึ่ง', 'One team sends a request'], ['ผ่านผู้อนุมัติตามลำดับ', 'It goes through the right approvers'], ['ทุกระบบอัปเดตตรงกัน', 'Every system stays in step']],
    view: (s, t) => {
      const c = '#5A4BD6', sys: [string, string][] = [['users', t('บุคคล', 'HR')], ['cash', t('บัญชี', 'Finance')], ['package', t('คลัง', 'Stock')], ['shield-check', t('สิทธิ์เข้าใช้', 'Access')]]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('พนักงานใหม่', 'New employee')} sub={t('ฝ่ายบุคคล', 'HR')} ic="users" cta={t('ส่งอนุมัติ', 'Send for approval')} tap><Kv rows={[[t('ชื่อ', 'Name'), t('คุณมาย', 'Maya')], [t('ตำแหน่ง', 'Role'), t('ฝ่ายขาย', 'Sales')], [t('เริ่มงาน', 'Starts'), t('1 ก.พ.', 'Feb 1')]]} /><p className="ld-sec">{t('ต้องเตรียม', 'To prepare')}</p><Chips o={[t('โน้ตบุ๊ก', 'Laptop'), t('อีเมล', 'Email'), t('บัตรเข้าตึก', 'Badge')]} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('รออนุมัติ', 'To approve')} ic="user-check" cta={t('อนุมัติ', 'Approve')} ctaIc="check" tap><It ic="user" t={t('คุณมาย ฝ่ายขาย', 'Maya, Sales')} s={t('เริ่ม 1 ก.พ.', 'Starts Feb 1')} isNew /><Time o={[t('ฝ่ายบุคคลส่งเรื่อง', 'Sent by HR'), t('ผู้จัดการฝ่ายขาย', 'Sales manager'), t('ฝ่ายไอที', 'IT')]} n={1} /></Ph>
            : <Ph c={c} title={t('พนักงานใหม่', 'New employee')} back><Done t={t('พร้อมเริ่มงาน', 'Ready to start')} s={t('ทุกฝ่ายได้รับเรื่องแล้ว', 'Every team has been told')} />{sys.map(([ic, l], i) => <It key={l} ic={ic} t={l} tag={t('แล้ว', 'Done')} tone="ok" i={i} />)}</Ph>,
        pad: <Pad c={c} title={t('ระบบกลางของบริษัท', 'Company hub')} live={t('เชื่อมต่ออยู่', 'Connected')} nav={OFFICE} cols="1fr 1fr">
          <Col h={t('เส้นทางอนุมัติ', 'Approval path')} ic="route"><Time o={[t('ฝ่ายบุคคลส่งเรื่อง', 'Sent by HR'), t('ผู้จัดการฝ่ายขายอนุมัติ', 'Sales manager approves'), t('ไอทีเปิดสิทธิ์', 'IT opens access'), t('พร้อมเริ่มงาน', 'Ready to start')]} n={[1, 2, 4][s]} /><Card><p className="ld-sec">{t('ความคืบหน้า', 'Progress')}</p><Prog v={[25, 50, 100][s]} /></Card></Col>
          <Col h={t('ระบบที่เชื่อมกัน', 'Connected systems')} ic="plug-connected">{sys.map(([ic, l], i) => <It key={l} ic={ic} t={l} tag={s === 2 || i === 0 ? t('อัปเดตแล้ว', 'Updated') : t('รอ', 'Waiting')} tone={s === 2 || i === 0 ? 'ok' : undefined} on={s === 2} i={i} />)}</Col>
        </Pad>,
      }
    },
  },

  cybersecurity: {
    caps: [['ระบบเจอการล็อกอินที่ผิดปกติ', 'An unusual login is spotted'], ['คุณกดบล็อกได้จากมือถือ', 'You block it from your phone'], ['บัญชีปลอดภัย มีบันทึกครบ', 'The account is safe and logged']],
    view: (s, t) => {
      const c = '#5A4BD6'
      return {
        phone: s === 0
          ? <Ph c={c} title={t('แจ้งเตือนความปลอดภัย', 'Security alert')} ic="shield" cta={t('ไม่ใช่ฉัน บล็อกเลย', 'Not me. Block it')} ctaIc="lock" tap><It ic="alert-triangle" t={t('มีคนล็อกอินจากที่ใหม่', 'Login from a new place')} s={t('เมื่อครู่นี้', 'Just now')} isNew /><Kv rows={[[t('บัญชี', 'Account'), 'admin'], [t('ที่ไหน', 'Where'), t('ต่างประเทศ', 'Another country')], [t('เครื่อง', 'Device'), t('ไม่เคยใช้', 'Never seen')]]} /><p>{t('ใช่คุณหรือเปล่า', 'Was this you?')}</p></Ph>
          : s === 1
            ? <Ph c={c} title={t('กำลังป้องกัน', 'Protecting')} ic="lock" cta={t('ตั้งรหัสผ่านใหม่', 'Reset password')} tap><Time o={[t('บล็อกเครื่องนั้น', 'Block the device'), t('ออกจากระบบทุกเครื่อง', 'Sign out everywhere'), t('ตั้งรหัสใหม่', 'Reset the password')]} n={2} /><Prog v={66} /></Ph>
            : <Ph c={c} title={t('ความปลอดภัย', 'Security')} ic="shield-check"><Done ic="shield-check" t={t('บัญชีปลอดภัยแล้ว', 'Account is safe')} s={t('เปิดยืนยันสองขั้นตอนแล้ว', 'Two-step sign-in is on')} /><It ic="file-text" t={t('บันทึกเหตุการณ์', 'Incident report')} s={t('พร้อมส่งให้ทีม', 'Ready to share')} /></Ph>,
        pad: <Pad c={c} title={t('ศูนย์เฝ้าระวัง', 'Security center')} live={t('เฝ้าดูอยู่', 'Watching')} nav={['shield-check', 'users', 'server', 'file-text']} cols="1.3fr 1fr">
          <Col h={t('การเข้าใช้ล่าสุด', 'Recent logins')} ic="login"><It ic="world" t={t('admin · ต่างประเทศ', 'admin · another country')} s={t('เครื่องไม่รู้จัก', 'Unknown device')} tag={s ? t('บล็อกแล้ว', 'Blocked') : t('น่าสงสัย', 'Suspicious')} tone={s ? 'ok' : 'bad'} isNew={s === 0} on /><It ic="device-laptop" t={t('แนน · สำนักงาน', 'Anna · office')} tag={t('ปกติ', 'Normal')} tone="ok" /><It ic="device-mobile" t={t('ต้น · มือถือ', 'Tom · phone')} tag={t('ปกติ', 'Normal')} tone="ok" /></Col>
          <Col h={t('สถานะ', 'Status')} ic="shield"><It ic="key" t={t('รหัสผ่าน', 'Password')} tag={s === 2 ? t('ตั้งใหม่แล้ว', 'Reset') : t('ต้องเปลี่ยน', 'Change')} tone={s === 2 ? 'ok' : 'wait'} /><It ic="device-mobile" t={t('ยืนยันสองขั้น', 'Two-step sign-in')} tag={s === 2 ? t('เปิด', 'On') : t('ปิด', 'Off')} tone={s === 2 ? 'ok' : 'wait'} /><It ic="database" t={t('สำรองข้อมูล', 'Backup')} tag={t('พร้อม', 'Ready')} tone="ok" /><Prog v={[40, 70, 100][s]} /></Col>
        </Pad>,
      }
    },
  },

  'pdpa-compliance': {
    caps: [['ลูกค้าเลือกได้ว่าจะให้ข้อมูลอะไร', 'Customers choose what they share'], ['ขอดูหรือลบข้อมูลของตัวเองได้', 'They can ask to see or delete it'], ['ทีมทำตามคำขอและมีหลักฐาน', 'Your team acts and keeps a record']],
    view: (s, t) => {
      const c = '#5A4BD6'
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ความเป็นส่วนตัว', 'Your privacy')} ic="lock" cta={t('บันทึกตัวเลือก', 'Save my choices')} tap><p>{t('เลือกได้เอง เปลี่ยนทีหลังได้', 'It is up to you. Change it any time.')}</p><It ic="settings" t={t('จำเป็นต่อการใช้งาน', 'Needed to work')} tag={t('เปิดเสมอ', 'Always on')} /><It ic="mail" t={t('รับข่าวสาร', 'News and offers')} tag={t('ยินยอม', 'Yes')} tone="ok" /><It ic="chart-bar" t={t('วิเคราะห์การใช้งาน', 'Analytics')} tag={t('ไม่ยินยอม', 'No')} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('ข้อมูลของฉัน', 'My data')} back cta={t('ขอลบข้อมูล', 'Request deletion')} ctaIc="trash" tap><Kv rows={[[t('ชื่อ', 'Name'), t('คุณแนน', 'Anna')], [t('อีเมล', 'Email'), 'a•••@mail.com'], [t('เบอร์โทร', 'Phone'), '08•-•••-••21']]} /><It ic="download" t={t('ขอสำเนาข้อมูล', 'Get a copy')} /><It ic="edit" t={t('แก้ไขข้อมูล', 'Correct my data')} /></Ph>
            : <Ph c={c} title={t('คำขอของฉัน', 'My request')} back><Done t={t('ลบข้อมูลแล้ว', 'Data deleted')} s={t('ส่งหลักฐานทางอีเมลแล้ว', 'Confirmation sent by email')} /><Time o={[t('รับคำขอ', 'Received'), t('ยืนยันตัวตน', 'Identity checked'), t('ลบข้อมูล', 'Deleted')]} n={3} /></Ph>,
        pad: <Pad c={c} title={t('คำขอเรื่องข้อมูล', 'Privacy requests')} live={t('มีบันทึกครบ', 'All logged')} nav={['shield-check', 'users', 'file-text', 'settings']} cols="1.3fr 1fr">
          <Col>{s > 0 && <It ic="trash" t={t('ขอลบข้อมูล · คุณแนน', 'Delete data · Anna')} s={t('วันนี้', 'Today')} tag={s === 2 ? t('เสร็จแล้ว', 'Done') : t('กำลังทำ', 'In progress')} tone={s === 2 ? 'ok' : 'wait'} isNew />}<It ic="download" t={t('ขอสำเนา · คุณต้น', 'Copy of data · Tom')} s={t('เมื่อวาน', 'Yesterday')} tag={t('เสร็จแล้ว', 'Done')} tone="ok" /><It ic="edit" t={t('แก้ข้อมูล · คุณมด', 'Correction · Mia')} s={t('2 วันก่อน', '2 days ago')} tag={t('เสร็จแล้ว', 'Done')} tone="ok" /></Col>
          <Col h={t('ความยินยอม', 'Consent')} ic="checks"><Card><div className="ld-kv"><span>{t('รับข่าวสาร', 'News')}</span><b>{t('ยินยอม', 'Yes')}</b></div><div className="ld-kv"><span>{t('วิเคราะห์', 'Analytics')}</span><b>{t('ไม่ยินยอม', 'No')}</b></div></Card><It ic="history" t={t('บันทึกเวลาไว้', 'Time recorded')} s={t('ใคร เมื่อไร อนุญาตอะไร', 'Who, when and what')} on={s === 0} /></Col>
        </Pad>,
      }
    },
  },

  'cloud-services-migration': {
    caps: [['ดูว่าระบบไหนย้ายก่อน', 'See what moves first'], ['ย้ายทีละส่วน ร้านยังขายได้', 'Move piece by piece while you stay open'], ['ย้ายครบ เข้าใช้ได้ทุกที่', 'All moved, reachable from anywhere']],
    view: (s, t) => {
      const c = '#5A4BD6', sys: [string, string][] = [['shopping-cart', t('ระบบขาย', 'Sales')], ['package', t('คลังสินค้า', 'Stock')], ['receipt', t('บัญชี', 'Accounts')], ['photo', t('ไฟล์และรูป', 'Files')]]
      const n = [0, 2, 4][s]
      return {
        phone: s < 2
          ? <Ph c={c} title={t('แผนย้ายระบบ', 'Move plan')} sub={s ? t('กำลังย้าย', 'Moving now') : t('คืนวันเสาร์', 'Saturday night')} ic="cloud" cta={s ? undefined : t('เริ่มย้าย', 'Start the move')} tap={s === 0}><Prog v={s ? 50 : 3} />{sys.map(([ic, l], i) => <It key={l} ic={ic} t={l} tag={i < n ? t('ย้ายแล้ว', 'Moved') : i === n && s ? t('กำลังย้าย', 'Moving') : t('รอ', 'Waiting')} tone={i < n ? 'ok' : i === n && s ? 'c' : undefined} i={i} />)}{s === 1 && <It ic="building-store" t={t('หน้าร้านยังเปิดอยู่', 'The shop is still open')} isNew />}</Ph>
          : <Ph c={c} title={t('ระบบใหม่', 'New system')} ic="cloud"><Done ic="cloud-check" t={t('ย้ายครบแล้ว', 'Everything is moved')} s={t('มีสำรองข้อมูลทุกคืน', 'Backed up every night')} /><It ic="device-mobile" t={t('เข้าใช้จากมือถือได้', 'Works on your phone')} tag={t('พร้อม', 'Ready')} tone="ok" /><It ic="history" t={t('กู้ข้อมูลย้อนหลังได้', 'Restore from backup')} tag={t('พร้อม', 'Ready')} tone="ok" /></Ph>,
        pad: <Pad c={c} title={t('ย้ายระบบ', 'System move')} live={s === 2 ? t('เสร็จแล้ว', 'Complete') : t('กำลังดำเนินการ', 'In progress')} nav={['cloud', 'server', 'shield-check', 'settings']} cols="1fr 1fr">
          <Col h={t('เครื่องเดิมที่ร้าน', 'Old server')} ic="server">{sys.slice(n).map(([ic, l]) => <It key={l} ic={ic} t={l} tag={t('รอย้าย', 'To move')} />)}{s === 2 && <Card><p>{t('ปิดเครื่องเดิมได้แล้ว', 'The old server can be switched off')}</p></Card>}</Col>
          <Col h={t('บนคลาวด์', 'In the cloud')} ic="cloud">{sys.slice(0, n).map(([ic, l], i) => <It key={l} ic={ic} t={l} tag={t('ใช้งานได้', 'Running')} tone="ok" isNew={i >= n - 2} />)}{s === 0 && <Card><p>{t('เตรียมที่ไว้พร้อมแล้ว', 'Space is ready')}</p><Prog v={100} /></Card>}</Col>
        </Pad>,
      }
    },
  },

  'cloud-devops': {
    caps: [['ทีมส่งงานใหม่ ระบบทดสอบให้', 'New code is tested automatically'], ['กดปล่อยงานจากมือถือ', 'Approve the release from your phone'], ['ขึ้นจริงแล้ว ถ้ามีปัญหาย้อนกลับได้', 'It goes live, and can be rolled back']],
    view: (s, t) => {
      const c = '#5A4BD6', st = [t('สร้างงาน', 'Build'), t('ทดสอบ', 'Test'), t('รออนุมัติ', 'Approval'), t('ขึ้นจริง', 'Live')]
      return {
        phone: s < 2
          ? <Ph c={c} title={t('เวอร์ชัน 2.4', 'Version 2.4')} sub={s ? t('พร้อมปล่อย', 'Ready to release') : t('กำลังทดสอบ', 'Testing')} ic="rocket" cta={s ? t('ปล่อยเลย', 'Release now') : undefined} ctaIc="rocket" tap={s === 1}><Time o={st} n={s + 1} /><It ic="checks" t={t('ทดสอบผ่าน', 'Tests passed')} r={s ? '48/48' : '31/48'} i={1} /><Prog v={s ? 100 : 64} /><It ic="history" t={t('ย้อนกลับได้', 'Can roll back')} s={t('เวอร์ชัน 2.3 เก็บไว้', 'Version 2.3 is kept')} i={2} /></Ph>
          : <Ph c={c} title={t('เวอร์ชัน 2.4', 'Version 2.4')} ic="rocket"><Done ic="rocket" t={t('ขึ้นจริงแล้ว', 'Now live')} s={t('ลูกค้าใช้งานได้ปกติ', 'Customers are using it normally')} /><It ic="activity" t={t('ระบบทำงานปกติ', 'Everything is healthy')} tag={t('ปกติ', 'Healthy')} tone="ok" /></Ph>,
        pad: <Pad c={c} title={t('เส้นทางปล่อยงาน', 'Release pipeline')} live={t('ทำงานอยู่', 'Running')} nav={['git-branch', 'server', 'activity', 'settings']}>
          <Col><div className="ld-grid" style={{ ['--n' as string]: 4 }}>{st.map((x, i) => <It key={x} ic={['package', 'checks', 'user-check', 'rocket'][i]} t={x} s={i < s + 1 || s === 2 ? t('ผ่าน', 'Done') : i === s + 1 ? t('กำลังทำ', 'Now') : t('รอ', 'Next')} on={s < 2 ? i === s + 1 : i === 3} />)}</div><Card><p className="ld-sec">{t('ความเร็วเว็บ', 'Response time')}</p><Bars v={[40, 42, 38, 44, 41, 39, 43, 40, 38, 36, 34, 33]} h={105} /></Card><div className="ld-grid"><It ic="server" t={t('เซิร์ฟเวอร์ 1', 'Server 1')} tag={s === 2 ? '2.4' : '2.3'} tone="ok" /><It ic="server" t={t('เซิร์ฟเวอร์ 2', 'Server 2')} tag={s === 2 ? '2.4' : '2.3'} tone="ok" /></div></Col>
        </Pad>,
      }
    },
  },

  'application-modernization': {
    caps: [['ระบบเก่าใช้ยาก เปิดได้แค่ในออฟฟิศ', 'The old system is slow and office-only'], ['ย้ายทีละหน้า งานไม่สะดุด', 'Replace it one screen at a time'], ['ระบบใหม่ใช้ได้บนมือถือ ข้อมูลเดิมครบ', 'The new one works on phones, data intact']],
    view: (s, t) => {
      const c = s === 0 ? '#5b5670' : '#5A4BD6', mods = t('ลูกค้า,ออเดอร์,คลัง,รายงาน', 'Customers,Orders,Stock,Reports').split(','), n = [0, 2, 4][s]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ระบบเดิม', 'Old system')} web="192.168.1.20"><div style={{ border: '1px solid #999', background: '#dcdae6', fontSize: 'calc(8*var(--u))', padding: '3%', lineHeight: 1.9 }}>{['CUST_ID 000412', 'ORD_NO  88213', 'QTY 1   AMT 1290.00', 'STATUS  P', 'WHS  01   BIN A-04'].map((x) => <div key={x} style={{ borderBottom: '1px solid #aaa', whiteSpace: 'pre' }}>{x}</div>)}</div><It ic="zoom-in" t={t('ตัวเล็ก กดยาก', 'Tiny and hard to tap')} /><It ic="wifi-off" t={t('นอกออฟฟิศเปิดไม่ได้', 'No access outside the office')} /></Ph>
          : <Ph c={c} title={t('ออเดอร์ #88213', 'Order #88213')} sub={t('หน้าใหม่', 'New screen')} ic="package" cta={s === 1 ? t('อัปเดตสถานะ', 'Update status') : undefined} tap={s === 1}><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s={t('จำนวน 1', 'Qty 1')} r={t('฿1,290', '$49')} /><Kv rows={[[t('ลูกค้า', 'Customer'), t('คุณแนน', 'Anna')], [t('ที่เก็บ', 'Shelf'), 'A-04']]} /><Time o={[t('รับออเดอร์', 'Received'), t('แพ็กของ', 'Packed'), t('ส่งแล้ว', 'Shipped')]} n={s + 1} />{s === 2 && <It ic="check" t={t('บันทึกแล้ว', 'Saved')} isNew />}</Ph>,
        pad: <Pad c="#5A4BD6" title={t('ย้ายจากระบบเดิม', 'Moving off the old system')} live={`${n}/4`} nav={['layout-dashboard', 'package', 'database', 'settings']} cols="1.15fr 1fr">
          <Col h={t('แต่ละส่วน', 'Modules')} ic="layout-grid">{mods.map((m, i) => <It key={m} ic={['users', 'shopping-cart', 'package', 'chart-bar'][i]} t={m} tag={i < n ? t('ระบบใหม่', 'New') : t('ระบบเดิม', 'Old')} tone={i < n ? 'ok' : undefined} on={i === n - 1} i={i} />)}</Col>
          <Col h={t('ข้อมูล', 'Data')} ic="database"><Card><div className="ld-kv"><span>{t('ลูกค้าในระบบเดิม', 'Customers, old')}</span><b>4,120</b></div><div className="ld-kv"><span>{t('ลูกค้าในระบบใหม่', 'Customers, new')}</span><b>{s ? '4,120' : '0'}</b></div><Prog v={[2, 50, 100][s]} /></Card>{s > 0 && <It ic="checks" t={t('ข้อมูลตรงกัน', 'The data matches')} s={t('ตรวจทั้งสองระบบแล้ว', 'Checked on both sides')} tone="ok" isNew />}<Card><Bars v={[30, 45, 40, 62, 70, 84]} h={50} /></Card></Col>
        </Pad>,
      }
    },
  },
}
