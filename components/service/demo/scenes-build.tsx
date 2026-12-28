import { Bars, Card, Chips, Col, Done, Hero, Img, It, Kpis, Kv, Msg, Pad, Ph, Prods, Prog, Tap, Time } from './parts'
import type { Demo } from './LiveDemo'

const TOOLS = ['layout-grid', 'palette', 'components', 'message-circle', 'settings']

// Small app screen drawn inside a design canvas or a device grid.
const Mini = ({ c, img, a, b, on, wire }: { c: string; img: string; a: string; b: string; on?: boolean; wire?: boolean }) => (
  <div className={`ld-pr${on ? ' on' : ''}`} style={{ background: '#fff' }}>
    <div style={{ aspectRatio: '1/.8', ...(wire ? { background: 'repeating-linear-gradient(45deg,#e4e4ea 0 6px,#f1f1f5 6px 12px)' } : {}) }}>{!wire && <Img n={img} />}</div>
    <p style={{ paddingBottom: '9%' }}><b>{a}</b><span style={{ display: 'block', marginTop: '7%', borderRadius: 'calc(7*var(--u))', textAlign: 'center', padding: '5% 2%', fontWeight: 600, fontSize: 'calc(11*var(--u))', background: wire ? '#dcdce4' : c, color: wire ? '#444' : '#fff' }}>{b}</span></p>
  </div>
)

// Two testing services: one follows a bug to its fix, the other checks every device.
const testing = (devices: boolean): Demo => ({
  caps: devices
    ? [['ลองหน้าเดียวกันบนหลายเครื่อง', 'Try one page on many devices'], ['เจอเครื่องที่กดไม่ได้', 'Find the device where it breaks'], ['แก้แล้วทดสอบซ้ำจนผ่านทุกเครื่อง', 'Fix it and retest until all pass']]
    : [['ลองใช้แบบลูกค้าจริง', 'Use it the way a customer would'], ['เจอบั๊ก แจ้งทีมพร้อมรูป', 'Report the bug with a screenshot'], ['แก้แล้วทดสอบซ้ำก่อนขึ้นจริง', 'Fix it and retest before launch']],
  view: (s, t) => {
    const c = devices ? '#0C6B58' : '#8A2F6B', p = t('฿1,290', '$49'), bad = s === 1
    const list = devices ? ['iPhone', 'Android', 'iPad', 'Chrome', 'Safari', 'Edge'] : t('เข้าสู่ระบบ,ค้นหาสินค้า,ใส่ตะกร้า,ใส่โค้ดส่วนลด,จ่ายเงิน', 'Sign in,Search,Add to bag,Discount code,Payment').split(',')
    const broken = devices ? 1 : 3
    const tag = (i: number) => s === 0 ? (i < broken ? 'ok' : 'wait') : bad && i === broken ? 'bad' : 'ok'
    const label = { ok: t('ผ่าน', 'Pass'), wait: t('กำลังลอง', 'Testing'), bad: t('ไม่ผ่าน', 'Fail') }
    return {
      phone: s < 2
        ? <Ph c="#5A4BD6" title={t('ชำระเงิน', 'Checkout')} back cta={bad && devices ? t('จ่...', 'Pa...') : `${t('จ่าย', 'Pay')} ${bad && !devices ? t('฿0', '$0') : p}`} grey={bad} tap><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={p} /><p className="ld-sec">{t('โค้ดส่วนลด', 'Discount code')}</p><Chips o={['WELCOME']} on={0} />{bad ? <It ic="bug" t={devices ? t('ปุ่มโดนตัดบน Android', 'Button is cut off on Android') : t('ใส่โค้ดแล้วยอดเป็นศูนย์', 'The code makes the total zero')} s={t('ส่งให้ทีมแก้แล้ว', 'Sent to the team')} tone="bad" isNew /> : <Kv rows={[[t('ยอดรวม', 'Total'), p]]} />}</Ph>
        : <Ph c="#5A4BD6" title={t('ชำระเงิน', 'Checkout')} back><Done t={t('จ่ายเงินได้ปกติ', 'Payment works')} s={t('ทดสอบซ้ำผ่านแล้ว', 'Passed on retest')} /><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={p} /><Time o={[t('เจอบั๊ก', 'Bug found'), t('แก้แล้ว', 'Fixed'), t('ทดสอบซ้ำผ่าน', 'Retest passed')]} n={3} /></Ph>,
      pad: <Pad c={c} title={devices ? t('ทดสอบทุกเครื่อง', 'Device check') : t('รายการทดสอบ', 'Test run')} live={s === 2 ? t('พร้อมขึ้นจริง', 'Ready to launch') : t('กำลังทดสอบ', 'Testing')} nav={['checks', 'bug', 'devices', 'chart-bar']} at={bad ? 1 : 0} cols={devices ? '1.75fr 1fr' : '1.3fr 1fr'}>
        <Col>{devices ? <div className="ld-grid">{list.map((x, i) => <It key={x} ic={['device-mobile', 'device-mobile', 'device-tablet', 'world', 'compass', 'world'][i]} t={x} tag={label[tag(i)]} tone={tag(i)} on={bad && i === broken} i={i} />)}</div> : list.map((x, i) => <It key={x} ic={['login', 'search', 'shopping-cart', 'discount', 'credit-card'][i]} t={x} tag={label[tag(i)]} tone={tag(i)} on={bad && i === broken} i={i} />)}</Col>
        <Col h={t('สรุป', 'Summary')} ic="chart-bar"><Kpis o={[[s === 0 ? String(broken) : String(list.length - (bad ? 1 : 0)), t('ผ่าน', 'Passed')], [bad ? '1' : '0', t('ไม่ผ่าน', 'Failed')]]} /><Prog v={s === 0 ? 45 : bad ? 85 : 100} />{s > 0 && <It ic="bug" t={devices ? t('ปุ่มโดนตัด', 'Button cut off') : t('ส่วนลดผิด', 'Wrong discount')} s={t('มีรูปและวิธีทำซ้ำ', 'With photo and steps')} tag={bad ? t('ส่งแก้', 'Sent') : t('แก้แล้ว', 'Fixed')} tone={bad ? 'wait' : 'ok'} isNew={bad} />}</Col>
      </Pad>,
    }
  },
})

