import type { Article } from '@/lib/blog-types'

// Plain-language guides for owners, written in-house (Thai for Thai owners, English for US small businesses).
export const guideArticles: Article[] = [
  {
    slug: 'restaurant-orders-no-missed-tickets',
    cat: 'Business',
    date: '2026-12-23',
    readMin: 6,
    tags: ['restaurant ordering', 'QR menu', 'online ordering', 'small restaurant', 'kitchen display'],
    related: ['shop-app-or-line-oa', 'restaurant-website-cost', 'mobile-payments-asean'],
    th: {
      title: 'ร้านอาหารรับออเดอร์หลายทาง ทำยังไงไม่ให้ตกหล่น',
      excerpt: 'ลูกค้าหน้าร้านก็มี โทรมาก็มี ทักแชตก็มี ช่วงคนแน่นเลยจดพลาดกันบ่อย บทความนี้บอกวิธีรวมออเดอร์ให้ครัวเห็นที่เดียว เริ่มจากแบบไม่เสียเงินก่อน',
      metaTitle: 'ร้านอาหารรับออเดอร์หลายทาง ไม่ให้ตกหล่น',
      metaDescription: 'วิธีรับออเดอร์ร้านอาหารให้ไม่ตกหล่น ทั้งหน้าร้าน โทรศัพท์ และแชต รวมให้ครัวเห็นที่เดียว ใช้ QR สั่งอาหารดีไหม และควรทำระบบเมื่อไร',
      intro: 'เที่ยงวันเสาร์ โต๊ะเต็ม โทรศัพท์ดัง แชตเด้ง คนส่งของมายืนรอหน้าร้าน แล้วครัวก็ตะโกนถามว่า "โต๊ะ 5 สั่งแกงส้มหรือแกงไตปลา" ถ้าร้านคุณเจอแบบนี้ ปัญหามักไม่ได้อยู่ที่คนทำงานไม่เก่ง แต่อยู่ที่ออเดอร์เข้ามาหลายทางแล้วไม่ได้ไปรวมกันที่เดียว',
      sections: [
        {
          h: 'ดูก่อนว่าออเดอร์หายตรงไหน',
          p: [
            'ก่อนซื้ออะไรมาใช้ ลองจดทุกครั้งที่ออเดอร์พลาดสัก 7 วัน จดสั้นๆ ว่าพลาดเรื่องอะไร และออเดอร์นั้นมาทางไหน ครบอาทิตย์จะเห็นเองว่าควรแก้ตรงไหนก่อน',
          ],
          list: [
            'จดผิด: ลายมืออ่านไม่ออก หรือลืมเขียนว่าไม่เผ็ด ไม่ใส่ผัก',
            'ส่งไม่ถึงครัว: รับในแชตแล้ว แต่ไม่ได้บอกครัว',
            'ทำซ้ำ: คนหนึ่งบอกปากเปล่า อีกคนยื่นใบให้ ครัวเลยทำสองจาน',
            'คิดเงินขาด: สั่งเพิ่มทีหลัง แต่ไม่ได้จดลงบิล',
          ],
        },
        {
          h: 'ทำให้ครัวดูแค่ที่เดียว',
          p: [
            'ลูกค้าจะสั่งทางไหนก็ได้ แต่ครัวต้องดูแค่ที่เดียว นี่คือข้อที่ช่วยได้มากที่สุด และเริ่มได้โดยไม่ต้องซื้ออะไรเพิ่ม',
            'ร้านเล็กใช้ราวหนีบใบออเดอร์อันเดียวก็พอ ออเดอร์จากโทรศัพท์หรือแชตให้เขียนลงใบแบบเดียวกัน แล้วหนีบต่อคิวกันไป ห้ามสั่งครัวด้วยปากเปล่า ทำแค่นี้ให้ได้ทุกวันก่อน แล้วค่อยคิดเรื่องระบบ',
          ],
          quote: 'ลูกค้าสั่งได้หลายทาง แต่ครัวต้องดูแค่ที่เดียว',
        },
        {
          h: 'ให้ลูกค้าสแกน QR สั่งเองดีไหม',
          p: [
            'ดีตรงที่ลูกค้ากดเอง รายการไปโผล่ที่ครัวเลย ไม่ต้องมีคนจดแล้วเดินไปส่ง ร้านที่คนน้อยแต่โต๊ะเยอะจะช่วยได้มาก',
            'แต่ไม่ได้เหมาะกับทุกร้าน ถ้าลูกค้าประจำเป็นผู้ใหญ่ที่ชอบสั่งกับคน หรือสัญญาณเน็ตในร้านไม่ดี ให้มีเมนูเล่มและคนรับออเดอร์ไว้ด้วยเสมอ',
          ],
          list: [
            'เหมาะ: ร้านโต๊ะเยอะ เมนูไม่ซับซ้อน ลูกค้าสั่งเพิ่มบ่อย',
            'ยังไม่จำเป็น: ร้านไม่กี่โต๊ะ เจ้าของรับออเดอร์เองทันอยู่แล้ว',
            'ต้องมีให้ได้: ปุ่มปิดเมนูที่ของหมด ไม่งั้นลูกค้าสั่งมาแล้วต้องเดินไปขอโทษ',
          ],
        },
        {
          h: 'ออเดอร์จากแชตและโทรศัพท์',
          p: [
            'ออเดอร์ทางแชตพลาดบ่อยเพราะคุยกันยาวแล้วรายการกระจายอยู่หลายข้อความ ให้ทวนกลับไปเป็นข้อความเดียวทุกครั้ง แล้วรอลูกค้าตอบว่าถูกก่อนค่อยส่งเข้าครัว',
          ],
          list: [
            'ชื่อกับเบอร์โทร',
            'รายการ จำนวน และเรื่องที่ขอเป็นพิเศษ เช่นไม่เผ็ด หรือแพ้กุ้ง',
            'มารับเองหรือให้ส่ง และเอากี่โมง',
            'ยอดรวม และจ่ายแล้วหรือยัง ถ้าโอนมา ให้เช็กเงินเข้าในแอปธนาคารของร้าน อย่าดูแค่รูปสลิป',
          ],
        },
        {
          h: 'เมื่อไรถึงควรทำระบบของร้าน',
          p: [
            'ถ้าใช้ใบออเดอร์แบบเดียวกันแล้วยังพลาดอยู่ หรือปิดร้านแล้วต้องนั่งรวมยอดนานทุกคืน ก็ถึงเวลาดูระบบ เริ่มจากโปรแกรมขายหน้าร้านที่มีขายอยู่แล้วก่อน หลายเจ้ามีให้ลองใช้ ถ้าพอดีกับร้านก็ไม่ต้องจ้างทำ',
            'จ้างทำเองจะคุ้มเมื่อร้านมีวิธีทำงานที่โปรแกรมทั่วไปทำไม่ได้ เช่น มีหลายสาขา รับจัดเลี้ยง หรืออยากให้ลูกค้าสั่งผ่าน LINE ของร้านแล้วไปต่อกับสต็อกกับยอดขาย',
          ],
        },
        {
          h: 'เริ่มวันนี้ยังไง',
          p: [
            'พรุ่งนี้ลองแค่ 2 อย่าง คือใช้ใบออเดอร์แบบเดียวกันทุกทาง และจดทุกครั้งที่พลาด ครบ 7 วันเอามาดูกันในร้านว่าพลาดเรื่องไหนมากที่สุด แล้วแก้เรื่องนั้นก่อน',
            'ถ้าอยากให้ช่วยดูว่าร้านคุณควรใช้โปรแกรมที่มีอยู่แล้วหรือทำเอง ทักทีม Haliviq ได้ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี ถ้าโปรแกรมทั่วไปพอแล้ว เราจะบอกตรงๆ',
          ],
        },
      ],
      takeaways: [
        'จดออเดอร์ที่พลาด 7 วัน จะรู้ว่าควรแก้ตรงไหนก่อน',
        'ลูกค้าสั่งได้หลายทาง แต่ครัวต้องดูที่เดียว',
        'ออเดอร์ในแชต ให้ทวนเป็นข้อความเดียวก่อนส่งเข้าครัว',
        'QR ช่วยร้านที่โต๊ะเยอะ แต่ควรมีคนรับออเดอร์ไว้ด้วย',
        'ลองโปรแกรมที่มีขายอยู่แล้วก่อน ค่อยคิดเรื่องจ้างทำ',
      ],
      figCaption: 'ออเดอร์จากโต๊ะ โทรศัพท์ และแชต ไปรวมให้ครัวเห็นที่เดียว',
      faq: [
        { q: 'ร้านเล็กมีไม่กี่โต๊ะ ต้องใช้ระบบไหม', a: 'ยังไม่ต้อง ใช้ใบออเดอร์แบบเดียวกันกับราวหนีบหน้าครัวก็พอ ถ้ายังพลาดบ่อยหรือรวมยอดไม่ทันค่อยขยับ' },
        { q: 'เน็ตหลุดแล้วสั่งผ่าน QR ไม่ได้ ทำยังไง', a: 'เตรียมใบออเดอร์กระดาษไว้เสมอ และก่อนเลือกระบบ ให้ถามคนขายว่าถ้าเน็ตหลุดยังรับออเดอร์และพิมพ์บิลได้ไหม' },
        { q: 'รับออเดอร์ผ่าน LINE ได้ไหม', a: 'ได้ เริ่มจากคุยใน LINE OA แล้วทวนรายการให้ลูกค้ายืนยันก่อนส่งเข้าครัว ถ้าออเดอร์เยอะจนตอบไม่ทัน ค่อยทำหน้าสั่งอาหารที่เปิดใน LINE' },
      ],
    },
    en: {
      title: 'How Small Restaurants Can Stop Losing Orders',
      excerpt: 'Dine-in, phone, website and delivery apps all land at once. Here is how to get every order in front of the kitchen in one place, starting with fixes that cost nothing.',
      metaTitle: 'How Small Restaurants Can Stop Losing Orders',
      metaDescription: 'Orders from tables, phone, web and delivery apps get lost at peak hours. How to bring them into one queue, when QR ordering helps, and when to go custom.',
      intro: 'It is noon on Saturday. Every table is full, the phone is ringing, a delivery tablet keeps chirping, and someone in the kitchen is shouting to ask what table five ordered. When this happens every weekend, the staff are rarely the problem. Orders are arriving from several places and nobody has given them one place to go.',
      sections: [
        {
          h: 'Find out where orders go missing',
          p: [
            'Before you buy anything, write down every order mistake for seven days: what went wrong, and where the order came from. A week of notes will tell you which problem to fix first.',
          ],
          list: [
            'Written down wrong: unreadable handwriting, or a missing "no peanuts"',
            'Never reached the kitchen: taken over the phone or by message, then forgotten',
            'Made twice: one person called it out and another handed in a ticket',
            'Never billed: an extra added later that did not make it to the check',
          ],
        },
        {
          h: 'Give the kitchen one place to look',
          p: [
            'Customers can order however they like. The kitchen should only ever look in one place. This single rule does the most good, and it costs nothing to start.',
            'A small restaurant can do it with one ticket rail. Phone and message orders go on the same kind of ticket and join the same line. No verbal orders to the kitchen. Make that stick for a week or two before you think about software.',
          ],
          quote: 'Many ways to order, one place for the kitchen to look.',
        },
        {
          h: 'Should guests order by QR code?',
          p: [
            'With QR ordering, guests tap in their own order and it goes straight to the kitchen. That helps most when you have many tables and a small floor team.',
            'It does not suit everyone. Some guests want a printed menu and a person, and some dining rooms have poor reception. Keep both available.',
          ],
          list: [
            'Good fit: lots of tables, a simple menu, frequent second rounds',
            'Not needed yet: a handful of tables the team already keeps up with',
            'Must have: a quick way to mark a dish as sold out, so nobody orders it and then gets an apology',
          ],
        },
        {
          h: 'Phone, website and delivery app orders',
          p: [
            'Phone orders go wrong when details are assumed. Read the whole order back every time, and get a yes before it goes to the kitchen.',
            'Delivery apps often come with their own tablet. Ask your point-of-sale provider whether those orders can flow into the same system. If they cannot, make one person per shift responsible for moving them onto the kitchen line.',
          ],
          list: [
            'Name and phone number',
            'Items, quantities, allergies and special requests',
            'Pickup or delivery, and the time',
            'The total, and whether it has been paid',
          ],
        },
        {
          h: 'When a custom system makes sense',
          p: [
            'If you use one ticket format and orders still go missing, or closing out takes too long every night, it is time to look at software. Start with an off-the-shelf point-of-sale system. If one fits how you work, you do not need anything built.',
            'Custom work earns its cost when you do something standard products handle badly: catering quotes, several locations with different menus, or online ordering on your own site that has to match your stock and sales records.',
          ],
        },
        {
          h: 'What to do this week',
          p: [
            'Change two things tomorrow: use the same ticket for every order, and write down each mistake. After seven days, sit down with the team, find the most common mistake and fix that one first.',
            'If you are deciding between a ready-made system and a custom one, tell us how your restaurant runs through our contact page. The first conversation is free, and if an off-the-shelf product is enough, we will say so.',
          ],
        },
      ],
      takeaways: [
        'Log every order mistake for seven days before buying anything',
        'Let customers order anywhere, but give the kitchen one queue',
        'Read phone orders back and get a yes first',
        'QR ordering helps busy rooms, but keep a person and a printed menu',
        'Try off-the-shelf software before you pay for custom',
      ],
      figCaption: 'Orders from tables, phone and messages join one queue for the kitchen',
      faq: [
        { q: 'Does a restaurant with only a few tables need software?', a: 'Usually not. One ticket format and one rail by the kitchen can be enough. Move up when mistakes continue or closing out takes too long.' },
        { q: 'What happens to QR orders if the internet goes down?', a: 'Keep paper tickets ready. Before choosing a system, ask the provider whether it can still take orders and print checks offline.' },
        { q: 'Should I take orders on my own website or through delivery apps?', a: 'Many restaurants use both. Apps can help new customers find you, while your own site gives regulars a direct way to order. Compare the fees on each before deciding.' },
      ],
    },
  },
  {
    slug: 'small-hotel-direct-bookings',
    cat: 'Business',
    date: '2026-12-23',
    readMin: 6,
    tags: ['small hotel website', 'direct booking', 'homestay', 'resort', 'booking system'],
    related: ['website-redesign-keep-google-rankings', 'clinic-booking-no-missed-appointments', 'before-hiring-web-developer-checklist'],
    th: {
      title: 'รีสอร์ตและโฮมสเตย์เล็กๆ รับจองตรงเอง เริ่มยังไง',
      excerpt: 'แอปจองที่พักช่วยหาลูกค้าใหม่ได้ แต่ต้องเสียค่าคอมมิชชัน บทความนี้บอกวิธีให้แขกจองตรงกับที่พัก ไม่ให้ห้องชนกัน และไม่ต้องเลิกใช้แอป',
      metaTitle: 'รีสอร์ต โฮมสเตย์เล็กๆ รับจองตรงเอง เริ่มยังไง',
      metaDescription: 'ที่พักเล็กๆ อยากให้แขกจองตรง ไม่ต้องผ่านแอปทุกครั้ง ต้องมีอะไรบนเว็บบ้าง รับมัดจำยังไง และทำยังไงไม่ให้ห้องชนกัน เริ่มทีละขั้นได้เลย',
      intro: 'แขกคนเดิมมาพักทุกปี ชอบห้องเดิม จำชื่อเจ้าของได้ แต่ยังจองผ่านแอปทุกครั้ง เพราะไม่รู้ว่าจะจองตรงกับที่พักได้ยังไง ถ้าคุณทำรีสอร์ตหรือโฮมสเตย์เล็กๆ แขกกลุ่มนี้คือกลุ่มแรกที่ควรชวนให้จองตรง',
      sections: [
        {
          h: 'ไม่ต้องเลิกใช้แอปจองที่พัก',
          p: [
            'แอปอย่าง Agoda หรือ Booking.com ช่วยให้คนที่ไม่เคยรู้จักที่พักคุณมาเจอ ข้อนี้ยังมีประโยชน์มาก สิ่งที่ควรทำคือให้แขกเก่า คนที่เพื่อนแนะนำมา และคนที่ค้นชื่อที่พักคุณโดยตรง มีทางจองกับคุณเองได้ด้วย',
            'ลองเปิดยอดจองเดือนที่แล้ว นับดูว่ามีแขกเก่ากี่คนที่จองผ่านแอป แล้วดูว่าเสียค่าคอมมิชชันไปเท่าไร ตัวเลขนี้จะบอกเองว่าคุ้มที่จะทำทางจองตรงไหม',
          ],
        },
        {
          h: 'หน้าเว็บที่พักต้องมีอะไรบ้าง',
          p: [
            'แขกไม่ได้อยากอ่านประวัติยาวๆ แขกอยากรู้ว่าห้องเป็นยังไง ราคาเท่าไร ไปยังไง และว่างไหม ถ้าหาคำตอบไม่เจอ เขาก็กลับไปดูในแอป',
          ],
          list: [
            'รูปห้องจริงทุกแบบ รวมห้องน้ำ ถ่ายตอนกลางวัน เปิดม่าน',
            'ราคาแต่ละช่วง และรวมอะไรบ้าง เช่น อาหารเช้า ที่จอดรถ เตียงเสริม',
            'แผนที่ และบอกทางเป็นคำพูด เช่น "เลยปั๊มไป 200 เมตร เลี้ยวซ้าย"',
            'เวลาเข้าพัก เวลาออก สัตว์เลี้ยงเข้าได้ไหม ยกเลิกแล้วคืนเงินยังไง',
            'ปุ่มจองหรือปุ่มทัก LINE ที่เห็นได้โดยไม่ต้องเลื่อนหา',
          ],
          quote: 'แขกอยากรู้แค่ว่า ห้องเป็นยังไง ราคาเท่าไร แล้วว่างไหม',
        },
        {
          h: 'ทำยังไงไม่ให้ห้องชนกัน',
          p: [
            'นี่คือเรื่องที่เจ้าของที่พักกลัวที่สุด ขายห้องเดียวกันให้สองคน กฎคือต้องมีปฏิทินห้องหลักแค่อันเดียว ไม่ว่าแขกจะจองทางไหน ต้องลงที่ปฏิทินนี้ก่อนเสมอ',
            'ถ้ามีไม่กี่ห้องและจองวันละไม่กี่คน ใช้ปฏิทินในมือถือที่คนในบ้านเปิดดูร่วมกันได้ก็พอ แต่ต้องไปปิดห้องในแอปทันทีที่รับจองตรง ถ้าเริ่มทำไม่ทัน ค่อยใช้โปรแกรมจัดการห้องที่ช่วยปรับห้องว่างในทุกแอปให้ตรงกัน',
          ],
        },
        {
          h: 'รับมัดจำยังไงให้สบายใจทั้งสองฝ่าย',
          p: [
            'แขกที่จองตรงมักกังวลว่าโอนแล้วจะโดนโกงไหม เพราะมีเพจที่พักปลอมอยู่จริง ยิ่งที่พักดูมีตัวตนชัด แขกยิ่งกล้าโอน',
          ],
          list: [
            'ใช้ชื่อบัญชีที่ตรงกับชื่อที่พักหรือชื่อเจ้าของที่บอกไว้บนเว็บ',
            'ส่งข้อความยืนยันทุกครั้ง มีชื่อแขก วันเข้าออก ห้อง ยอดที่จ่ายแล้ว และยอดที่เหลือ',
            'เขียนเงื่อนไขยกเลิกให้ชัดก่อนรับเงิน ไม่ใช่มาบอกทีหลัง',
            'เช็กเงินเข้าในแอปธนาคารก่อนยืนยันห้อง อย่าดูแค่รูปสลิป',
          ],
        },
        {
          h: 'ชวนแขกเก่าให้จองตรง',
          p: [
            'ตอนแขกเช็กเอาต์คือจังหวะที่ดีที่สุด วางป้าย QR ของ LINE ที่พักไว้ตรงเคาน์เตอร์ แล้วบอกว่า "คราวหน้าทักมาจองตรงได้เลยนะ" ของแถมไม่ต้องแพง เช่น ให้เช็กเอาต์สายหน่อย หรือกาแฟเช้าฟรี',
            'ก่อนตั้งราคาจองตรงให้ถูกกว่าในแอป เปิดดูสัญญากับแอปก่อนว่ามีข้อห้ามเรื่องราคาไหม และอย่าส่งโปรโมชันหาแขกที่ไม่ได้ตกลงรับข่าวจากที่พัก',
          ],
        },
        {
          h: 'เริ่มทีละขั้น',
          p: [
            'เริ่มจาก LINE ของที่พักกับปฏิทินเดียวก่อน ถ้าแขกทักถามเรื่องเดิมซ้ำๆ ทุกวัน ค่อยทำหน้าเว็บที่ตอบเรื่องพวกนั้นให้ครบ และเมื่อตอบเรื่องห้องว่างไม่ทันแล้ว ค่อยเพิ่มระบบจองที่แขกเลือกวันเองได้',
            'ถ้าไม่แน่ใจว่าที่พักของคุณควรอยู่ขั้นไหน เล่าให้ทีม Haliviq ฟังได้ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี ถ้าแค่ LINE ก็พอแล้ว เราจะบอกตรงๆ',
          ],
        },
      ],
      takeaways: [
        'ใช้แอปหาแขกใหม่ แล้วให้แขกเก่าจองตรง',
        'เว็บต้องตอบให้ได้ว่าห้องเป็นยังไง ราคาเท่าไร ว่างไหม',
        'มีปฏิทินห้องหลักอันเดียว ห้องจะได้ไม่ชน',
        'บอกเงื่อนไขมัดจำและยกเลิกให้ชัดก่อนรับเงิน',
        'เริ่มจาก LINE แล้วค่อยเพิ่มเว็บกับระบบจอง',
      ],
      figCaption: 'จองทางไหนก็ตาม ลงปฏิทินห้องอันเดียวกัน แล้วส่งข้อความยืนยันให้แขก',
      faq: [
        { q: 'มีแค่ไม่กี่ห้อง ต้องมีเว็บไหม', a: 'ยังไม่จำเป็น LINE กับเพจที่มีรูปจริง ราคา และแผนที่ครบก็เริ่มได้ แต่ถ้ามีคนค้นชื่อที่พักใน Google บ่อย มีเว็บของตัวเองจะช่วยให้แขกเจอทางจองตรง' },
        { q: 'จองตรงต้องลดราคาให้แขกไหม', a: 'ไม่จำเป็น ให้เป็นของแถมก็ได้ เช่น เช็กเอาต์สาย หรืออาหารเช้า ถ้าจะลดราคา ให้ดูสัญญากับแอปจองที่พักก่อน' },
        { q: 'แขกต่างชาติจองตรงได้ไหม', a: 'ได้ ให้มีหน้าภาษาอังกฤษ บอกราคาเป็นบาทให้ชัด และมีวิธีจ่ายที่คนต่างชาติใช้ได้ เช่น บัตร หรือจ่ายตอนเข้าพักตามเงื่อนไขของที่พัก' },
      ],
    },
    en: {
      title: 'How Small Hotels and B&Bs Can Get More Direct Bookings',
      excerpt: 'Booking sites are good at finding new guests, but returning guests should not need them. How to take direct bookings without double-selling a room.',
      metaTitle: 'Direct Bookings for Small Hotels and B&Bs',
      metaDescription: 'How a small hotel, inn or B&B can win direct bookings: what your website needs, how to avoid double bookings, and how to handle deposits guests can trust.',
      intro: 'The same couple stays every fall, asks for the same room and knows your name. They still book through a travel site every time, because nobody has shown them another way. If you run a small hotel, inn or B&B, guests like these are the first ones to invite to book direct.',
      sections: [
        {
          h: 'You do not have to leave the booking sites',
          p: [
            'Sites such as Booking.com and Expedia put you in front of people who have never heard of you, and that is worth keeping. The aim is to give returning guests, referrals and people who search for you by name a way to book with you.',
            'Open last month\'s bookings. Count how many returning guests came through a booking site and add up the commission on those stays. That figure tells you whether a direct option is worth your time.',
          ],
        },
        {
          h: 'What your website has to answer',
          p: [
            'Guests are not looking for a long history of the property. They want to know what the room is like, what it costs, how to get there and whether it is free. If they cannot find out, they go back to the booking site.',
          ],
          list: [
            'Real photos of every room type, bathrooms included, taken in daylight',
            'Rates by season with taxes and fees shown, and what is included',
            'A map, plus parking and arrival directions in plain words',
            'Check-in and check-out times, pet policy and cancellation terms',
            'A booking button that is visible without scrolling, on a phone',
          ],
          quote: 'Guests want three answers: what is the room like, what does it cost, and is it free?',
        },
        {
          h: 'How to avoid double bookings',
          p: [
            'Selling one room twice is the fear that stops most owners. The rule is simple: keep one master calendar. Every booking goes there first, wherever it came from.',
            'With a few rooms and a few bookings a day, a shared phone calendar can work, as long as you close the room on every booking site the moment you take a direct booking. When that gets hard to keep up with, look at a channel manager, which keeps availability in step across sites.',
          ],
        },
        {
          h: 'Payments and deposits guests can trust',
          p: [
            'People hesitate to pay a property they found on their own. Clear terms and an established payment provider remove most of that doubt.',
          ],
          list: [
            'Take cards through a known payment provider. Never ask for card numbers by email or message.',
            'Send a confirmation with the guest\'s name, dates, room, amount paid and balance due.',
            'Show the cancellation policy before payment, not after.',
            'Put a real phone number on the site and answer it.',
          ],
        },
        {
          h: 'Invite returning guests to book direct',
          p: [
            'Checkout is the best moment. Hand over a small card with your web address and say, "Next time, book with us directly." A late checkout or free breakfast is often enough of a thank-you.',
            'Before you offer a lower rate on your own site, read your agreements with the booking sites for any rules on pricing. And only email offers to guests who agreed to receive them.',
          ],
        },
        {
          h: 'Build it one step at a time',
          p: [
            'Start with one calendar and one clear page that answers the common questions. When availability questions take up too much of your day, add a booking engine so guests can pick their own dates. Ready-made ones exist, so check those before paying for anything custom.',
            'Not sure which step you are at? Tell us about your property through our contact page. The first conversation is free, and if a ready-made tool is enough, we will say so.',
          ],
        },
      ],
      takeaways: [
        'Use booking sites for new guests and direct booking for returning ones',
        'Answer room, price and availability first',
        'Keep one master calendar so no room is sold twice',
        'Show deposit and cancellation terms before payment',
        'Try a ready-made booking engine before a custom build',
      ],
      figCaption: 'Every booking goes into one calendar, then the guest gets a confirmation',
      faq: [
        { q: 'Does a property with only a few rooms need a website?', a: 'It helps, because people who hear about you will search your name. One clear page with photos, rates, directions and a way to book is enough to start.' },
        { q: 'Do I have to offer a lower price for direct bookings?', a: 'No. An extra such as a late checkout works too. If you want to lower the rate, check your booking-site agreements first.' },
        { q: 'What is the difference between a booking engine and a channel manager?', a: 'A booking engine lets guests book on your own site. A channel manager keeps your availability matched across the different sites you sell on. Some products do both.' },
      ],
    },
  },
  {
    slug: 'website-redesign-keep-google-rankings',
    cat: 'Technology',
    date: '2026-12-23',
    readMin: 7,
    tags: ['website redesign', 'SEO migration', '301 redirects', 'Google Search Console', 'small business website'],
    related: ['nextjs-perf', 'before-hiring-web-developer-checklist', 'legacy-modernization'],
    th: {
      title: 'เปลี่ยนเว็บใหม่ ทำยังไงไม่ให้หายจาก Google',
      excerpt: 'หลายร้านทำเว็บใหม่สวยกว่าเดิม แต่คนที่เคยเจอจาก Google กลับหายไป ส่วนใหญ่กันได้ถ้าเตรียมก่อนเปลี่ยน บทความนี้มีรายการให้เช็กทีละข้อ',
      metaTitle: 'เปลี่ยนเว็บใหม่ ทำยังไงไม่ให้หายจาก Google',
      metaDescription: 'จะเปลี่ยนเว็บใหม่ต้องเตรียมอะไร ไม่ให้อันดับ Google ตก ลิงก์เก่าต้องพาไปไหน ต้องเช็กอะไรวันเปิดเว็บ พร้อมรายการให้เอาไปถามคนทำเว็บได้เลย',
      intro: 'เว็บเก่าใช้มาหลายปี หน้าตาดูเก่าแล้ว เลยจ้างทำใหม่ พอเปิดเว็บใหม่กลับเงียบ คนโทรมาน้อยลง เพราะหน้าที่ลูกค้าเคยเจอใน Google กดแล้วขึ้นว่าไม่พบหน้านี้ เรื่องนี้เกิดบ่อย และส่วนใหญ่กันได้ ถ้าคุยกับคนทำเว็บตั้งแต่ก่อนเริ่ม',
      sections: [
        {
          h: 'ทำไมเปลี่ยนเว็บแล้วคนหาย',
          p: [
            'Google จำแต่ละหน้าของเว็บจากที่อยู่ของหน้านั้น หรือที่เราเรียกว่าลิงก์ พอทำเว็บใหม่ ลิงก์มักเปลี่ยนไปด้วย ถ้าไม่ได้บอก Google ว่าหน้าเดิมย้ายไปไหน ก็เหมือนย้ายร้านแล้วไม่ติดป้ายบอกลูกค้า',
          ],
          list: [
            'ลิงก์เก่ากดแล้วไม่เจอหน้า',
            'เนื้อหาที่คนเคยค้นเจอถูกตัดทิ้ง เพราะอยากให้เว็บดูโล่ง',
            'เว็บใหม่ยังเปิดโหมด "ห้าม Google เข้า" ที่ใช้ตอนทำอยู่ แล้วลืมปิด',
            'เว็บใหม่สวยแต่โหลดช้ากว่าเดิมมากในมือถือ',
          ],
        },
        {
          h: 'ก่อนเริ่มทำ เก็บของเก่าไว้ก่อน',
          p: [
            'ขั้นนี้สำคัญที่สุด และต้องทำตอนเว็บเก่ายังเปิดอยู่ เพราะพอปิดไปแล้วจะย้อนมาเก็บยาก',
          ],
          list: [
            'จดลิงก์ทุกหน้าของเว็บเก่าไว้ในตารางเดียว',
            'เปิด Google Search Console ดูว่าหน้าไหนมีคนกดเข้ามามากที่สุด และเขาค้นคำว่าอะไร',
            'เก็บข้อความและรูปของหน้าพวกนั้นไว้ อย่าเพิ่งตัดทิ้ง',
            'สำรองเว็บเก่าทั้งเว็บ และเช็กว่าชื่อเว็บจดไว้เป็นชื่อของร้านคุณเอง',
          ],
        },
        {
          h: 'พาลิงก์เก่าไปหน้าใหม่ให้ถูก',
          p: [
            'ถ้าใช้ลิงก์เดิมได้ ให้ใช้ลิงก์เดิม ง่ายและปลอดภัยที่สุด ถ้าต้องเปลี่ยน ให้คนทำเว็บตั้งการย้ายแบบถาวร (เรียกว่า 301) จากหน้าเก่าไปหน้าใหม่ที่เรื่องเดียวกัน ทีละหน้า',
            'อย่าพาทุกลิงก์ไปรวมที่หน้าแรก ลูกค้าที่กดมาดู "ราคาซ่อมแอร์" แล้วเจอหน้าแรกก็ต้องหาใหม่ ส่วน Google ก็อาจมองว่าหน้านั้นหายไปแล้ว',
            'ตั้งแล้วให้เปิดทิ้งไว้นานๆ Google แนะนำอย่างน้อย 1 ปี',
          ],
          quote: 'ย้ายหน้าโดยไม่พาลิงก์เก่าไปด้วย ก็เหมือนย้ายร้านแล้วไม่ติดป้ายบอก',
        },
        {
          h: 'วันเปิดเว็บใหม่ เช็กอะไรบ้าง',
          p: [
            'เลือกวันที่ลูกค้าน้อย และให้คนทำเว็บอยู่ด้วยทั้งวัน อย่าเปิดเย็นวันศุกร์แล้วกลับบ้านกันหมด',
          ],
          list: [
            'ลองกดลิงก์เก่าที่คนเข้ามากที่สุด 10–20 ลิงก์ ต้องไปถูกหน้าทุกลิงก์',
            'ให้คนทำเว็บยืนยันว่าปิดโหมดห้าม Google เข้าแล้ว',
            'ส่งแผนผังเว็บใหม่ (sitemap) ใน Google Search Console',
            'ลองทุกปุ่มที่ลูกค้าใช้ติดต่อ ทั้งโทร LINE และแบบฟอร์ม ด้วยมือถือจริง',
            'แก้ลิงก์เว็บใน Google Maps, Facebook และ LINE ของร้านให้ตรง',
          ],
        },
        {
          h: 'หลังเปิดเว็บ ต้องรอนานแค่ไหน',
          p: [
            'อันดับขึ้นๆ ลงๆ ช่วงแรกเป็นเรื่องปกติ เว็บขนาดเล็กถึงกลาง Google ใช้เวลาราวไม่กี่สัปดาห์กว่าจะย้ายหน้าส่วนใหญ่เสร็จ เว็บใหญ่กว่านั้นก็นานกว่า',
            'ช่วงเดือนแรกให้เปิด Search Console ดูอาทิตย์ละครั้ง ถ้ามีหน้าที่ขึ้นว่าไม่พบ ให้พาไปหน้าที่ถูก และไม่มีใครรับประกันอันดับ Google ได้ ใครบอกว่ารับประกัน ให้ระวังไว้ก่อน',
          ],
        },
        {
          h: 'คำถามที่ควรถามคนทำเว็บก่อนจ้าง',
          p: [
            'เอา 4 ข้อนี้ไปถามได้เลย ถ้าเขาตอบได้ชัด แปลว่าเคยคิดเรื่องนี้มาแล้ว',
            'ถ้ามีเว็บเก่าอยู่และกำลังจะเปลี่ยน ส่งลิงก์มาให้ทีม Haliviq ช่วยดูก่อนได้ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี ถ้าเว็บเดิมแค่แก้บางจุดก็พอ เราจะบอกตรงๆ',
          ],
          list: [
            'จะเก็บลิงก์เดิมไว้ไหม ถ้าไม่เก็บ มีตารางพาลิงก์เก่าไปหน้าใหม่ไหม',
            'หน้าไหนที่จะตัดทิ้ง และรู้ไหมว่าหน้านั้นมีคนเข้าจาก Google เท่าไร',
            'ใครเป็นคนเช็กวันเปิดเว็บ และดูแลต่ออีกกี่วัน',
            'ถ้าเว็บใหม่มีปัญหา กลับไปใช้เว็บเก่าได้เร็วแค่ไหน',
          ],
        },
      ],
      takeaways: [
        'เก็บลิงก์ทุกหน้าของเว็บเก่าไว้ก่อนเริ่มทำ',
        'ใช้ลิงก์เดิมได้ให้ใช้ ถ้าเปลี่ยน ต้องพาไปหน้าเรื่องเดียวกัน',
        'อย่าพาทุกลิงก์ไปหน้าแรก',
        'วันเปิดเว็บ เช็กว่าปิดโหมดห้าม Google เข้าแล้ว',
        'อันดับแกว่งช่วงแรกเป็นเรื่องปกติ ดูทุกอาทิตย์ในเดือนแรก',
      ],
      figCaption: 'หน้าเก่าแต่ละหน้า พาไปหน้าใหม่ที่เป็นเรื่องเดียวกัน',
      faq: [
        { q: 'เปลี่ยนแค่หน้าตา ลิงก์เหมือนเดิม อันดับจะตกไหม', a: 'เสี่ยงน้อยกว่าเปลี่ยนลิงก์มาก แต่ยังแกว่งได้ถ้าตัดเนื้อหาออกหรือเว็บโหลดช้าลง ให้เก็บข้อความสำคัญของหน้าที่คนเข้ามากไว้' },
        { q: 'เปลี่ยนชื่อเว็บด้วย ต้องทำอะไรเพิ่ม', a: 'ต้องพาลิงก์เก่าทุกหน้าไปเว็บชื่อใหม่ แล้วแจ้งย้ายที่อยู่ใน Google Search Console และอย่าเพิ่งเลิกต่ออายุชื่อเดิม' },
        { q: 'เปิดเว็บใหม่ไปแล้ว คนหาย ยังแก้ได้ไหม', a: 'หลายกรณีแก้ได้ เริ่มจากดูใน Search Console ว่าหน้าไหนขึ้นว่าไม่พบ แล้วพาไปหน้าที่ถูก ยิ่งทำเร็วยิ่งดี' },
      ],
    },
    en: {
      title: 'How to Redesign Your Website Without Losing Google Rankings',
      excerpt: 'A new site can look better and still bring in fewer calls, because the pages people found on Google are gone. A checklist to work through before, during and after launch.',
      metaTitle: 'Redesign Your Website Without Losing Rankings',
      metaDescription: 'A plain checklist for small businesses: what to save before a website redesign, how to redirect old pages, what to test on launch day, and what to expect after.',
      intro: 'The old site looked dated, so you paid for a new one. It launches, it looks great, and the phone goes quiet. The pages customers used to find on Google now say "page not found." This is a common way for a redesign to go wrong, and most of it is preventable if you raise it with your developer before the work starts.',
      sections: [
        {
          h: 'Why traffic drops after a redesign',
          p: [
            'Google knows each page by its address. A redesign often changes those addresses. If nobody tells Google where a page went, it is like moving your shop without leaving a sign on the old door.',
          ],
          list: [
            'Old links lead to a "page not found" error',
            'Text that people were finding you by was cut to make the design cleaner',
            'The setting that hides an unfinished site from Google was left on',
            'The new site is heavier and much slower on a phone',
          ],
        },
        {
          h: 'Before work starts: save what you have',
          p: [
            'This is the most important step, and it has to happen while the old site is still online.',
          ],
          list: [
            'List every page address on the old site in one spreadsheet',
            'In Google Search Console, note which pages get the most clicks and which searches bring them',
            'Keep the text and images from those pages, even if the layout changes',
            'Back up the whole site, and confirm that your business owns the domain name',
          ],
        },
        {
          h: 'Send each old page to the right new one',
          p: [
            'If an address can stay the same, keep it. That is the simplest and safest choice. If it has to change, ask for a permanent redirect (a 301) from each old page to the new page on the same topic.',
            'Do not point everything at the home page. Someone who clicked on "AC repair pricing" has to start over, and Google may treat the old page as missing anyway.',
            'Leave the redirects in place. Google recommends keeping them for at least a year.',
          ],
          quote: 'Changing addresses without redirects is like moving your shop and leaving no sign on the old door.',
        },
        {
          h: 'Launch day checklist',
          p: [
            'Pick a quiet day and make sure your developer is available for all of it. Avoid launching late on a Friday.',
          ],
          list: [
            'Click the 10 to 20 old links that got the most visits. Each should land on the right page.',
            'Get confirmation that the "hide from search engines" setting is off',
            'Submit the new sitemap in Google Search Console',
            'Test every call button and contact form on a real phone, and check that the message arrives',
            'Update your website link on your Google Business Profile and social pages',
          ],
        },
        {
          h: 'What to expect afterward',
          p: [
            'Some movement in rankings is normal at first. For a small or medium-sized site, it can take a few weeks for Google to move most pages over. Larger sites take longer.',
            'Check Search Console once a week for the first month. If a page shows up as not found, redirect it. And be careful with anyone who guarantees a Google ranking, because nobody can.',
          ],
        },
        {
          h: 'Four questions to ask before you hire',
          p: [
            'A developer who has done this before will have clear answers.',
            'Planning a redesign? Send us your current address through our contact page and we will take a look. The first conversation is free, and if your site only needs a few fixes, we will say so.',
          ],
          list: [
            'Will you keep the current page addresses? If not, will I get a list showing where each old page goes?',
            'Which pages are you removing, and how much Google traffic do they get?',
            'Who checks the site on launch day, and how long do you watch it afterward?',
            'If something breaks, how quickly can we go back to the old site?',
          ],
        },
      ],
      takeaways: [
        'Save every old page address before the work starts',
        'Keep addresses where you can, and redirect the rest page by page',
        'Do not send every old link to the home page',
        'On launch day, confirm Google is allowed in',
        'Expect some movement, and check weekly for the first month',
      ],
      figCaption: 'Each old page leads to the new page on the same topic',
      faq: [
        { q: 'Will rankings drop if only the design changes and the addresses stay the same?', a: 'The risk is much lower. Rankings can still move if you cut useful text or the new site is slower, so keep the main content of your busiest pages.' },
        { q: 'What if I am also changing my domain name?', a: 'Redirect every old page to the new domain, then use the Change of Address tool in Google Search Console. Keep renewing the old domain so the redirects go on working.' },
        { q: 'My new site is already live and traffic fell. Is it too late?', a: 'Often not. Look in Search Console for pages reported as not found and redirect them to the closest match. The sooner you do it, the better.' },
      ],
    },
  },
]
