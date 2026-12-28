import { Bars, Cal, Card, Chips, Col, Done, Hero, It, Kpis, Kv, Msg, Pad, Ph, Prods, Time, Wave } from './parts'
import type { Demo } from './LiveDemo'

const SHOP = ['layout-dashboard', 'shopping-cart', 'package', 'users', 'chart-bar']

// A restaurant site with a menu, call, LINE and map buttons only: that is what the monthly plan includes.
const restaurant = (us: boolean): Demo => {
  const c = '#8A3A1E'
  return {
    caps: us
      ? [['ลูกค้าเปิดเว็บร้านจากมือถือ', 'A customer opens your site on their phone'], ['ดูเมนูและราคาได้ทันที', 'They see the menu and prices right away'], ['กดโทรหรือเปิดแผนที่มาที่ร้าน', 'One tap to call or get directions']]
      : [['ลูกค้าเปิดเว็บร้านจากมือถือ', 'A customer opens your site on their phone'], ['ดูเมนูและราคาได้เอง ไม่ต้องทักถาม', 'They see the menu and prices without asking'], ['กดปุ่มเดียว ทัก LINE โทร หรือเปิดแผนที่', 'One tap for LINE, a call or the map']],
    view: (s, t) => {
      const name = us ? 'Sample Thai Kitchen' : t('ครัวตัวอย่าง', 'Sample Thai Kitchen')
      const url = us ? 'samplethaikitchen.example' : 'kruatuayang.example'
      const hours = us ? 'Open daily, 11 am to 9 pm' : t('เปิดทุกวัน 10.00–21.00 น.', 'Open daily, 10 am to 9 pm')
      const dishes: [string, string, string][] = us
        ? [['padthai', 'Pad Thai', '$16'], ['greencurry', 'Green Curry', '$17'], ['mango', 'Mango Sticky Rice', '$10'], ['thaitea', 'Thai Iced Tea', '$6']]
        : [['gaengsom', t('แกงส้มปลากะพง', 'Sea bass sour curry'), '฿180'], ['khuakling', t('คั่วกลิ้งหมู', 'Khua kling pork'), '฿120'], ['liang', t('ใบเหลียงผัดไข่', 'Liang leaves with egg'), '฿100'], ['fish', t('ปลาทอดกระเทียม', 'Garlic fried fish'), '฿280']]
      const menu = us ? 'See the menu' : t('ดูเมนู', 'See the menu')
      const act: [string, string][] = us ? [['phone', 'Call'], ['map-pin', 'Directions'], ['clock', 'Hours']] : [['brand-line', 'LINE'], ['phone', t('โทร', 'Call')], ['map-pin', t('แผนที่', 'Map')]]
      return {
        phone: s === 0
          ? <Ph c={c} title={name} web={url} cta={menu} ctaIc="tools-kitchen-2" tap><Hero img="restaurant" t={name} s={hours} h={210} /><Prods o={dishes.slice(0, 2)} /></Ph>
          : s === 1
            ? <Ph c={c} title={us ? 'Menu' : t('เมนูของร้าน', 'Menu')} sub={name} back>{dishes.map(([img, d, p], i) => <It key={d} img={img} t={d} r={p} i={i} tap={i === 0} />)}<It img={us ? 'liang' : 'thaitea'} t={us ? 'Stir-fried Greens' : t('ชาไทยเย็น', 'Thai iced tea')} r={us ? '$13' : '฿45'} i={4} /></Ph>
            : <Ph c={c} title={name} sub={hours} img="restaurant" cta={act[0][1]} ctaIc={act[0][0]} tap><Hero img={dishes[0][0]} t={dishes[0][1]} s={dishes[0][2]} h={200} />{act.map(([ic, l], i) => <It key={l} ic={ic} t={l} s={[us ? 'Talk to the restaurant' : t('ทักถามร้านได้เลย', 'Message the restaurant'), us ? 'Open in Maps' : t('โทรหาร้าน', 'Call the restaurant'), us ? hours : t('เปิดทางไปร้าน', 'Get directions')][i]} i={i} />)}</Ph>,
        pad: <Pad c={c} web={url} cols={s === 0 ? '1fr' : '1fr 1.15fr'}>
          {s === 0
            ? <Col><Hero img="restaurant" t={name} s={hours} h={165} /><Prods n={4} o={dishes} ar="1/.62" /></Col>
            : <><Col><Hero img={s === 1 ? 'restaurant' : dishes[0][0]} t={s === 1 ? name : dishes[0][1]} s={s === 1 ? hours : dishes[0][2]} h={s === 1 ? 170 : 210} /><Chips o={act.map((a) => a[1])} on={s === 2 ? 0 : undefined} /></Col>
              <Col h={us ? 'Menu' : t('เมนูแนะนำ', 'Popular dishes')} ic="tools-kitchen-2">{dishes.map(([img, d, p], i) => <It key={d} img={img} t={d} r={p} i={i} on={s === 2 && i === 0} />)}</Col></>}
        </Pad>,
      }
    },
  }
}