const brand = (full: boolean): Demo => ({
  caps: full
    ? [['ลูกค้าเห็นแบรนด์ครั้งแรก', 'The customer meets your brand'], ['เข้าเว็บก็รู้สึกเหมือนร้านเดียวกัน', 'The website feels like the same shop'], ['ได้ของแล้วยังจำได้', 'They remember it after delivery']]
    : [['เลือกทิศทางโลโก้', 'Choose a logo direction'], ['กำหนดสีและตัวอักษร', 'Set colors and lettering'], ['ใช้ได้จริงบนเว็บ แพ็กเกจ และแอป', 'Use it on the web, packs and app']],
  view: (s, t) => {
    const c = full ? '#7A4B2A' : ['#4a4a55', '#1F6B4F', '#1F6B4F'][s], name = t('มอนอ', 'MONO')
    const Logo = ({ k, big }: { k: string; big?: boolean }) => <div style={{ display: 'grid', placeItems: 'center', height: big ? '100%' : 'calc(74*var(--u))', minHeight: big ? 'calc(150*var(--u))' : undefined, borderRadius: 'calc(12*var(--u))', background: k === 'c' ? c : '#fff', color: k === 'c' ? '#fff' : c, border: '1px solid #e4e4ea', fontWeight: 700, fontSize: `calc(${big ? 46 : 24}*var(--u))`, letterSpacing: k === 'b' ? '.18em' : '-.02em' }}>{k === 'b' ? name : <span><i className="ti ti-coffee" /> {name}</span>}</div>
    return {
      phone: full
        ? s === 0
          ? <Ph c={c} title={name} sub={t('โพสต์ใหม่', 'New post')} ic="coffee"><Hero img="coffee" t={t('กาแฟคั่วใหม่ทุกสัปดาห์', 'Fresh roast every week')} h={330} /><It ic="heart" t={t('ดูสินค้า', 'Shop now')} s="mono-coffee.example" tap /></Ph>
          : s === 1
            ? <Ph c={c} title={name} web="mono-coffee.example" cta={t('สั่งกาแฟ', 'Order coffee')} tap><Hero img="mug" t={t('เช้าดีๆ เริ่มที่แก้วนี้', 'Good mornings start here')} h={220} /><Prods o={[['coffee', t('เมล็ดกาแฟ', 'Coffee beans'), t('฿320', '$16')], ['mug', t('แก้วเซรามิก', 'Ceramic mug'), t('฿350', '$18')]]} /></Ph>
            : <Ph c={c} title={t('ถึงแล้ว', 'Delivered')} ic="package"><Hero img="coffee" t={t('ขอบคุณที่เลือกเรา', 'Thank you for choosing us')} h={220} /><Msg i={1}>{t('วิธีชงง่ายๆ สำหรับแก้วแรก', 'An easy brew guide for your first cup')}</Msg><It ic="star" t={t('บอกเราหน่อยว่าชอบไหม', 'Tell us what you think')} /></Ph>
        : s === 0
          ? <Ph c={c} title={t('เลือกโลโก้', 'Choose a logo')} cta={t('เลือกแบบ A', 'Choose A')} tap><Logo k="c" /><Logo k="b" /><p>{t('แบบ A มีรูปแก้ว จำง่ายบนป้ายร้าน', 'Option A has a cup, easy to spot on a sign')}</p></Ph>
          : <Ph c={c} title={name} sub={t('ร้านกาแฟ', 'Coffee shop')} ic="coffee" cta={s === 1 ? t('ใช้สีนี้', 'Use this color') : t('สั่งเลย', 'Order')} tap={s === 1}><Hero img={s === 1 ? 'mug' : 'coffee'} t={name} h={200} /><Prods o={[['coffee', t('เมล็ดกาแฟ', 'Coffee beans'), t('฿320', '$16')], ['mug', t('แก้ว', 'Mug'), t('฿350', '$18')]]} /></Ph>,
      pad: <Pad c={c} title={full ? t('ทุกจุดที่ลูกค้าเจอ', 'Every place customers meet you') : t('คู่มือแบรนด์', 'Brand guide')} live={t('ตัวอย่างแบรนด์', 'Sample brand')} nav={TOOLS} at={1} cols={full ? '1fr' : '1.2fr 1fr'}>
        {full
          ? <Col><Prods n={3} on={s} o={[['coffee', t('โซเชียล', 'Social'), t('เห็นครั้งแรก', 'First look')], ['mug', t('เว็บไซต์', 'Website'), t('ตัดสินใจซื้อ', 'Decides to buy')], ['restaurant', t('หน้าร้าน', 'In store'), t('กลับมาอีก', 'Comes back')]]} /><Card><Time o={[t('จำสีและโลโก้ได้', 'Recognizes the color and logo'), t('เจอข้อความเดียวกัน', 'Hears the same message'), t('ได้ของตรงกับที่คิด', 'Gets what they expected')]} n={s + 1} /></Card></Col>
          : <><Col><Logo k="c" big={s < 2} />{s === 2 && <Prods o={[['coffee', t('ถุงกาแฟ', 'Coffee bag'), t('แพ็กเกจ', 'Packaging')], ['mug', t('แก้ว', 'Mug'), t('หน้าร้าน', 'In store')]]} ar="1/.72" />}</Col><Col h={t('สี', 'Colors')} ic="palette"><div className="ld-grid" style={{ ['--n' as string]: 4 }}>{(s === 0 ? ['#ddd', '#ccc', '#bbb', '#aaa'] : ['#1F6B4F', '#CFE3D4', '#E9B872', '#F6F1E7']).map((k, i) => <div key={k} className="ld-in" style={{ ['--d' as string]: `${i * 0.12}s`, background: k, aspectRatio: '1', borderRadius: '22%', border: '1px solid #00000018' }} />)}</div><p className="ld-sec">{t('ตัวอักษร', 'Lettering')}</p><Card><p style={{ fontWeight: 700, fontSize: 'calc(28*var(--u))' }}>{t('กขค 123', 'Aa 123')}</p><p>{t('อ่านง่ายทั้งป้ายและมือถือ', 'Easy to read on signs and phones')}</p></Card></Col></>}
      </Pad>,
    }
  },
})

export const BUILD_SCENES: Record<string, Demo> = {
  'qa-testing': testing(false),
  'quality-assurance-testing': testing(true),
  branding: brand(false),
  'brand-experience': brand(true),

  'web-mobile': {
    caps: [['ช่างเปิดงานวันนี้บนมือถือ', "The technician opens today's job"], ['ติ๊กงานและแนบรูปหน้างาน', 'They tick tasks and add a photo'], ['ออฟฟิศเห็นบนเว็บพร้อมกัน', 'The office sees it on the web at once']],
    view: (s, t) => {
      const c = '#C2410C', job = t('ตรวจชั้นวางคลัง A', 'Check shelves, aisle A'), task = t('ป้ายครบ,ไม่มีของตก,ทางเดินโล่ง', 'Labels in place,Nothing fallen,Aisle clear').split(',')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('งานวันนี้', "Today's jobs")} sub={t('ช่างต้น', 'Tom')} ic="tool"><It img="warehouse" t={job} s="09:30" tag={t('ถัดไป', 'Next')} tone="c" on tap /><It ic="bolt" t={t('ตรวจไฟหน้าร้าน', 'Check shop lights')} s="13:00" /><It ic="truck" t={t('รับของเข้า', 'Receive delivery')} s="15:30" /></Ph>
          : s === 1
            ? <Ph c={c} title={job} back cta={t('ส่งงาน', 'Submit job')} tap><Hero img="warehouse" t={t('แนบรูปแล้ว', 'Photo added')} h={180} />{task.map((x, i) => <It key={x} ic="circle-check" t={x} tag={t('ผ่าน', 'OK')} tone="ok" i={i * 3} />)}</Ph>
            : <Ph c={c} title={job} back><Done t={t('ส่งงานแล้ว', 'Job submitted')} s={t('ออฟฟิศเห็นแล้ว', 'The office has seen it')} /><It ic="bolt" t={t('งานถัดไป ตรวจไฟหน้าร้าน', 'Next: check shop lights')} s="13:00" /></Ph>,
        pad: <Pad c={c} web="jobs.samplecompany.example" title={t('งานทั้งหมดวันนี้', 'All jobs today')} live={t('ข้อมูลชุดเดียวกัน', 'Same data')} cols="1.2fr 1fr">
          <Col><It img="warehouse" t={job} s={t('ช่างต้น', 'Tom')} tag={[t('ยังไม่เริ่ม', 'Not started'), t('กำลังทำ', 'In progress'), t('เสร็จแล้ว', 'Done')][s]} tone={(['wait', 'c', 'ok'] as const)[s]} on isNew={s > 0} /><It ic="bolt" t={t('ตรวจไฟหน้าร้าน', 'Check shop lights')} s={t('ช่างต้น', 'Tom')} tag="13:00" /><It ic="truck" t={t('รับของเข้า', 'Receive delivery')} s={t('แนน', 'Anna')} tag="15:30" /></Col>
          <Col>{s === 0 ? <Kpis o={[['3', t('งานวันนี้', 'Jobs')], ['0', t('เสร็จ', 'Done')]]} /> : <Hero img="warehouse" t={t('รูปจากหน้างาน', 'Photo from site')} s="09:41" h={100} />}{task.map((x, i) => <It key={x} ic={s ? 'circle-check' : 'circle'} t={x} tag={s ? t('ผ่าน', 'OK') : undefined} tone="ok" i={i} />)}</Col>
        </Pad>,
      }
    },
  },

  'backend-api': {
    caps: [['ลูกค้ากดสั่งในแอป', 'A customer taps order in the app'], ['ระบบหลังบ้านเช็กของและเงิน', 'The server checks stock and payment'], ['ตอบกลับทันที ทุกระบบได้ข้อมูล', 'It replies at once and updates every system']],
    view: (s, t) => {
      const c = '#0B5E55', rows: [string, string, string][] = [['POST', '/orders', t('รับออเดอร์', 'Receive order')], ['GET', '/stock/bag', t('เช็กสต็อก', 'Check stock')], ['POST', '/payments', t('เช็กเงิน', 'Check payment')], ['POST', '/shipping', t('แจ้งขนส่ง', 'Notify shipping')]], n = [1, 3, 4][s]
      return {
        phone: s === 0
          ? <Ph c="#5A4BD6" title={t('ร้านตัวอย่าง', 'Sample Store')} back cta={t('สั่งซื้อ', 'Place order')} tap><Hero img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} s={t('฿1,290', '$49')} h={290} /><Chips o={[t('น้ำตาล', 'Tan'), t('ดำ', 'Black')]} on={0} /></Ph>
          : s === 1
            ? <Ph c="#5A4BD6" title={t('กำลังสั่งซื้อ', 'Placing order')} back><Hero img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} h={200} /><Time o={[t('ส่งคำสั่งซื้อ', 'Order sent'), t('เช็กของ', 'Checking stock'), t('ยืนยัน', 'Confirming')]} n={2} /><Prog v={80} /></Ph>
            : <Ph c="#5A4BD6" title={t('คำสั่งซื้อ #1043', 'Order #1043')} back><Done t={t('สั่งซื้อสำเร็จ', 'Order placed')} s={t('ส่งพรุ่งนี้', 'Ships tomorrow')} /><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={t('฿1,290', '$49')} /></Ph>,
        pad: <Pad c={c} title={t('คำขอที่เข้ามา', 'Incoming requests')} live={t('ทำงานอยู่', 'Online')} nav={['api', 'database', 'shield-check', 'activity']} cols="1.35fr 1fr">
          <Col>{rows.map(([m, p, l], i) => <It key={p} ic={['shopping-cart', 'package', 'credit-card', 'truck'][i]} t={`${m} ${p}`} s={l} tag={i < n ? (m === 'GET' ? '200 OK' : '201 OK') : t('รอ', 'Waiting')} tone={i < n ? 'ok' : undefined} on={i === n - 1} i={i} />)}</Col>
          <Col h={t('คำตอบ', 'Response')} ic="code"><div style={{ borderRadius: 'calc(12*var(--u))', background: '#14162b', color: '#d8def5', padding: '7%', fontFamily: 'ui-monospace,Menlo,monospace', fontSize: 'calc(11.5*var(--u))', lineHeight: 1.75, whiteSpace: 'pre' }}>{`{\n  "order": 1043,\n  "item": "bag",\n  "stock": ${s ? '7' : '...'},\n  "paid": ${s ? 'true' : '...'},\n  "status": "${s === 2 ? 'confirmed' : 'checking'}"\n}`}</div><It ic="database" t={t('บันทึกลงฐานข้อมูล', 'Saved to database')} tag={s === 2 ? t('แล้ว', 'Done') : t('รอ', 'Waiting')} tone={s === 2 ? 'ok' : undefined} /></Col>
        </Pad>,
      }
    },
  },

  'design-systems': {
    caps: [['ปุ่ม สี และการ์ดเก็บไว้ที่เดียว', 'Buttons, colors and cards in one place'], ['เปลี่ยนสีหลักครั้งเดียว', 'Change the main color once'], ['ทุกหน้าเปลี่ยนตามให้เอง', 'Every screen follows by itself']],
    view: (s, t) => {
      const old = '#5A4BD6', nw = '#C2410C', c = s === 2 ? nw : old
      return {
        phone: <Ph c={c} title={t('ร้านตัวอย่าง', 'Sample Store')} ic="building-store" cta={t('ไปที่ตะกร้า', 'Go to bag')}><Chips o={[t('ทั้งหมด', 'All'), t('กระเป๋า', 'Bags'), t('รองเท้า', 'Shoes')]} on={0} /><Prods o={[['bag', t('กระเป๋าหนัง', 'Leather tote'), t('฿1,290', '$49')], ['sneakers', t('ผ้าใบ', 'Sneakers'), t('฿990', '$59')], ['shirt', t('เสื้อลินิน', 'Linen shirt'), t('฿790', '$39')], ['mug', t('แก้ว', 'Mug'), t('฿350', '$18')]]} on={0} /></Ph>,
        pad: <Pad c={c} title={t('ชุดชิ้นส่วนกลาง', 'Component library')} live={s === 2 ? t('อัปเดตทุกหน้าแล้ว', 'All screens updated') : t('ใช้ร่วมกันทั้งทีม', 'Shared by the team')} nav={TOOLS} at={2} cols="1fr 1.1fr">
          <Col h={t('สีหลัก', 'Main color')} ic="palette"><div className="ld-grid" style={{ ['--n' as string]: 4 }}>{[old, nw, '#0F766E', '#1D4ED8'].map((k) => <div key={k} style={{ position: 'relative', background: k, aspectRatio: '1', borderRadius: '24%', outline: k === (s === 0 ? old : nw) ? '3px solid #1d1d24' : 'none', outlineOffset: 2 }}>{s === 1 && k === nw && <Tap x="0" />}</div>)}</div><It ic="variable" t="color.primary" s={s === 0 ? old : nw} on={s > 0} /><It ic="devices" t={t('หน้าที่ใช้สีนี้', 'Screens using it')} r="24" /></Col>
          <Col h={t('ชิ้นส่วน', 'Components')} ic="components"><div className="ld-cta">{t('ปุ่มหลัก', 'Primary button')}</div><div className="ld-cta" style={{ background: '#fff', color: c, boxShadow: `inset 0 0 0 1.5px ${c}` }}>{t('ปุ่มรอง', 'Secondary button')}</div><Chips o={[t('เลือกแล้ว', 'Selected'), t('ปกติ', 'Default')]} on={0} /><It img="bag" t={t('การ์ดสินค้า', 'Product card')} s={t('฿1,290', '$49')} on /></Col>
        </Pad>,
      }
    },
  },

  'ux-ui-design': {
    caps: [['ทีมออกแบบหน้าจอ', 'The team designs the screen'], ['คุณลองกดบนมือถือจริง', 'You try it on a real phone'], ['คอมเมนต์ แล้วแบบเปลี่ยนทันที', 'Leave a comment and it changes']],
    view: (s, t) => {
      const c = '#7A3FF2', b = s === 2 ? '#C2410C' : c
      return {
        phone: s < 2
          ? <Ph c={c} title={t('คาเฟ่ตัวอย่าง', 'Sample Café')} ic="coffee" cta={t('สั่ง', 'Order')} tap={s === 1}><Hero img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} s={t('฿55', '$5')} h={300} /><p>{t('ชงสดทุกแก้ว', 'Made fresh every time')}</p></Ph>
          : <Ph c={b} title={t('คาเฟ่ตัวอย่าง', 'Sample Café')} ic="coffee" cta={t('สั่งเลย ฿55', 'Order now $5')}><Hero img="thaitea" t={t('ชาไทยเย็น', 'Thai iced tea')} s={t('เมนูขายดี', 'Best seller')} h={260} /><Chips o={[t('หวานน้อย', 'Less sweet'), t('ปกติ', 'Regular')]} on={0} /><It ic="check" t={t('ปุ่มชัดขึ้นแล้ว', 'The button is clearer now')} isNew /></Ph>,
        pad: <Pad c={c} title={t('แบบหน้าจอ', 'Screen designs')} live={t('แก้พร้อมกันได้', 'Editing together')} nav={TOOLS} cols="1.7fr 1fr">
          <Col><div className="ld-grid" style={{ ['--n' as string]: 3, padding: '4%', borderRadius: 'calc(12*var(--u))', background: 'radial-gradient(#cfcfdb 1px,#eeeef4 1.2px) 0 0/12px 12px', flex: 1, alignContent: 'center' }}><Mini c={b} img="thaitea" a={t('หน้าแรก', 'Home')} b={s === 2 ? t('สั่งเลย', 'Order now') : t('สั่ง', 'Order')} on /><Mini c={b} img="mango" a={t('เมนู', 'Menu')} b={t('เลือก', 'Choose')} /><Mini c={b} img="mug" a={t('ชำระเงิน', 'Checkout')} b={t('จ่าย', 'Pay')} /></div></Col>
          <Col h={t('คอมเมนต์', 'Comments')} ic="message-circle">{s > 0 ? <It ic="user" t={t('คุณ', 'You')} s={t('อยากให้ปุ่มเด่นกว่านี้', 'Make the button stand out')} isNew={s === 1} /> : <Card><p>{t('ยังไม่มีคอมเมนต์', 'No comments yet')}</p></Card>}{s === 2 && <It ic="palette" t={t('ทีมออกแบบ', 'Design team')} s={t('แก้สีและข้อความแล้ว', 'New color and wording')} tag={t('แก้แล้ว', 'Done')} tone="ok" i={3} />}</Col>
        </Pad>,
      }
    },
  },

  'rapid-prototyping': {
    caps: [['เริ่มจากแบบร่าง', 'Start with a sketch'], ['กลายเป็นต้นแบบที่กดได้', 'Turn it into a clickable prototype'], ['ให้ลูกค้าลองก่อนลงทุนสร้างจริง', 'Let customers try before you build']],
    view: (s, t) => {
      const c = '#B4431F', w = s === 0
      return {
        phone: s < 2
          ? <Ph c={w ? '#8b8b97' : c} title={w ? t('แบบร่าง', 'Sketch') : t('จองโต๊ะ', 'Book a table')} cta={w ? t('ปุ่มจอง', 'Book button') : t('จองเลย', 'Book now')} grey={w} tap={!w}>{w ? <><div style={{ height: 'calc(190*var(--u))', borderRadius: 'calc(12*var(--u))', border: '2px dashed #b5b5c2', display: 'grid', placeItems: 'center', color: '#666' }}>{t('รูปร้าน', 'Photo here')}</div><div style={{ height: 'calc(14*var(--u))', width: '70%', background: '#d9d9e2', borderRadius: 9 }} /><div style={{ height: 'calc(14*var(--u))', width: '45%', background: '#e4e4ec', borderRadius: 9 }} /><Chips o={['18:00', '19:00', '20:00']} /></> : <><Hero img="restaurant" t={t('ครัวตัวอย่าง', 'Sample Kitchen')} h={210} /><p className="ld-sec">{t('เลือกเวลา', 'Choose a time')}</p><Chips o={['18:00', '19:00', '20:00']} on={1} /></>}</Ph>
          : <Ph c={c} title={t('จองโต๊ะ', 'Book a table')} back><Done t={t('จองแล้ว', 'Booked')} s="19:00" /><Msg i={1}>{t('ใช้ง่ายดี อยากเลือกโซนนั่งได้ด้วย', 'Easy to use. I would like to pick a table area too')}</Msg></Ph>,
        pad: <Pad c={c} title={t('ต้นแบบ', 'Prototype')} live={[t('ร่าง', 'Sketch'), t('กดได้แล้ว', 'Clickable'), t('กำลังทดลอง', 'Being tested')][s]} nav={TOOLS} cols="2fr 1fr">
          <Col><div className="ld-grid" style={{ ['--n' as string]: 3 }}><Mini wire={w} c={c} img="restaurant" a={t('หน้าร้าน', 'Home')} b={t('จอง', 'Book')} on={!w} /><Mini wire={w} c={c} img="padthai" a={t('เลือกเมนู', 'Menu')} b={t('เลือก', 'Choose')} /><Mini wire={w} c={c} img="mango" a={t('ยืนยัน', 'Confirm')} b={t('ยืนยัน', 'Confirm')} /></div><Card><p className="ld-sec">{t('ความคืบหน้า', 'Progress')}</p><Prog v={[30, 70, 100][s]} /></Card></Col>
          <Col h={s === 2 ? t('คนที่ลองใช้', 'Testers') : t('ขั้นตอน', 'Steps')} ic={s === 2 ? 'users' : 'list'}>{s === 2 ? <><It ic="mood-smile" t={t('คุณแนน', 'Anna')} s={t('จองได้เอง', 'Booked alone')} tag="✓" tone="ok" isNew /><It ic="mood-smile" t={t('คุณต้น', 'Tom')} s={t('อยากเลือกโซน', 'Wants areas')} /></> : <Time o={[t('ร่างหน้าจอ', 'Sketch'), t('ใส่รูปและปุ่ม', 'Add photos, buttons'), t('ให้คนลองใช้', 'Try with people')]} n={s + 1} />}</Col>
        </Pad>,
      }
    },
  },

  'product-discovery': {
    caps: [['รวมปัญหาที่ลูกค้าเจอจริง', 'Collect the problems customers have'], ['ทีมโหวตว่าอะไรสำคัญสุด', 'The team votes on what matters most'], ['ได้แผนว่าจะทำอะไรก่อน', 'Leave with a clear first step']],
    view: (s, t) => {
      const c = '#8A2F6B', idea = t('จองโต๊ะเองได้,ดูคิวจากบ้าน,สะสมแต้ม', 'Book a table online,See the queue from home,Collect points').split(','), v = s ? [9, 6, 3] : [2, 1, 1]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('คุยกับลูกค้า', 'Customer interview')} ic="microphone" cta={t('บันทึกเป็นไอเดีย', 'Save as an idea')} tap><Msg i={0}>{t('โทรไปจองทีไร สายไม่ว่างตลอด', 'The line is always busy when I call to book')}</Msg><Msg me i={1}>{t('ปกติจองช่วงไหนคะ', 'When do you usually book?')}</Msg><Msg i={2}>{t('วันศุกร์เย็น อยากจองเองได้เลย', "Friday evenings. I'd rather book it myself")}</Msg></Ph>
          : s === 1
            ? <Ph c={c} title={t('โหวตไอเดีย', 'Vote on ideas')} sub={t('คนละ 3 เสียง', '3 votes each')} ic="thumb-up">{idea.map((x, i) => <It key={x} ic="thumb-up" t={x} r={String(v[i])} on={i === 0} tap={i === 0} i={i} />)}</Ph>
            : <Ph c={c} title={t('ทำก่อน', 'Do first')} ic="flag"><Done ic="target-arrow" t={idea[0]} s={t('แก้ปัญหาสายไม่ว่าง', 'Fixes the busy phone line')} /><Time o={[t('ทำต้นแบบ', 'Prototype'), t('ลองกับลูกค้า 5 คน', 'Test with 5 customers'), t('สร้างจริง', 'Build')]} n={0} /></Ph>,
        pad: <Pad c={c} title={s === 2 ? t('แผนที่ตกลงกัน', 'The agreed plan') : t('บอร์ดไอเดีย', 'Idea board')} live={t('ทำพร้อมกัน', 'Working together')} nav={['bulb', 'users', 'flag', 'settings']} at={s} cols="1fr 1fr 1fr">
          {[t('ทำก่อน', 'Now'), t('ทำต่อ', 'Next'), t('ไว้ทีหลัง', 'Later')].map((h, i) => <Col key={h} h={s === 2 ? h : [t('ปัญหา', 'Problems'), t('ไอเดีย', 'Ideas'), t('คำถาม', 'Questions')][i]}><div className="ld-in" style={{ ['--d' as string]: `${i * 0.2}s`, background: ['#ffe58a', '#c9f0d6', '#d6dcff'][i], borderRadius: 'calc(10*var(--u))', padding: '10%', fontWeight: 600, minHeight: 'calc(90*var(--u))' }}>{s === 2 ? idea[i] : [t('โทรจองแล้วสายไม่ว่าง', 'Phone is always busy'), idea[0], t('ลูกค้าจองช่วงไหนมากสุด', 'When do most people book?')][i]}</div><div style={{ background: ['#ffd0b8', '#e8d3ff', '#ffe58a'][i], borderRadius: 'calc(10*var(--u))', padding: '10%', fontWeight: 600, minHeight: 'calc(76*var(--u))' }}>{[t('ไม่รู้ว่าคิวยาวแค่ไหน', 'No idea how long the queue is'), idea[1], t('แต้มช่วยให้กลับมาไหม', 'Do points bring people back?')][i]}</div>{s === 1 && <Card><p className="ld-sec"><i className="ti ti-thumb-up" />{v[i]} {t('เสียง', 'votes')}</p></Card>}</Col>)}
        </Pad>,
      }
    },
  },

  'user-research': {
    caps: [['ให้คนจริงลองใช้งาน', 'Ask real people to try it'], ['เห็นว่าติดตรงไหน', 'See where they get stuck'], ['สรุปสิ่งที่ต้องแก้ให้ทีม', 'Give the team a clear fix list']],
    view: (s, t) => {
      const c = '#1F6FB2', stuck = t('หาปุ่มจ่ายเงินไม่เจอ', "Can't find the pay button")
      return {
        phone: s < 2
          ? <Ph c="#5A4BD6" title={s ? t('ตะกร้า', 'Your bag') : t('ร้านตัวอย่าง', 'Sample Store')} back={!!s} sub={t('โจทย์: ซื้อกระเป๋า 1 ใบ', 'Task: buy one bag')} cta={s ? t('ซื้อของต่อ', 'Keep shopping') : undefined} grey={!!s} tap={!!s}>{s ? <><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={t('฿1,290', '$49')} /><Kv rows={[[t('ยอดรวม', 'Total'), t('฿1,290', '$49')]]} /><p style={{ fontSize: 'calc(11*var(--u))', color: '#777' }}>{t('ไปหน้าชำระเงิน', 'Go to checkout')}</p><Msg i={2}>{t('จ่ายเงินตรงไหนนะ', 'Where do I pay?')}</Msg></> : <Prods o={[['bag', t('กระเป๋าหนัง', 'Leather tote'), t('฿1,290', '$49')], ['sneakers', t('ผ้าใบ', 'Sneakers'), t('฿990', '$59')], ['shirt', t('เสื้อลินิน', 'Linen shirt'), t('฿790', '$39')], ['mug', t('แก้ว', 'Mug'), t('฿350', '$18')]]} tap={0} />}</Ph>
          : <Ph c="#5A4BD6" title={t('ตะกร้า', 'Your bag')} back cta={t('ชำระเงิน ฿1,290', 'Pay $49')} ctaIc="lock"><It img="bag" t={t('กระเป๋าหนัง', 'Leather tote')} r={t('฿1,290', '$49')} /><Kv rows={[[t('ยอดรวม', 'Total'), t('฿1,290', '$49')]]} /><It ic="check" t={t('แก้แล้ว ปุ่มใหญ่และชัด', 'Fixed: a big, clear button')} isNew /></Ph>,
        pad: <Pad c={c} title={s < 2 ? t('กำลังดูคนใช้งาน', 'Watching a session') : t('สรุปสิ่งที่เจอ', 'What we found')} live={s < 2 ? t('คนที่ 3 จาก 5', 'Person 3 of 5') : t('ครบ 5 คน', 'All 5 done')} nav={['video', 'notes', 'users', 'chart-bar']} at={s < 2 ? 0 : 1} cols="1fr 1.2fr">
          {s < 2 ? <><Col h={t('ขั้นตอนที่ให้ลอง', 'Task steps')} ic="list"><Time o={[t('หาสินค้า', 'Find the item'), t('ใส่ตะกร้า', 'Add to bag'), t('จ่ายเงิน', 'Pay')]} n={s ? 2 : 1} /><Kpis o={[[s ? '1:42' : '0:18', t('เวลาที่ใช้', 'Time spent')]]} /></Col><Col h={t('บันทึก', 'Notes')} ic="notes"><It ic="mood-smile" t={t('หากระเป๋าเจอเร็ว', 'Found the bag quickly')} tag="0:18" />{s === 1 && <It ic="mood-confuzed" t={stuck} s={t('เลื่อนขึ้นลงหลายรอบ', 'Scrolled up and down')} tag="1:30" tone="bad" isNew />}</Col></>
            : <><Col><Kpis o={[['4/5', t('หาปุ่มจ่ายไม่เจอ', 'Missed pay')], ['5/5', t('หาของเจอ', 'Found item')]]} /><Card><p className="ld-sec">{t('ติดที่ขั้นไหน', 'Where people stuck')}</p><Bars v={[10, 22, 90]} on={2} h={90} /></Card></Col><Col h={t('ต้องแก้', 'To fix')} ic="list-check"><It ic="flag" t={t('ทำปุ่มจ่ายให้ใหญ่', 'Make the pay button big')} tag={t('แก้ก่อน', 'First')} tone="bad" on /><It ic="flag" t={t('โชว์ค่าส่งให้เห็นก่อน', 'Show shipping cost earlier')} tag={t('ต่อไป', 'Next')} /><It ic="flag" t={t('เพิ่มรูปสินค้า', 'Add more photos')} tag={t('ต่อไป', 'Next')} /></Col></>}
        </Pad>,
      }
    },
  },

  'finish-your-vibe-coded-app': {
    caps: [['แอปที่ทำด้วย AI ยังใช้จริงไม่ได้', 'Your AI-built app is not ready yet'], ['เราตรวจและแก้จุดที่พัง', 'We check it and fix what breaks'], ['พร้อมเปิดให้ลูกค้าใช้', 'It is ready for real customers']],
    view: (s, t) => {
      const c = '#5A4BD6', job: [string, string][] = [['login', t('เข้าสู่ระบบ', 'Sign in')], ['key', t('กุญแจลับหลุดในโค้ด', 'Secret key in the code')], ['credit-card', t('จ่ายเงิน', 'Payments')], ['database', t('สำรองข้อมูล', 'Backups')]], n = [0, 2, 4][s]
      return {
        phone: s === 0
          ? <Ph c={c} title={t('แอปของคุณ', 'Your app')} ic="apps" cta={t('เข้าสู่ระบบ', 'Sign in')} tap><Card><p className="ld-sec">{t('อีเมล', 'Email')}</p><p>anna@example.com</p></Card><Card><p className="ld-sec">{t('รหัสผ่าน', 'Password')}</p><p>••••••••</p></Card><It ic="alert-triangle" t={t('เกิดข้อผิดพลาด', 'Something went wrong')} s="Error 500" isNew /></Ph>
          : s === 1
            ? <Ph c={c} title={t('แอปของคุณ', 'Your app')} sub={t('รุ่นทดสอบ', 'Test version')} ic="apps"><It ic="check" t={t('เข้าสู่ระบบได้แล้ว', 'Sign in works')} isNew /><Prods o={[['mug', t('แก้ว', 'Mug'), t('฿350', '$18')], ['coffee', t('กาแฟ', 'Coffee'), t('฿320', '$16')]]} /><It ic="credit-card" t={t('จ่ายเงิน', 'Payments')} tag={t('กำลังแก้', 'Fixing')} tone="wait" /></Ph>
            : <Ph c={c} title={t('แอปของคุณ', 'Your app')} ic="apps" cta={t('จ่าย ฿670', 'Pay $34')}><Done ic="rocket" t={t('เปิดใช้จริงแล้ว', 'Now live')} /><It img="mug" t={t('แก้วเซรามิก', 'Ceramic mug')} r={t('฿350', '$18')} /><It img="coffee" t={t('เมล็ดกาแฟ', 'Coffee beans')} r={t('฿320', '$16')} /></Ph>,
        pad: <Pad c={c} title={t('รายการตรวจแอป', 'App check-up')} live={s === 2 ? t('พร้อมเปิด', 'Ready') : t('กำลังแก้', 'Fixing')} nav={['checks', 'bug', 'shield-check', 'rocket']} at={s === 2 ? 3 : 0} cols="1.3fr 1fr">
          <Col>{job.map(([ic, l], i) => <It key={l} ic={ic} t={l} tag={i < n ? t('แก้แล้ว', 'Fixed') : i === n && s ? t('กำลังแก้', 'Fixing') : t('พัง', 'Broken')} tone={i < n ? 'ok' : i === n && s ? 'wait' : 'bad'} on={i === n && s === 1} i={i} />)}</Col>
          <Col h={t('ความพร้อม', 'Readiness')} ic="rocket"><Kpis o={[[`${n}/4`, t('แก้แล้ว', 'Fixed')]]} /><Prog v={[6, 50, 100][s]} /><Card><p>{[t('โค้ดเดิมใช้ต่อได้ ไม่ต้องเริ่มใหม่', 'We keep your code, no starting over'), t('ทดสอบทุกครั้งที่แก้', 'Every fix is tested'), t('ส่งโค้ดคืนให้คุณทั้งหมด', 'You keep all the code')][s]}</p></Card></Col>
        </Pad>,
      }
    },
  },

  'forward-deployed-engineering': {
    caps: [['ทีมหน้างานบอกสิ่งที่ติด', 'Your team says what slows them down'], ['วิศวกรเรานั่งแก้ข้างๆ', 'Our engineer builds the fix beside them'], ['ใช้ได้ทันที แล้วปรับต่อ', 'They use it and it keeps improving']],
    view: (s, t) => {
      const c = '#256D3F', job = t('สแกนรับของแทนพิมพ์', 'Scan goods, no typing')
      return {
        phone: s === 0
          ? <Ph c={c} title={t('ทีมคลัง', 'Warehouse team')} ic="users" cta={t('ส่ง', 'Send')} ctaIc="send" tap><Msg i={0}>{t('ต้องพิมพ์รหัสของทีละชิ้น ช้ามาก', 'We type every item code by hand. It is slow')}</Msg><Msg me i={1}>{t('เดี๋ยวทำให้สแกนได้เลยครับ', "I'll make it scannable")}</Msg><Hero img="warehouse" t={t('คลัง A', 'Aisle A')} h={150} /></Ph>
          : s === 1
            ? <Ph c={c} title={job} sub={t('รุ่นทดลอง', 'Trial version')} ic="scan" cta={t('สแกน', 'Scan')} ctaIc="scan" tap><Hero img="warehouse" t={t('เล็งไปที่บาร์โค้ด', 'Point at the barcode')} h={300} /></Ph>
            : <Ph c={c} title={job} ic="scan"><Done t={t('รับของแล้ว', 'Item received')} s="BOX-2041" /><It ic="package" t="BOX-2041" tag={t('เข้าคลัง', 'In stock')} tone="ok" isNew /><It ic="package" t="BOX-2040" tag={t('เข้าคลัง', 'In stock')} tone="ok" /></Ph>,
        pad: <Pad c={c} title={t('งานที่ทำร่วมกัน', 'Shared work board')} live={t('ทีมเดียวกัน', 'One team')} nav={['layout-kanban', 'users', 'code', 'chart-bar']} cols="1fr 1fr 1fr">
          {[t('ขอมา', 'Asked'), t('กำลังทำ', 'Building'), t('ใช้อยู่', 'In use')].map((h, i) => <Col key={h} h={h}><div className="ld-col" style={{ background: '#ededf3', borderRadius: '6% / 3%', padding: '5%', flex: 1 }}>{i === s && <It ic="scan" t={job} s={t('คลัง', 'Warehouse')} isNew />}{i === 0 && <It ic="printer" t={t('พิมพ์ป้ายจากมือถือ', 'Print labels by phone')} />}{i === 2 && <It ic="bell" t={t('แจ้งเตือนของใกล้หมด', 'Low-stock alerts')} />}</div></Col>)}
        </Pad>,
      }
    },
  },
}