const booking = (d: string[]) => d

export const SHOP_SCENES: Record<string, Demo> = {
  'monthly-website': restaurant(false),
  'thai-restaurant-marketing-usa': restaurant(true),

  ecommerce: {
    caps: [['ลูกค้าเลือกสินค้าบนมือถือ', 'A customer picks a product on their phone'], ['จ่ายเงินให้จบในหน้าเดียว', 'They check out and pay on one page'], ['ออเดอร์เด้งเข้าร้านและตัดสต็อกให้', 'The order lands in your shop and stock updates']],
    view: (s, t) => {
      const c = '#5A4BD6', p = t('฿1,290', '$49')
      const orders = <><It img="mug" t={t('แก้วเซรามิก × 2', 'Ceramic mug × 2')} s="#1042" tag={t('กำลังแพ็ก', 'Packing')} tone="wait" /><It img="sneakers" t={t('รองเท้าผ้าใบ', 'Canvas sneakers')} s="#1041" tag={t('ส่งแล้ว', 'Shipped')} tone="ok" /><It img="serum" t={t('เซรั่มบำรุงผิว', 'Skin serum')} s="#1040" tag={t('ส่งแล้ว', 'Shipped')} tone="ok" /></>
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ร้านตัวอย่าง', 'Sample Store')} sub={t('สินค้ามาใหม่', 'New in')} ic="building-store"><Chips o={[t('ทั้งหมด', 'All'), t('กระเป๋า', 'Bags'), t('ของใช้', 'Home')]} on={0} /><Prods o={[['bag', t('กระเป๋าหนัง', 'Leather tote'), p], ['mug', t('แก้วเซรามิก', 'Ceramic mug'), t('฿350', '$18')], ['serum', t('เซรั่ม', 'Skin serum'), t('฿590', '$24')], ['sneakers', t('ผ้าใบ', 'Sneakers'), t('฿990', '$59')]]} tap={0} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('ชำระเงิน', 'Checkout')} back cta={`${t('จ่าย', 'Pay')} ${p}`} ctaIc="lock" tap><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s={t('สีน้ำตาล · 1 ใบ', 'Tan · Qty 1')} r={p} /><Kv rows={[[t('ค่าส่ง', 'Shipping'), t('ฟรี', 'Free')], [t('ยอดรวม', 'Total'), p]]} /><It ic="qrcode" t={t('พร้อมเพย์', 'Apple Pay')} s={t('สแกนจ่ายได้เลย', 'Pay in one tap')} on i={1} /><It ic="credit-card" t={t('บัตรเครดิต', 'Credit card')} i={2} /></Ph>
            : <Ph c={c} title={t('คำสั่งซื้อ #1043', 'Order #1043')} back><Done t={t('จ่ายเงินแล้ว', 'Payment received')} s={t('ร้านกำลังเตรียมของ', 'Your order is being packed')} /><Time o={[t('รับออเดอร์แล้ว', 'Order received'), t('กำลังแพ็ก', 'Packing'), t('ส่งของ', 'Shipped')]} n={1} /><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={p} /></Ph>,
        pad: <Pad c={c} title={t('ออเดอร์วันนี้', 'Orders today')} live={t('อัปเดตสด', 'Live')} nav={SHOP} at={1} cols="1.4fr 1fr">
          <Col>{s === 2 && <It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s="#1043" tag={t('ออเดอร์ใหม่', 'New order')} tone="c" isNew />}{orders}</Col>
          <Col><Kpis o={[[s === 2 ? '13' : '12', t('ออเดอร์', 'Orders')]]} /><Card><p className="ld-sec">{t('ยอดขาย 7 วัน', 'Sales, 7 days')}</p><Bars v={[42, 55, 48, 70, 62, 84, s === 2 ? 96 : 78]} h={80} /></Card><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s={t(`เหลือ ${s === 2 ? 7 : 8} ใบ`, `${s === 2 ? 7 : 8} left`)} on={s === 2} /></Col>
        </Pad>,
      }
    },
  },

  'line-mini-apps': {
    caps: [['ลูกค้าทักร้านใน LINE แล้วกดเปิดเมนู', 'A customer opens your menu inside LINE'], ['สั่งของได้เลย ไม่ต้องโหลดแอป', 'They order there, with no app to install'], ['ร้านเห็นออเดอร์ ลูกค้าได้แต้ม', 'You see the order and they earn points']],
    view: (s, t) => {
      const c = '#067A3A'
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ร้านกาแฟตัวอย่าง', 'Sample Coffee')} sub="LINE Official Account" ic="coffee" back cta={t('เปิดเมนู', 'Open menu')} ctaIc="tools-kitchen-2" tap><Msg me i={0}>{t('วันนี้มีอะไรบ้างคะ', 'What do you have today?')}</Msg><Msg i={1}>{t('กดดูเมนูด้านล่างได้เลยค่ะ', 'Tap the menu below to see everything')}</Msg><Prods o={[['thaitea', t('ชาไทยเย็น', 'Thai iced tea'), t('฿55', '$5')], ['coffee', t('เมล็ดกาแฟ', 'Coffee beans'), t('฿320', '$16')]]} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('สั่งเครื่องดื่ม', 'Order drinks')} sub={t('เปิดอยู่ใน LINE', 'Running inside LINE')} back cta={t('สั่งเลย ฿110', 'Order $10')} tap><Hero img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} s={t('ฟรีท็อปปิง 1 อย่าง', 'One free topping')} h={170} /><Chips o={[t('หวานน้อย', 'Less sweet'), t('ปกติ', 'Regular')]} on={0} /><It ic="plus" t={t('จำนวน', 'Quantity')} r="2" /></Ph>
            : <Ph c={c} title={t('ร้านกาแฟตัวอย่าง', 'Sample Coffee')} sub="LINE Official Account" ic="coffee" back><Msg i={0}>{t('รับออเดอร์แล้วค่ะ ชาไทยเย็น 2 แก้ว', 'Order received: 2 Thai iced teas')}</Msg><Msg i={1}>{t('เสร็จแล้วจะแจ้งในแชตนี้นะคะ', "We'll message you here when it's ready")}</Msg><Card i={6}><p className="ld-sec"><i className="ti ti-gift" />{t('แต้มของคุณ 9/10', 'Your points 9/10')}</p><div className="ld-prog" style={{ marginTop: '3%' }}><i style={{ width: '90%' }} /></div></Card></Ph>,
        pad: <Pad c={c} title={t('คิวหน้าร้าน', 'Shop queue')} live={t('เชื่อมกับ LINE', 'Connected to LINE')} nav={SHOP} at={1} cols="1.35fr 1fr">
          <Col h={t('กำลังทำ', 'In progress')} ic="coffee">{s === 2 && <It img="thaitea" t={t('ชาไทยเย็น × 2', 'Thai iced tea × 2')} s={t('หวานน้อย · รับที่ร้าน', 'Less sweet · Pick up')} tag={t('ใหม่', 'New')} tone="c" isNew />}<It img="coffee" t={t('เมล็ดกาแฟ', 'Coffee beans')} s={t('คุณมาย', 'Maya')} tag={t('กำลังแพ็ก', 'Packing')} tone="wait" /><It img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} s={t('คุณต้น', 'Tom')} tag={t('เสร็จแล้ว', 'Ready')} tone="ok" /></Col>
          <Col h={t('สมาชิก', 'Members')} ic="users"><Kpis o={[[s === 2 ? '249' : '248', t('คนสะสมแต้ม', 'Collecting points')]]} /><It ic="gift" t={t('แลกฟรี 1 แก้ว', 'One free drink')} s={t('ครบ 10 แต้ม', 'At 10 points')} /><It ic="bell" t={t('แจ้งเตือนในแชต', 'Chat updates')} tag={t('เปิด', 'On')} tone="ok" /></Col>
        </Pad>,
      }
    },
  },

  'mobile-apps': {
    caps: [['เปิดแอป เห็นของที่สั่งประจำ', 'Open the app and see your usual order'], ['สั่งซ้ำได้ในไม่กี่แตะ', 'Reorder in a few taps'], ['ร้านรับออเดอร์ แอปแจ้งสถานะให้', 'The shop gets it and the app tracks it']],
    view: (s, t) => {
      const c = '#0F6B6B', p = t('฿165', '$14')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('สวัสดี คุณแนน', 'Hi, Anna')} sub={t('รับที่สาขาใกล้คุณ', 'Pick up near you')} ic="user"><Hero img="padthai" t={t('สั่งซ้ำแบบเดิม', 'Your usual')} s={t('ผัดไทยกุ้ง + ชาไทย', 'Pad Thai + Thai tea')} h={180} /><Prods o={[['greencurry', t('แกงเขียวหวาน', 'Green curry'), t('฿130', '$13')], ['mango', t('ข้าวเหนียวมะม่วง', 'Mango rice'), t('฿90', '$8')]]} tap={0} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('ตะกร้า', 'Your bag')} back cta={`${t('สั่งเลย', 'Place order')} ${p}`} tap><It img="padthai" t={t('ผัดไทยกุ้ง', 'Shrimp Pad Thai')} r={t('฿120', '$10')} i={0} /><It img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} r={t('฿45', '$4')} i={1} /><Chips o={[t('รับตอนนี้', 'Now'), '12:30', '13:00']} on={1} /><Kv rows={[[t('ยอดรวม', 'Total'), p]]} /></Ph>
            : <Ph c={c} title={t('ออเดอร์ของคุณ', 'Your order')} back><Hero img="padthai" t={t('กำลังทำให้คุณ', 'Being made now')} s={t('รับได้ 12:30', 'Ready at 12:30')} h={160} /><Time o={[t('ร้านรับออเดอร์', 'Accepted'), t('กำลังทำ', 'Cooking'), t('พร้อมรับ', 'Ready')]} n={2} /><It ic="bell" t={t('จะแจ้งเมื่ออาหารเสร็จ', "We'll notify you when it's ready")} isNew /></Ph>,
        pad: <Pad c={c} title={t('ครัว', 'Kitchen')} live={t('อัปเดตสด', 'Live')} nav={['tools-kitchen-2', 'clock', 'chart-bar', 'settings']} cols="1fr 1fr">
          <Col h={t('ต้องทำ', 'To make')} ic="flame">{s === 2 && <It img="padthai" t={t('ผัดไทยกุ้ง', 'Shrimp Pad Thai')} s={t('แนน · รับ 12:30', 'Anna · 12:30')} tag="A24" tone="c" isNew />}<It img="greencurry" t={t('แกงเขียวหวาน', 'Green curry')} s={t('บอย · รับ 12:20', 'Ben · 12:20')} tag="A23" tone="wait" /><It img="liang" t={t('ผัดผัก', 'Stir-fried greens')} s={t('มด · รับ 12:15', 'Mia · 12:15')} tag="A22" tone="wait" /></Col>
          <Col h={t('พร้อมรับ', 'Ready')} ic="check"><It img="mango" t={t('ข้าวเหนียวมะม่วง', 'Mango rice')} s="A21" tag={t('แจ้งแล้ว', 'Notified')} tone="ok" /><It img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} s="A20" tag={t('รับแล้ว', 'Picked up')} tone="ok" /><Card><p className="ld-sec">{t('ออเดอร์แต่ละชั่วโมง', 'Orders by hour')}</p><Bars v={[25, 48, 90, 70, 38]} on={2} h={70} /></Card></Col>
        </Pad>,
      }
    },
  },

  'web-development': {
    caps: [['หน้าเว็บเปิดเร็วและพอดีทุกจอ', 'The site loads fast and fits every screen'], ['ลูกค้าเลือกวันที่ต้องการ', 'A guest picks their dates'], ['คำขอเข้าถึงทีมคุณทันที', 'The request reaches your team at once']],
    view: (s, t) => {
      const c = '#1E5A7A', url = 'samplehotel.example'
      const name = t('โรงแรมตัวอย่าง', 'Sample Hotel')
      return {
        phone: s === 0
          ? <Ph c={c} title={name} web={url} cta={t('เช็กวันว่าง', 'Check dates')} ctaIc="calendar" tap><Hero img="hotel" t={name} s={t('ห้องริมสระ เงียบสบาย', 'Quiet poolside rooms')} h={250} /><Chips o={[t('สระว่ายน้ำ', 'Pool'), t('อาหารเช้า', 'Breakfast'), 'Wi-Fi']} /><p>{t('จองตรงกับโรงแรม คุยกับทีมเราได้เลย', 'Book direct and talk to our own team.')}</p></Ph>
          : s === 1
            ? <Ph c={c} title={t('เลือกวันเข้าพัก', 'Choose dates')} back cta={t('ส่งคำขอจอง', 'Send request')} tap><It img="hotel" t={t('ห้องริมสระ', 'Poolside room')} s={t('2 คน · อาหารเช้า', '2 guests · Breakfast')} /><p className="ld-sec">{t('มกราคม', 'January')}</p><Chips o={['14', '15', '16', '17', '18', '19', '20']} on={2} /><Kv rows={[[t('เข้าพัก', 'Check in'), t('16 ม.ค.', 'Jan 16')], [t('ออก', 'Check out'), t('18 ม.ค.', 'Jan 18')], [t('จำนวนคืน', 'Nights'), '2']]} /></Ph>
            : <Ph c={c} title={name} back><Done t={t('ส่งคำขอแล้ว', 'Request sent')} s={t('ทีมโรงแรมจะยืนยันให้คุณ', 'The hotel will confirm with you')} /><Kv rows={[[t('ห้อง', 'Room'), t('ริมสระ', 'Poolside')], [t('วันที่', 'Dates'), t('16–18 ม.ค.', 'Jan 16–18')]]} /><Hero img="hotel" t={t('แล้วพบกัน', 'See you soon')} h={140} /></Ph>,
        pad: s < 2
          ? <Pad c={c} web={url}><Col><Hero img="hotel" t={s ? t('ห้องริมสระ', 'Poolside room') : name} s={t('พักผ่อนริมสระ ใกล้เมือง', 'A calm stay by the pool, close to town')} h={s ? 190 : 225} />{s ? <div className="ld-grid" style={{ ['--n' as string]: 3 }}><It ic="calendar" t={t('16 ม.ค.', 'Jan 16')} s={t('เข้าพัก', 'Check in')} on /><It ic="calendar" t={t('18 ม.ค.', 'Jan 18')} s={t('ออก', 'Check out')} on /><It ic="users" t={t('2 คน', '2 guests')} s={t('ผู้เข้าพัก', 'Guests')} /></div> : <div className="ld-grid" style={{ ['--n' as string]: 3 }}><It ic="pool" t={t('สระว่ายน้ำ', 'Pool')} /><It ic="coffee" t={t('อาหารเช้า', 'Breakfast')} /><It ic="map-pin" t={t('ใกล้เมือง', 'Near town')} /></div>}</Col></Pad>
          : <Pad c={c} title={t('คำขอจองห้อง', 'Booking requests')} live={t('มีคำขอใหม่', 'New request')} nav={['calendar', 'bed', 'users', 'settings']} cols="1fr 1.1fr"><Col><It img="hotel" t={t('ห้องริมสระ · 2 คืน', 'Poolside · 2 nights')} s={t('16–18 ม.ค. · 2 คน', 'Jan 16–18 · 2 guests')} tag={t('ใหม่', 'New')} tone="c" isNew /><It ic="bed" t={t('ห้องสวน · 1 คืน', 'Garden · 1 night')} s={t('12 ม.ค.', 'Jan 12')} tag={t('ยืนยันแล้ว', 'Confirmed')} tone="ok" /><It ic="bed" t={t('ห้องริมสระ · 3 คืน', 'Poolside · 3 nights')} s={t('8–11 ม.ค.', 'Jan 8–11')} tag={t('ยืนยันแล้ว', 'Confirmed')} tone="ok" /></Col><Col h={t('ห้องว่าง', 'Availability')} ic="calendar"><Card><Cal days={['12', '14', '16', '17', '18']} o={[t('สวน', 'Garden'), null, `*${t('ริมสระ', 'Pool')}`, `*${t('ริมสระ', 'Pool')}`, null, null, t('ริมสระ', 'Pool'), null, null, null]} /></Card></Col></Pad>,
      }
    },
  },

  'hospital-website': {
    caps: [['คนไข้หาหมอที่ต้องการ', 'A patient finds the right doctor'], ['เลือกวันและเวลาเอง', 'They choose a day and time'], ['นัดเข้าตารางหมอทันที', "The visit goes into the doctor's schedule"]],
    view: (s, t) => {
      const c = '#0E7490', days = t('จ.,อ.,พ.,พฤ.,ศ.', 'Mon,Tue,Wed,Thu,Fri').split(',')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('โรงพยาบาลตัวอย่าง', 'Sample Hospital')} sub={t('หาหมอและนัดหมาย', 'Find a doctor')} ic="stethoscope" cta={t('ดูเวลาว่าง', 'See open times')} tap><Hero img="doctor" t={t('พญ. ตัวอย่าง ใจดี', 'Dr. Sample Hart')} s={t('อายุรแพทย์โรคหัวใจ', 'Cardiologist')} h={270} /><Chips o={[t('ไทย', 'English'), t('อังกฤษ', 'Thai'), t('ศูนย์หัวใจ', 'Heart Center')]} /></Ph>
          : s === 1
            ? <Ph c={c} title={t('เลือกเวลา', 'Choose a time')} back cta={t('ยืนยันนัด', 'Confirm visit')} tap><It img="doctor" t={t('พญ. ตัวอย่าง ใจดี', 'Dr. Sample Hart')} s={t('ศูนย์หัวใจ', 'Heart Center')} /><p className="ld-sec">{t('วัน', 'Day')}</p><Chips o={days.slice(1)} on={1} /><p className="ld-sec">{t('เวลา', 'Time')}</p><Chips o={['09:00', '10:30', '13:00', '15:30']} on={1} /></Ph>
            : <Ph c={c} title={t('นัดหมายของคุณ', 'Your visit')} back><Done t={t('นัดเรียบร้อย', 'Visit booked')} s={t('จะเตือนก่อนวันนัด', "We'll remind you before the day")} ic="calendar-check" /><Kv rows={[[t('หมอ', 'Doctor'), t('พญ. ตัวอย่าง', 'Dr. Hart')], [t('เวลา', 'Time'), t('พุธ 10:30', 'Wed 10:30')], [t('ที่', 'Where'), t('ศูนย์หัวใจ ชั้น 3', 'Heart Center, fl. 3')]]} /></Ph>,
        pad: <Pad c={c} title={t('ตารางนัดสัปดาห์นี้', "This week's schedule")} live={t('อัปเดตสด', 'Live')} nav={['calendar', 'users', 'file-text', 'settings']} cols="1.7fr 1fr">
          <Col><Card><Cal days={days} o={['09:00', null, '09:00', null, '09:00', '10:30', '10:30', s === 2 ? '*10:30' : null, null, '10:30', null, '13:00', null, '13:00', null, '15:30', null, '15:30', null, null]} /></Card></Col>
          <Col h={t('หมอวันนี้', 'On duty')} ic="stethoscope"><It img="doctor" t={t('พญ. ตัวอย่าง', 'Dr. Hart')} s={t('ศูนย์หัวใจ', 'Heart Center')} on={s > 0} />{s === 2 && <It ic="bell" t={t('นัดใหม่ พุธ 10:30', 'New: Wed 10:30')} s={t('คนไข้นัดผ่านเว็บ', 'Booked online')} isNew />}<Kpis o={[[s === 2 ? '11' : '10', t('นัดสัปดาห์นี้', 'Visits this week')]]} /></Col>
        </Pad>,
      }
    },
  },

  'ai-voice-agents': {
    caps: [['ลูกค้าโทรมา AI รับสายให้', 'A customer calls and AI answers'], ['คุยและจดรายละเอียดให้ครบ', 'It talks and writes down the details'], ['นัดเข้าปฏิทิน ทีมเห็นทันที', 'The booking lands in your calendar']],
    view: (s, t) => {
      const c = '#0B6B4A', days = booking(t('จ.,อ.,พ.,พฤ.,ศ.', 'Mon,Tue,Wed,Thu,Fri').split(','))
      const l = [t('สวัสดีค่ะ ร้านตัวอย่าง มีอะไรให้ช่วยคะ', 'Hi, Sample Restaurant. How can I help?'), t('จองโต๊ะ 4 คน วันศุกร์ หนึ่งทุ่ม', 'A table for 4 on Friday at 7 pm'), t('ได้ค่ะ ขอชื่อผู้จองด้วยนะคะ', 'Sure. What name is it under?')]
      return {
        phone: s < 2
          ? <Ph c={c} title={t('ร้านตัวอย่าง', 'Sample Restaurant')} sub={s ? '00:24' : t('กำลังโทร...', 'Calling...')} ic="phone" cta={t('วางสาย', 'End call')} grey ctaIc="phone-off" tap={s === 1}><Done ic="microphone" t={s ? t('กำลังคุยกับ AI', 'Talking with AI') : t('AI รับสายแล้ว', 'AI picked up')} /><Wave /><Msg i={0}>{l[0]}</Msg>{s === 1 && <><Msg me i={1}>{l[1]}</Msg><Msg i={2}>{l[2]}</Msg></>}</Ph>
          : <Ph c={c} title={t('ข้อความ', 'Messages')} sub={t('ร้านตัวอย่าง', 'Sample Restaurant')} ic="message-circle" back><Done t={t('จองโต๊ะแล้ว', 'Table booked')} s={t('ส่งยืนยันให้ทางข้อความ', 'Confirmed by text message')} /><Kv rows={[[t('วัน', 'Day'), t('ศุกร์ 19:00', 'Fri 7 pm')], [t('จำนวน', 'Party'), t('4 คน', '4 people')], [t('ชื่อ', 'Name'), t('คุณแนน', 'Anna')]]} /><Hero img="restaurant" t={t('แล้วพบกันค่ะ', 'See you Friday')} h={120} /></Ph>,
        pad: <Pad c={c} title={s < 2 ? t('สายที่กำลังคุย', 'Live call') : t('โต๊ะที่จองไว้', 'Reservations')} live={s < 2 ? t('AI กำลังรับสาย', 'AI on call') : t('เพิ่มแล้ว', 'Added')} nav={['phone', 'calendar', 'users', 'settings']} at={s < 2 ? 0 : 1} cols="1.4fr 1fr">
          {s < 2 ? <><Col h={t('ถอดเสียงทันที', 'Live transcript')} ic="file-text"><Msg i={0}>{l[0]}</Msg>{s === 1 && <><Msg me i={1}>{l[1]}</Msg><Msg i={2}>{l[2]}</Msg></>}<Wave /></Col><Col h={t('AI จดให้', 'AI notes')} ic="sparkles"><Kv rows={[[t('เรื่อง', 'Reason'), s ? t('จองโต๊ะ', 'Booking') : '...'], [t('วัน', 'Day'), s ? t('ศุกร์ 19:00', 'Fri 7 pm') : '...'], [t('จำนวน', 'Party'), s ? t('4 คน', '4 people') : '...']]} /><It ic="user" t={t('โอนให้พนักงานได้', 'Can hand over to staff')} /></Col></>
            : <><Col><Card><Cal days={days} o={[null, '18:00', null, '18:30', '18:00', '19:00', null, '19:00', null, `*19:00 ${t('4 คน', '4 ppl')}`, null, '20:00', null, null, '20:00']} /></Card></Col><Col><It ic="phone" t={t('คุณแนน · 4 คน', 'Anna · 4 people')} s={t('ศุกร์ 19:00 · จองทางโทรศัพท์', 'Fri 7 pm · By phone')} isNew /><Time o={[t('AI รับสาย', 'AI answered'), t('จดรายละเอียด', 'Details taken'), t('เพิ่มลงปฏิทิน', 'Added to calendar')]} n={3} /></Col></>}
        </Pad>,
      }
    },
  },

  'seo-aeo-geo': {
    caps: [['ลูกค้าค้นหาสิ่งที่คุณขาย', 'A customer searches for what you sell'], ['AI และ Google อ่านเว็บคุณเข้าใจ', 'Google and AI can read and quote your site'], ['ลูกค้ากดเข้ามา คุณเห็นผลในรายงาน', 'They click through and you see it in a report']],
    view: (s, t) => {
      const c = '#3B5BDB', q = t('ร้านอาหารใต้ ใกล้ฉัน', 'southern thai food near me'), name = t('ครัวตัวอย่าง', 'Sample Thai Kitchen')
      return {
        phone: s === 0
          ? <Ph c={c} title="" web={q} cta={t('ค้นหา', 'Search')} ctaIc="search" tap><p className="ld-sec">{t('คนมักค้นหา', 'People also search')}</p>{[q, t('แกงส้มปลากะพง ร้านไหนดี', 'best sour curry near me'), t('ร้านอาหารใต้ เปิดวันนี้', 'southern thai open today'), t('ร้านอาหารใต้ มีที่จอดรถ', 'thai restaurant with parking')].map((x, i) => <It key={x} ic="search" t={x} flat i={i} />)}</Ph>
          : s === 1
            ? <Ph c={c} title="" web={q}><Card i={0}><p className="ld-sec"><i className="ti ti-sparkles" />{t('คำตอบจาก AI', 'AI answer')}</p><p>{t('ครัวตัวอย่างมีแกงส้มปลากะพงและคั่วกลิ้ง เปิด 10.00–21.00 น.', 'Sample Thai Kitchen serves sour curry and khua kling, open 10 am to 9 pm.')}</p><p><span className="ld-tag c">kruatuayang.example</span></p></Card><It img="gaengsom" t={name} s={t('เมนู · ราคา · แผนที่', 'Menu · Prices · Map')} on tap i={2} /><It ic="world" t={t('เว็บอื่น', 'Another site')} s={t('อ่านต่อ', 'Read more')} i={3} /></Ph>
            : <Ph c="#8A3A1E" title={name} web="kruatuayang.example" cta={t('ดูเมนู', 'See the menu')}><Hero img="gaengsom" t={name} s={t('อาหารใต้ เปิดทุกวัน', 'Southern Thai food, open daily')} h={240} /><Prods o={[['khuakling', t('คั่วกลิ้งหมู', 'Khua kling pork'), t('฿120', '$14')], ['liang', t('ใบเหลียงผัดไข่', 'Liang leaves'), t('฿100', '$12')]]} /></Ph>,
        pad: <Pad c={c} title={t('คนหาคุณเจอแค่ไหน', 'How people find you')} live={t('ข้อมูลตัวอย่าง', 'Sample data')} nav={['chart-bar', 'search', 'file-text', 'settings']} at={s === 2 ? 0 : 1} cols="1.2fr 1fr">
          <Col h={t('คำที่ลูกค้าค้น', 'What people search')} ic="search">{[q, t('แกงส้มปลากะพง', 'sour curry sea bass'), t('คั่วกลิ้ง ใกล้ฉัน', 'khua kling near me')].map((x, i) => <It key={x} ic="search" t={x} on={i === 0} tag={i === 0 && s === 2 ? t('มีคนเข้าเว็บ', 'Visited') : t('ติดตามอยู่', 'Tracking')} tone={i === 0 && s === 2 ? 'ok' : undefined} i={i} />)}<Card><p className="ld-sec">{t('คนเข้าเว็บจากการค้นหา', 'Visits from search')}</p><Bars v={[30, 34, 42, 40, 52, 60, s === 2 ? 74 : 62]} h={44} /></Card></Col>
          <Col h={t('เว็บพร้อมให้ AI อ่าน', 'Ready for AI')} ic="robot"><It ic="tools-kitchen-2" t={t('เมนูและราคา', 'Menu and prices')} tag={t('อ่านได้', 'OK')} tone="ok" /><It ic="map-pin" t={t('ที่อยู่ เวลาเปิด', 'Address, hours')} tag={t('อ่านได้', 'OK')} tone="ok" /><It ic="help" t={t('คำถามที่พบบ่อย', 'FAQ')} tag={s ? t('อ่านได้', 'OK') : t('กำลังเพิ่ม', 'Adding')} tone={s ? 'ok' : 'wait'} /><It ic="world" t={t('ลิงก์จากคำตอบ AI', 'Linked in AI answers')} on={s === 1} /></Col>
        </Pad>,
      }
    },
  },

  'growth-strategy': {
    caps: [['ลองหน้าร้าน 2 แบบ', 'Try two versions of the page'], ['ลูกค้าจริงกดแบบไหนมากกว่า', 'See which one real customers prefer'], ['ใช้แบบที่ได้ผล แล้วทำต่อ', 'Keep the winner and move on']],
    view: (s, t) => {
      const c = '#7A3FF2'
      return {
        phone: <Ph c={c} title={t('ร้านตัวอย่าง', 'Sample Store')} sub={s === 0 ? t('แบบ A', 'Version A') : t('แบบ B', 'Version B')} ic="building-store" cta={s === 0 ? t('ดูสินค้า', 'View products') : s === 1 ? t('ซื้อเลย ส่งฟรี', 'Buy now, free shipping') : t('ไปที่ตะกร้า', 'Go to bag')} grey={s === 0} tap={s < 2}>{s < 2 ? <><Hero img={s ? 'bag' : 'shirt'} t={s ? t('กระเป๋าหนัง', 'Leather tote') : t('สินค้าใหม่', 'New arrivals')} s={s ? t('฿1,290 · ส่งฟรี', '$49 · Free shipping') : undefined} h={270} /><p>{s ? t('หนังแท้ ใส่โน้ตบุ๊กได้', 'Real leather, fits a laptop') : t('ดูสินค้าทั้งหมดของเรา', 'Browse everything we make')}</p></> : <><Done t={t('หยิบใส่ตะกร้าแล้ว', 'Added to bag')} /><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={t('฿1,290', '$49')} /></>}</Ph>,
        pad: <Pad c={c} title={t('ผลการทดลอง', 'Test results')} live={t('ข้อมูลตัวอย่าง', 'Sample data')} nav={['chart-bar', 'users', 'bulb', 'settings']} cols="1fr 1fr">
          <Col h={t('แบบ A', 'Version A')}><Hero img="shirt" t={t('สินค้าใหม่', 'New arrivals')} h={105} /><Kv rows={[[t('คนดู', 'Viewed'), s ? '500' : '120'], [t('กดซื้อ', 'Clicked buy'), s ? '20' : '5']]} /><Card><Bars v={[30, 32, 28, 34]} h={48} /></Card></Col>
          <Col h={t('แบบ B', 'Version B')}><Hero img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} h={105} /><Kv rows={[[t('คนดู', 'Viewed'), s ? '500' : '118'], [t('กดซื้อ', 'Clicked buy'), s ? '41' : '7']]} />{s === 2 ? <It ic="trophy" t={t('ใช้แบบ B', 'Keep version B')} s={t('คนกดซื้อมากกว่า', 'More people clicked buy')} isNew /> : <Card><Bars v={s ? [40, 58, 72, 90] : [30, 36, 40, 44]} h={48} /></Card>}</Col>
        </Pad>,
      }
    },
  },
}
