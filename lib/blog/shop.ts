import type { Article } from '@/lib/blog-types'

// Plain-Thai posts for shop and small-business owners.
export const shopArticles: Article[] = [
  {
    slug: 'shop-app-or-line-oa',
    cat: 'Business',
    date: '2026-12-17',
    readMin: 6,
    tags: ['LINE OA', 'LINE Mini App', 'mobile app', 'small business', 'Thailand'],
    related: ['how-to-write-test-cases', 'mobile-payments-asean', 'build-vs-buy'],
    th: {
      title: 'ร้านเล็กต้องมีแอปไหม หรือแค่ LINE OA ก็พอ',
      excerpt: 'หลายร้านอยากมีแอปของตัวเอง แต่ลูกค้าไม่อยากโหลดแอปเพิ่ม บทความนี้ช่วยดูว่าร้านคุณควรเริ่มจาก LINE OA, LINE Mini App หรือทำแอปจริง',
      metaTitle: 'ร้านเล็กต้องมีแอปไหม หรือแค่ LINE OA ก็พอ',
      metaDescription: 'เทียบให้เห็นชัด LINE OA, LINE Mini App และแอปมือถือของร้านเอง แบบไหนเหมาะกับร้านเล็ก ร้านต่างจังหวัด และควรเริ่มจากตรงไหนก่อน',
      intro: 'เจ้าของร้านหลายคนเคยคิดว่า "ร้านเราน่าจะมีแอปเป็นของตัวเองบ้าง" แต่พอถามลูกค้าจริงๆ ส่วนใหญ่ไม่อยากโหลดแอปเพิ่มในมือถือ คำถามที่ควรถามก่อนจึงไม่ใช่ "ทำแอปเท่าไร" แต่เป็น "ลูกค้าของเราใช้อะไรอยู่แล้วทุกวัน" ซึ่งสำหรับคนไทยส่วนใหญ่ คำตอบคือ LINE',
      sections: [
        {
          h: 'LINE OA ทำอะไรได้บ้าง',
          p: [
            'LINE OA คือบัญชี LINE ของร้าน ลูกค้ากดเพิ่มเพื่อนแล้วทักมาคุยได้เลย ร้านส่งโปรโมชัน ตอบคำถาม รับออเดอร์ และแจ้งข่าวได้ในที่เดียว ลูกค้าไม่ต้องโหลดอะไรเพิ่ม',
            'สำหรับร้านที่เพิ่งเริ่ม LINE OA มักพอแล้ว โดยเฉพาะถ้าลูกค้าส่วนใหญ่เป็นขาประจำในพื้นที่ ข้อจำกัดคือพอออเดอร์เยอะขึ้น การรับออเดอร์ผ่านแชตจะเริ่มจดตกหล่น ตอบไม่ทัน และนับยอดยาก',
          ],
        },
        {
          h: 'LINE Mini App คือขั้นกลางที่หลายร้านมองข้าม',
          p: [
            'LINE Mini App คือหน้าร้านเล็กๆ ที่เปิดในแอป LINE ได้เลย ลูกค้าเลือกสินค้า จองคิว สะสมแต้ม หรือดูประวัติการซื้อได้ โดยไม่ต้องโหลดแอปใหม่',
            'ข้อดีคือออเดอร์ไม่ต้องพิมพ์ในแชตอีกต่อไป ข้อมูลเข้าระบบเป็นรายการชัดเจน ร้านดูยอดในมือถือได้ เหมาะกับร้านที่ลูกค้าสั่งซ้ำบ่อย เช่น ร้านอาหาร ร้านกาแฟ ร้านเสริมสวย หรือร้านที่มีระบบสมาชิก',
          ],
          list: [
            'ลูกค้าไม่ต้องโหลดแอปเพิ่ม เปิดจาก LINE ได้เลย',
            'รับออเดอร์หรือจองคิวเป็นรายการ ไม่ต้องอ่านแชตทีละข้อความ',
            'สะสมแต้ม คูปอง และส่งข่าวหาลูกค้าที่เคยซื้อได้',
            'เจ้าของร้านดูยอดขายในมือถือได้ทุกวัน',
          ],
        },
        {
          h: 'เมื่อไหร่ถึงควรทำแอปของร้านเอง',
          p: [
            'แอปของร้านเองเหมาะเมื่อลูกค้าใช้งานบ่อยมากจริงๆ เช่น เปิดทุกวันหรือหลายครั้งต่อสัปดาห์ ต้องใช้ความสามารถของมือถือเต็มที่ เช่น แจ้งเตือนแบบละเอียด แผนที่ติดตามรถส่งของ หรือใช้งานตอนไม่มีเน็ต',
            'อีกกรณีคือธุรกิจที่มีลูกค้าจำนวนมากและอยากคุมประสบการณ์ทั้งหมดเอง ไม่อยากขึ้นกับแพลตฟอร์มอื่น แต่ต้องเตรียมใจว่าแอปต้องมีคนดูแลต่อเนื่อง ทั้งอัปเดตตามมือถือรุ่นใหม่และแก้ปัญหาที่ลูกค้าแจ้งมา',
          ],
          quote: 'อย่าเริ่มจากคำถามว่าอยากมีแอปไหม ให้เริ่มจากว่าลูกค้าใช้อะไรอยู่แล้วทุกวัน',
        },
        {
          h: 'วิธีเลือกแบบง่ายๆ',
          p: [
            'ลองตอบคำถามสามข้อนี้ ถ้าตอบว่า "ไม่" เกือบทุกข้อ LINE OA ก็เพียงพอ ถ้าเริ่มมี "ใช่" สักข้อสองข้อ LINE Mini App น่าจะคุ้ม ถ้าตอบ "ใช่" ทุกข้อ ค่อยคุยเรื่องทำแอปของร้านเอง',
          ],
          list: [
            'ออเดอร์ต่อวันเยอะจนตอบแชตไม่ทันหรือจดผิดบ่อยไหม',
            'ลูกค้าซื้อซ้ำหรือจองซ้ำเป็นประจำไหม',
            'ร้านต้องการให้ลูกค้าเปิดใช้งานแทบทุกวันไหม',
          ],
        },
        {
          h: 'เริ่มเล็กแล้วค่อยขยาย',
          p: [
            'ทางที่ปลอดภัยที่สุดสำหรับร้านส่วนใหญ่คือเริ่มจากสิ่งที่ลูกค้าใช้อยู่แล้ว เปิด LINE OA ให้เป็นระบบก่อน พอออเดอร์เยอะขึ้นค่อยเพิ่ม LINE Mini App และเก็บแอปของร้านเองไว้เป็นขั้นต่อไปเมื่อมีเหตุผลชัดเจน',
            'ข้อมูลลูกค้าและออเดอร์ที่เก็บไว้ตั้งแต่วันนี้ จะใช้ต่อได้ทุกขั้น ไม่ต้องเริ่มนับหนึ่งใหม่ ถ้าอยากรู้ว่าร้านคุณควรเริ่มจากตรงไหน ทักมาคุยกับทีม Haliviq ได้เลย',
          ],
        },
      ],
      takeaways: [
        'เริ่มจากสิ่งที่ลูกค้าใช้อยู่แล้วทุกวัน ซึ่งส่วนใหญ่คือ LINE',
        'LINE OA พอสำหรับร้านที่เพิ่งเริ่มและออเดอร์ยังไม่เยอะ',
        'LINE Mini App เหมาะกับร้านที่ลูกค้าสั่งซ้ำหรือจองคิวบ่อย',
        'แอปของร้านเองคุ้มเมื่อลูกค้าเปิดใช้แทบทุกวัน และมีคนดูแลต่อเนื่อง',
      ],
      figCaption: 'สามขั้นของร้านบนมือถือ: LINE OA, LINE Mini App และแอปของร้านเอง',
      faq: [
        { q: 'LINE Mini App ต้องให้ลูกค้าโหลดอะไรไหม?', a: 'ไม่ต้อง ลูกค้าเปิดจากแอป LINE ที่มีอยู่แล้วได้เลย เช่น กดจากเมนูใน LINE OA ของร้าน' },
        { q: 'ทำ LINE OA ก่อน แล้วค่อยทำ Mini App ทีหลังได้ไหม?', a: 'ได้ และเป็นทางที่แนะนำ ลูกค้าที่เพิ่มเพื่อนไว้แล้วจะใช้ Mini App ต่อได้ทันที' },
        { q: 'ร้านต่างจังหวัดใช้แบบนี้ได้ไหม?', a: 'ได้ทุกจังหวัด เพราะทุกอย่างอยู่บนมือถือและ LINE ทีมงานคุยและส่งงานผ่านออนไลน์ได้' },
      ],
    },
    en: {
      title: 'Does a Small Shop Need an App, or Is LINE OA Enough?',
      excerpt: 'Many shop owners want their own app, but customers rarely want to download another one. Here is how to choose between LINE OA, a LINE Mini App and a full app.',
      metaTitle: 'Small Shop App or LINE OA? How to Choose',
      metaDescription: 'A plain comparison of LINE OA, LINE Mini Apps and a shop’s own mobile app for small businesses in Thailand, and where to start first.',
      intro: 'Many shop owners have thought "we should have our own app". Ask customers, though, and most do not want another app on their phone. So the first question is not how much an app costs but what your customers already use every day. For most people in Thailand, that is LINE.',
      sections: [
        {
          h: 'What LINE OA can do',
          p: [
            'LINE OA is your shop’s LINE account. Customers add it as a friend and message you directly. You can send promotions, answer questions, take orders and post news in one place, and customers install nothing.',
            'For a shop that is just starting, LINE OA is often enough, especially with mostly local regulars. The limit appears as orders grow: taking orders in chat leads to missed messages, slow replies and totals that are hard to count.',
          ],
        },
        {
          h: 'LINE Mini App: the middle step many shops skip',
          p: [
            'A LINE Mini App is a small storefront that opens inside LINE. Customers can pick products, book a slot, collect points or see past orders without installing a new app.',
            'Orders stop arriving as chat messages and become clear records, and the owner can check sales on a phone. It suits shops with repeat customers, such as restaurants, cafés, salons or anything with a membership.',
          ],
          list: [
            'No extra download: it opens from LINE',
            'Orders and bookings arrive as a list, not a stream of chat',
            'Points, coupons and messages to past customers',
            'Daily sales visible on the owner’s phone',
          ],
        },
        {
          h: 'When your own app makes sense',
          p: [
            'Your own app fits when customers use it very often, daily or several times a week, or when you need the phone’s full abilities, such as detailed notifications, live delivery tracking or offline use.',
            'It also fits larger businesses that want full control of the experience. Plan for ongoing care: updates for new phones and fixes for issues customers report.',
          ],
          quote: 'Do not start with "do we want an app?" Start with what your customers already use every day.',
        },
        {
          h: 'A simple way to choose',
          p: [
            'Answer these three questions. Mostly "no" means LINE OA is enough. One or two "yes" answers suggest a LINE Mini App. "Yes" to all three is when to discuss your own app.',
          ],
          list: [
            'Are there so many orders that chat replies fall behind or mistakes happen?',
            'Do customers reorder or rebook regularly?',
            'Do you need customers to open it almost every day?',
          ],
        },
        {
          h: 'Start small, then grow',
          p: [
            'The safest path for most shops is to start with what customers already use: set up LINE OA properly, add a Mini App when orders grow, and keep a full app for when there is a clear reason.',
            'The customer and order data you collect today carries over to every step. If you want to know where your shop should start, talk to the Haliviq team.',
          ],
        },
      ],
      takeaways: [
        'Start with what customers already use every day, usually LINE',
        'LINE OA is enough for new shops with modest order volume',
        'A LINE Mini App suits repeat orders and bookings',
        'Your own app pays off when customers open it almost daily and someone maintains it',
      ],
      figCaption: 'Three steps for a shop on mobile: LINE OA, LINE Mini App and your own app',
      faq: [
        { q: 'Do customers need to install anything for a LINE Mini App?', a: 'No. It opens from the LINE app they already have, for example from your LINE OA menu.' },
        { q: 'Can we start with LINE OA and add a Mini App later?', a: 'Yes, and that is the recommended path. Customers who already follow you can use the Mini App straight away.' },
        { q: 'Does this work for shops outside Bangkok?', a: 'Yes, anywhere in Thailand. Everything runs on phones and LINE, and the work can be done online.' },
      ],
    },
  },
  {
    slug: 'clinic-booking-no-missed-appointments',
    cat: 'Business',
    date: '2026-12-17',
    readMin: 6,
    tags: ['clinic booking', 'appointment system', 'LINE booking', 'clinic', 'Thailand'],
    related: ['shop-app-or-line-oa', 'thailand-pdpa-guide', 'case-dsk-aesthetics'],
    th: {
      title: 'ระบบจองคิวคลินิก: เลิกลืมนัด เลิกคิวชน ลูกค้าจองเองได้ใน LINE',
      excerpt: 'คลินิกส่วนใหญ่ยังรับนัดทางโทรศัพท์และจดในสมุด ทำให้คิวชนและลูกค้าลืมมา บทความนี้เล่าว่าระบบจองคิวช่วยอะไรได้ และควรมีอะไรบ้าง',
      metaTitle: 'ระบบจองคิวคลินิก เลิกลืมนัด เลิกคิวชน',
      metaDescription: 'ระบบจองคิวคลินิกช่วยอะไรได้บ้าง ลูกค้าจองเองผ่าน LINE ส่งเตือนก่อนนัด ลดคิวชนและคนไม่มาตามนัด พร้อมเช็กลิสต์สิ่งที่ระบบควรมี',
      intro: 'คลินิกความงาม คลินิกทันตกรรม หรือคลินิกสัตว์หลายแห่ง ยังรับนัดทางโทรศัพท์แล้วจดลงสมุดหรือปฏิทินกระดาษ วันที่คนไข้เยอะ พนักงานต้องรับสายไปด้วย ดูแลคนไข้หน้าเคาน์เตอร์ไปด้วย ผลคือจดนัดผิด คิวชนกัน และคนไข้ลืมมาโดยไม่มีใครเตือน',
      sections: [
        {
          h: 'ปัญหาที่คลินิกเจอบ่อย',
          p: [
            'ปัญหาส่วนใหญ่ไม่ได้มาจากคนทำงานไม่ดี แต่มาจากการที่ข้อมูลนัดอยู่หลายที่ บางนัดอยู่ในสมุด บางนัดอยู่ในแชต LINE บางนัดจำไว้ในหัว พอมีคนลาหรือเปลี่ยนกะ ข้อมูลก็หาย',
          ],
          list: [
            'คนไข้สองคนได้คิวเดียวกัน เพราะจดคนละที่',
            'คนไข้ลืมนัด ไม่มีใครโทรเตือน เก้าอี้ว่างทั้งชั่วโมง',
            'พนักงานรับสายทั้งวัน ไม่มีเวลาดูแลคนที่อยู่หน้าร้าน',
            'อยากรู้ว่าเดือนนี้มีนัดกี่ราย ต้องนั่งนับในสมุด',
          ],
        },
        {
          h: 'ระบบจองคิวช่วยอะไรได้',
          p: [
            'ระบบจองคิวคือปฏิทินกลางที่ทุกคนในคลินิกเห็นตรงกัน คนไข้เลือกวันเวลาว่างได้เองผ่านลิงก์หรือเมนูใน LINE ระบบไม่ยอมให้จองช่วงที่เต็มแล้ว คิวจึงไม่ชน',
            'ก่อนถึงวันนัด ระบบส่งข้อความเตือนให้อัตโนมัติ คนไข้กดยืนยันหรือขอเลื่อนได้เอง พนักงานไม่ต้องโทรไล่ทีละคน และเจ้าของคลินิกเปิดดูได้ในมือถือว่าวันนี้มีนัดกี่ราย ใครยืนยันแล้ว ใครยังไม่ยืนยัน',
          ],
          quote: 'ข้อความเตือนก่อนนัดหนึ่งข้อความ ช่วยให้เก้าอี้ไม่ว่างฟรีได้หลายชั่วโมงต่อเดือน',
        },
        {
          h: 'ระบบที่ดีควรมีอะไรบ้าง',
          p: [
            'ไม่จำเป็นต้องมีทุกอย่างตั้งแต่วันแรก แต่ควรเช็กว่าระบบที่เลือกทำสิ่งเหล่านี้ได้ หรือเพิ่มได้ภายหลัง',
          ],
          list: [
            'คนไข้จองเองได้ผ่าน LINE หรือลิงก์ ไม่ต้องโหลดแอป',
            'ตั้งเวลาทำงานแยกตามหมอหรือพนักงานแต่ละคน และตามประเภทบริการที่ใช้เวลาไม่เท่ากัน',
            'ส่งข้อความเตือนก่อนนัด และให้คนไข้ยืนยันหรือเลื่อนเองได้',
            'พนักงานลงนัดแทนคนไข้ที่โทรมาได้ในปฏิทินเดียวกัน',
            'ดูสรุปจำนวนนัด คนที่ไม่มา และบริการยอดนิยมได้ในมือถือ',
            'เก็บข้อมูลคนไข้อย่างปลอดภัย และขอความยินยอมตาม PDPA',
          ],
        },
        {
          h: 'เรื่องข้อมูลคนไข้ต้องระวัง',
          p: [
            'ข้อมูลของคนไข้ เช่น ชื่อ เบอร์โทร และประวัติการรักษา เป็นข้อมูลส่วนบุคคล บางส่วนเป็นข้อมูลอ่อนไหว ระบบที่ใช้ควรจำกัดว่าใครเห็นอะไรได้บ้าง และไม่ควรส่งรายละเอียดการรักษาผ่านข้อความเตือนนัด',
            'เรื่อง PDPA แต่ละคลินิกมีรายละเอียดต่างกัน ถ้าไม่แน่ใจควรปรึกษาผู้เชี่ยวชาญด้านกฎหมายก่อนเริ่มเก็บข้อมูลจริง',
          ],
        },
        {
          h: 'เริ่มยังไงให้พนักงานใช้ได้จริง',
          p: [
            'ระบบที่ดีที่สุดคือระบบที่พนักงานยอมใช้ทุกวัน ควรเริ่มจากเปิดให้จองออนไลน์ควบคู่กับรับโทรศัพท์แบบเดิมไปก่อน ให้ทุกนัดไม่ว่าจะมาจากทางไหน ถูกลงในปฏิทินเดียวกัน ใช้สักสองสามสัปดาห์จนทุกคนคล่อง แล้วค่อยเพิ่มข้อความเตือนและรายงาน',
            'ถ้าอยากรู้ว่าคลินิกของคุณควรเริ่มจากตรงไหน ทักมาคุยกับทีม Haliviq ได้เลย',
          ],
        },
      ],
      takeaways: [
        'คิวชนและลืมนัดส่วนใหญ่มาจากข้อมูลนัดที่อยู่หลายที่',
        'ปฏิทินกลางที่ทุกคนเห็นตรงกันช่วยกันคิวชนได้ตั้งแต่ต้น',
        'ข้อความเตือนก่อนนัดช่วยลดคนไม่มาโดยไม่ต้องโทรไล่',
        'ระวังข้อมูลคนไข้ และอย่าส่งรายละเอียดการรักษาในข้อความเตือน',
        'เริ่มควบคู่กับวิธีเดิม แล้วค่อยเพิ่มฟีเจอร์เมื่อพนักงานคล่อง',
      ],
      figCaption: 'ปฏิทินนัดกลาง: คนไข้จองเอง ระบบเตือนก่อนนัด และเจ้าของดูได้ในมือถือ',
      faq: [
        { q: 'คนไข้สูงอายุที่ไม่ถนัดจองออนไลน์ทำยังไง?', a: 'ยังโทรมาได้เหมือนเดิม พนักงานลงนัดแทนในปฏิทินเดียวกัน ระบบจึงไม่ชนกับคนที่จองออนไลน์' },
        { q: 'ใช้กับคลินิกที่มีหมอหลายคนได้ไหม?', a: 'ได้ ควรเลือกระบบที่ตั้งเวลาทำงานแยกรายคนและแยกตามประเภทบริการได้' },
        { q: 'ต้องเลิกใช้สมุดนัดทันทีไหม?', a: 'ไม่จำเป็น ใช้ควบคู่กันช่วงแรกได้ ขอแค่ทุกนัดถูกลงในระบบด้วย' },
      ],
    },
    en: {
      title: 'Clinic Booking Systems: No More Missed or Double-Booked Appointments',
      excerpt: 'Many clinics still take bookings by phone and write them in a book, which leads to clashes and no-shows. What a booking system fixes, and what it should include.',
      metaTitle: 'Clinic Booking System: Stop No-Shows and Clashes',
      metaDescription: 'How a clinic booking system helps: patients book themselves via LINE, reminders go out before visits, clashes and no-shows drop. A checklist of what to look for.',
      intro: 'Many aesthetic, dental and veterinary clinics still take bookings by phone and write them in a book or paper calendar. On busy days, staff juggle calls and patients at the counter. Bookings get written down wrong, slots clash, and patients forget to come because nobody reminded them.',
      sections: [
        {
          h: 'Common problems',
          p: [
            'Most problems are not about careless staff. They come from bookings living in several places: some in a book, some in LINE chats, some in someone’s head. When a person is off or shifts change, information is lost.',
          ],
          list: [
            'Two patients get the same slot because it was noted in two places',
            'A patient forgets, nobody called, and a chair sits empty for an hour',
            'Staff spend the day on the phone instead of with patients in front of them',
            'Counting this month’s bookings means going through the book by hand',
          ],
        },
        {
          h: 'What a booking system fixes',
          p: [
            'A booking system is one shared calendar everyone sees. Patients pick an open time through a link or a LINE menu, and the system will not accept a slot that is already full, so clashes stop.',
            'Before each visit it sends a reminder automatically, and patients confirm or reschedule themselves. Staff stop calling one by one, and the owner can see on a phone how many visits are booked today and who has confirmed.',
          ],
          quote: 'One reminder message can save many empty chair-hours a month.',
        },
        {
          h: 'What a good system should include',
          p: [
            'You do not need everything on day one, but check that the system can do these, or add them later.',
          ],
          list: [
            'Patients book via LINE or a link, no app download',
            'Separate working hours per doctor or staff member, and per service length',
            'Reminders before visits, with self-service confirm or reschedule',
            'Staff can add phone bookings into the same calendar',
            'A phone-friendly summary of bookings, no-shows and popular services',
            'Secure storage of patient data and PDPA consent',
          ],
        },
        {
          h: 'Be careful with patient data',
          p: [
            'Names, phone numbers and treatment history are personal data, and some of it is sensitive. The system should limit who can see what, and reminders should never include treatment details.',
            'PDPA details differ between clinics. If unsure, consult a legal professional before collecting real data.',
          ],
        },
        {
          h: 'How to start so staff actually use it',
          p: [
            'The best system is the one staff use every day. Start by offering online booking alongside phone calls, with every booking, whatever its source, going into the same calendar. After a few weeks, once everyone is comfortable, add reminders and reports.',
            'If you want to know where your clinic should start, talk to the Haliviq team.',
          ],
        },
      ],
      takeaways: [
        'Clashes and no-shows mostly come from bookings kept in several places',
        'One shared calendar prevents clashes from the start',
        'Reminders cut no-shows without phoning everyone',
        'Protect patient data and keep treatment details out of reminders',
        'Run alongside the old way first, then add features',
      ],
      figCaption: 'One shared booking calendar: patients book themselves, reminders go out, the owner checks on a phone',
      faq: [
        { q: 'What about older patients who prefer phoning?', a: 'They can keep calling. Staff add the booking to the same calendar, so it never clashes with online bookings.' },
        { q: 'Does it work for clinics with several doctors?', a: 'Yes. Choose a system that sets hours per person and per service type.' },
        { q: 'Do we have to stop using the booking book right away?', a: 'No. Use both at first, as long as every booking also goes into the system.' },
      ],
    },
  },
  {
    slug: 'before-hiring-web-developer-checklist',
    cat: 'Business',
    date: '2026-12-17',
    readMin: 7,
    tags: ['hire web developer', 'freelancer vs agency', 'website project', 'checklist', 'Thailand'],
    related: ['restaurant-website-cost', 'build-vs-buy', 'how-to-write-test-cases'],
    th: {
      title: 'เช็กลิสต์ก่อนจ้างคนทำเว็บหรือแอป ไม่ให้โดนทิ้งงาน',
      excerpt: 'จ้างฟรีแลนซ์หรือบริษัทดี จ่ายเงินยังไงให้ปลอดภัย และต้องขออะไรตอนส่งงาน เช็กลิสต์ที่เจ้าของร้านควรรู้ก่อนเซ็นสัญญา',
      metaTitle: 'เช็กลิสต์ก่อนจ้างคนทำเว็บ ไม่ให้โดนทิ้งงาน',
      metaDescription: 'ก่อนจ้างทำเว็บหรือแอป ต้องถามอะไร จ้างฟรีแลนซ์หรือบริษัทดี แบ่งจ่ายเงินยังไง และต้องได้อะไรตอนส่งงาน เช็กลิสต์สำหรับเจ้าของร้านและธุรกิจเล็ก',
      intro: 'เรื่องที่เจ้าของร้านเล่าให้ฟังบ่อยที่สุดคือ "เคยจ้างคนทำเว็บแล้วติดต่อไม่ได้" งานค้างครึ่งทาง จะแก้อะไรก็ไม่รู้ต้องเข้าตรงไหน บางรายแม้แต่ชื่อเว็บก็ไม่ได้เป็นชื่อของร้านเอง เรื่องแบบนี้ป้องกันได้ถ้าตกลงให้ชัดตั้งแต่ก่อนเริ่มงาน',
      sections: [
        {
          h: 'ฟรีแลนซ์หรือบริษัท เลือกยังไง',
          p: [
            'ฟรีแลนซ์เหมาะกับงานเล็ก ขอบเขตชัด เช่น เว็บแนะนำร้านไม่กี่หน้า ข้อดีคือคุยตรงกับคนทำ ข้อควรระวังคือถ้าเขาไม่ว่างหรือเลิกรับงาน อาจไม่มีใครดูแลต่อ',
            'บริษัทหรือทีมเหมาะกับงานที่มีหลายส่วน เช่น ระบบรับออเดอร์ ระบบจองคิว หรือแอป เพราะมีคนออกแบบ คนเขียนระบบ และคนทดสอบ ถ้าคนหนึ่งลา งานก็ยังเดินต่อได้ ไม่ว่าเลือกแบบไหน เช็กลิสต์ด้านล่างใช้ได้เหมือนกัน',
          ],
        },
        {
          h: 'ก่อนเริ่มงาน ต้องถามอะไรบ้าง',
          p: [
            'คำตอบของคำถามเหล่านี้บอกได้มากกว่าราคา ถ้าอีกฝ่ายตอบไม่ได้หรือเลี่ยง ให้ระวังไว้ก่อน',
          ],
          list: [
            'ขอดูผลงานที่ใช้งานจริง และขอเบอร์ลูกค้าเก่าไว้สอบถาม',
            'งานนี้ทำอะไรได้บ้าง และอะไรไม่รวม (เขียนเป็นข้อๆ)',
            'ใช้เวลากี่สัปดาห์ แบ่งเป็นช่วงไหนบ้าง จะได้เห็นงานเมื่อไร',
            'ถ้าอยากแก้หลังส่งงาน คิดยังไง แก้ได้กี่รอบ',
            'ส่งงานแล้วใครดูแลต่อ ถ้าเว็บล่มต้องติดต่อใคร',
          ],
        },
        {
          h: 'แบ่งจ่ายเงินตามงานที่เห็น',
          p: [
            'อย่าจ่ายเต็มจำนวนก่อนเริ่มงาน ทางที่ปลอดภัยคือแบ่งจ่ายเป็นงวดตามงานที่เห็นจริง เช่น งวดแรกตอนเริ่ม งวดถัดไปตอนเห็นหน้าตาเว็บหรือระบบที่กดใช้ได้ และงวดสุดท้ายตอนส่งมอบครบ',
            'ทุกงวดควรระบุให้ชัดว่าต้องเห็นอะไรก่อนจ่าย ไม่ใช่แค่ "ทำไปแล้วครึ่งหนึ่ง" เพราะคำว่าครึ่งหนึ่งวัดไม่ได้',
          ],
          quote: 'จ่ายเงินตามงานที่เห็น ไม่ใช่ตามเวลาที่ผ่านไป',
        },
        {
          h: 'ตอนส่งงาน ต้องได้อะไรบ้าง',
          p: [
            'ข้อนี้สำคัญที่สุด และเป็นต้นเหตุของปัญหา "โดนทิ้งงานแล้วแก้อะไรไม่ได้" เกือบทุกครั้ง ทุกอย่างต่อไปนี้ควรเป็นชื่อร้านหรือชื่อคุณเอง',
          ],
          list: [
            'ชื่อเว็บ (โดเมน) จดในชื่อร้านหรือชื่อคุณ',
            'บัญชีที่ใช้เปิดเว็บ (โฮสติ้ง) เป็นบัญชีของคุณ หรือคุณเข้าได้',
            'ไฟล์งานและโค้ดทั้งหมด หรือสิทธิ์เข้าถึงที่เก็บโค้ด',
            'รหัสผ่านทุกระบบที่เกี่ยวข้อง และวิธีเปลี่ยนรหัส',
            'คู่มือสั้นๆ ว่าแก้ข้อความ รูป หรือราคาเองได้ยังไง',
          ],
        },
        {
          h: 'สัญญาณเตือนที่ควรระวัง',
          p: [
            'ถ้าเจอข้อใดข้อหนึ่งต่อไปนี้ ให้คุยให้ชัดก่อนเซ็น หรือพิจารณาเจ้าอื่น',
          ],
          list: [
            'ขอเงินเต็มจำนวนก่อนเริ่ม',
            'ไม่ยอมจดชื่อเว็บในชื่อของคุณ',
            'ไม่มีเอกสารบอกขอบเขตงาน มีแต่คุยปากเปล่า',
            'สัญญาว่าจะติดอันดับหนึ่ง Google หรือรับประกันยอดขาย',
            'ไม่ทดสอบบนมือถือจริงก่อนส่งงาน',
          ],
        },
        {
          h: 'สรุป',
          p: [
            'การจ้างทำเว็บหรือแอปไม่จำเป็นต้องน่ากลัว ขอแค่ตกลงขอบเขตงาน แบ่งจ่ายตามงานที่เห็น และให้ทุกอย่างเป็นชื่อของคุณตั้งแต่วันแรก ถ้าอยากให้ช่วยดูว่าใบเสนอราคาที่ได้มาครบหรือยัง ทักมาคุยกับทีม Haliviq ได้เลย',
          ],
        },
      ],
      takeaways: [
        'ฟรีแลนซ์เหมาะกับงานเล็ก ทีมเหมาะกับงานที่มีหลายส่วน',
        'ขอดูผลงานจริงและเขียนขอบเขตงานเป็นข้อๆ',
        'แบ่งจ่ายเงินตามงานที่เห็น ไม่จ่ายเต็มก่อนเริ่ม',
        'ชื่อเว็บ บัญชี และโค้ดต้องเป็นของคุณ',
        'ระวังคนที่รับประกันอันดับ Google หรือยอดขาย',
      ],
      figCaption: 'เช็กลิสต์ก่อนจ้าง: ขอบเขตงาน การแบ่งจ่าย และของที่ต้องได้ตอนส่งงาน',
      faq: [
        { q: 'ถ้าเคยโดนทิ้งงานไปแล้ว ยังกู้เว็บคืนได้ไหม?', a: 'ได้ในหลายกรณี ขึ้นกับว่าชื่อเว็บและบัญชีเปิดเว็บเป็นชื่อใคร ควรเช็กสองอย่างนี้ก่อนเป็นอันดับแรก' },
        { q: 'ควรมีสัญญาเป็นลายลักษณ์อักษรไหม แม้เป็นงานเล็ก?', a: 'ควรมี อย่างน้อยเป็นเอกสารสั้นๆ ที่ระบุขอบเขตงาน ระยะเวลา งวดจ่าย และสิ่งที่ต้องส่งมอบ' },
        { q: 'จ้างทีมต่างจังหวัดหรือกรุงเทพฯ ต่างกันไหม?', a: 'ไม่ต่างมาก งานส่วนใหญ่คุยและส่งผ่านออนไลน์ได้ สิ่งสำคัญคือเช็กลิสต์ในบทความนี้' },
      ],
    },
    en: {
      title: 'Checklist Before Hiring a Web or App Developer',
      excerpt: 'Freelancer or agency, how to pay safely, and what you must receive at handover: a checklist for shop owners before signing.',
      metaTitle: 'Checklist Before Hiring a Web Developer',
      metaDescription: 'What to ask before hiring someone to build your website or app, freelancer versus agency, how to split payments and what to get at handover.',
      intro: 'The story shop owners tell most often is "we hired someone to build our website and then couldn’t reach them". The work stalls halfway, nobody knows how to change anything, and sometimes even the domain is not in the shop’s name. All of this can be prevented by agreeing clearly before work starts.',
      sections: [
        {
          h: 'Freelancer or agency?',
          p: [
            'A freelancer suits small, well-defined work, such as a few-page shop website. You talk directly to the person doing the work, but if they become unavailable there may be nobody to continue.',
            'An agency or team suits work with several parts, such as ordering, booking or an app, because design, development and testing are covered and work continues if one person is away. Either way, the checklist below applies.',
          ],
        },
        {
          h: 'Questions to ask before starting',
          p: [
            'The answers tell you more than the price. If they cannot answer or avoid the question, be careful.',
          ],
          list: [
            'Show live work and give a past client to contact',
            'What is included and what is not, written as a list',
            'How many weeks, in which phases, and when you will see progress',
            'How changes after handover are charged and how many rounds are included',
            'Who looks after it after launch, and who to call if it goes down',
          ],
        },
        {
          h: 'Pay in stages, for work you can see',
          p: [
            'Never pay the full amount up front. Pay in stages tied to visible work: one at the start, one when you can see and click through the site or system, and the last at full handover.',
            'Each stage should say exactly what you must see before paying, not "half done", because half done cannot be measured.',
          ],
          quote: 'Pay for work you can see, not for time that has passed.',
        },
        {
          h: 'What you must receive at handover',
          p: [
            'This matters most, and it is behind almost every "abandoned project we can’t fix" story. Everything below should be in your or your shop’s name.',
          ],
          list: [
            'The domain, registered to you or the shop',
            'The hosting account, owned by you or accessible to you',
            'All files and code, or access to the code repository',
            'Passwords for every related system, and how to change them',
            'A short guide to editing text, images or prices yourself',
          ],
        },
        {
          h: 'Warning signs',
          p: [
            'If you see any of these, clarify before signing or consider someone else.',
          ],
          list: [
            'Asks for full payment before starting',
            'Will not register the domain in your name',
            'No written scope, only verbal promises',
            'Promises the top spot on Google or guaranteed sales',
            'Does not test on real phones before handover',
          ],
        },
        {
          h: 'Summary',
          p: [
            'Hiring someone to build a website or app does not have to be risky. Agree the scope, pay for work you can see, and keep everything in your name from day one. If you want a second opinion on a quote, talk to the Haliviq team.',
          ],
        },
      ],
      takeaways: [
        'Freelancers suit small jobs; teams suit multi-part projects',
        'See real work and write the scope as a list',
        'Pay in stages for visible work, never all up front',
        'Domain, accounts and code must be yours',
        'Be wary of guaranteed Google rankings or sales',
      ],
      figCaption: 'Before you hire: scope, staged payments and what you receive at handover',
      faq: [
        { q: 'We were already abandoned. Can we recover the site?', a: 'Often yes. It depends whose name the domain and hosting account are in, so check those two first.' },
        { q: 'Do we need a written contract even for small jobs?', a: 'Yes, at least a short document covering scope, timeline, payment stages and deliverables.' },
        { q: 'Does it matter if the team is in Bangkok or elsewhere?', a: 'Not much. Most work is discussed and delivered online. The checklist matters more than location.' },
      ],
    },
  },
  {
    slug: 'ai-for-small-shops',
    cat: 'AI',
    date: '2026-12-22',
    readMin: 6,
    tags: ['AI for small business', 'small shop', 'AI assistant', 'AI cost', 'Thailand'],
    related: ['shop-app-or-line-oa', 'clinic-booking-no-missed-appointments', 'restaurant-orders-no-missed-tickets'],
    th: {
      title: 'ร้านค้าใช้ AI ทำอะไรได้บ้าง และต้องมีงบเท่าไร',
      excerpt: 'AI ไม่ได้มีไว้ให้บริษัทใหญ่อย่างเดียว ร้านค้าก็ใช้ได้ บทความนี้บอกว่างานไหนลองเองได้เลยวันนี้ งานไหนต้องจ้างทำ และงบต่างกันตรงไหน',
      metaTitle: 'ร้านค้าใช้ AI ทำอะไรได้บ้าง งบเท่าไรถึงพอ',
      metaDescription: 'ร้านค้าใช้ AI ทำอะไรได้บ้าง เขียนโพสต์ อ่านบิล สรุปยอดขาย แปลภาษาคุยกับลูกค้า พร้อมบอกว่าแบบไหนเริ่มได้ฟรี และแบบไหนต้องจ้างทำระบบ AI ให้ร้าน',
      intro: 'ปิดร้านแล้วยังต้องนั่งคิดแคปชัน ไล่บวกบิล แล้วตอบแชตที่ค้างอยู่อีก งานพวกนี้ AI ช่วยได้ และหลายอย่างลองได้เลยคืนนี้โดยไม่ต้องจ้างใคร แต่บางอย่างต้องทำระบบให้ร้านโดยเฉพาะ ซึ่งใช้งบคนละเรื่องกัน บทความนี้แยกให้ดูว่าอะไรเป็นอะไร จะได้ไม่จ่ายเกินจำเป็น',
      sections: [
        {
          h: 'งานที่ลองเองได้เลย มีมือถือก็พอ',
          p: [
            'แอปอย่าง ChatGPT หรือ Gemini พิมพ์คุยเป็นภาษาไทยได้เลย บอกมันเหมือนบอกเด็กในร้านที่เพิ่งมาทำงานวันแรก ยิ่งบอกละเอียด ยิ่งได้ของที่ใช้ได้',
          ],
          list: [
            'เขียนโพสต์ขายของ: ลองพิมพ์ว่า "เขียนโพสต์ขายปลาเค็มกางมุ้ง ภาษาเป็นกันเอง ไม่เกิน 4 บรรทัด"',
            'ร่างคำตอบลูกค้า: ก๊อปคำถามยากๆ ไปให้มันช่วยร่าง แล้วแก้เป็นคำพูดของร้านก่อนส่ง',
            'แปลภาษา: ร้านที่มีลูกค้ามาเลย์ จีน หรือฝรั่ง ให้มันช่วยแปลเมนูกับป้ายราคาได้',
            'ช่วยคิดโปรโมชัน: เล่าว่าช่วงไหนเงียบ ของอะไรค้าง แล้วขอมา 5 แบบ เลือกอันที่ทำไหว',
          ],
        },
        {
          h: 'งานที่ต้องทำระบบให้ร้าน',
          p: [
            'แอปทั่วไปไม่รู้ว่าร้านคุณเหลือของกี่ชิ้น หรือเมื่อวานขายได้เท่าไร ถ้าอยากให้ AI ทำงานกับข้อมูลของร้านจริงๆ ต้องมีคนมาต่อให้',
            'ข้อแม้คือร้านต้องมีข้อมูลให้มันอ่านก่อน ถ้ายอดขายยังอยู่ในสมุดหลายเล่ม ให้เริ่มจากจดลงมือถือให้เป็นที่เดียวกันก่อน แล้วค่อยใส่ AI ทีหลัง',
          ],
          list: [
            'อ่านบิลแทนการนั่งพิมพ์: ถ่ายรูปบิลที่ซื้อของเข้าร้าน ให้ AI ดึงชื่อของ จำนวน และราคาออกมา แล้วให้คนดูอีกรอบก่อนบันทึก',
            'สรุปยอดให้ตอนเย็น: วันนี้ขายอะไรไปบ้าง อะไรขายดี อะไรใกล้หมด อ่านจบในมือถือ',
            'ถามข้อมูลร้านได้เลย: พิมพ์ถามว่า "เดือนนี้ปูนขายไปกี่ถุง" แทนการเปิดสมุดย้อนดู',
          ],
          quote: 'AI เก่งแค่ไหน ก็สรุปยอดที่ไม่มีใครจดไว้ไม่ได้',
        },
        {
          h: 'แล้วต้องมีงบเท่าไร',
          p: [
            'แบ่งง่ายๆ เป็น 3 ขั้น เริ่มจากขั้นแรกก่อนเสมอ ของ Haliviq ตัวที่เล็กสุดคือแชตบอตตอบคำถามที่ลูกค้าถามบ่อยใน LINE ราคาเต็มเริ่มที่ 35,000 บาท ส่วนงานที่ต้องต่อกับยอดขายหรือสต็อก เช่นอ่านบิลหรือสรุปยอด ราคาสูงกว่านี้ ต้องคุยกันก่อนถึงจะบอกได้ ราคาล่าสุดดูได้ที่หน้าราคาบนเว็บเรา',
            'ถ้าจ้างทำ อย่าลืมถามค่าใช้จ่ายหลังทำเสร็จด้วย เพราะ AI มักมีค่าใช้งานรายเดือนที่คิดตามการใช้จริง แยกจากค่าทำระบบ',
          ],
          list: [
            'ลองเอง: แอป AI หลายตัวมีแบบใช้ฟรี เสียแค่เวลานั่งลอง',
            'จ่ายรายเดือน: ถ้าใช้ทุกวันจนแบบฟรีไม่พอ ค่อยขยับไปแบบเสียเงิน ดูราคาในแอปก่อนสมัคร และเลือกแบบที่ยกเลิกเองได้',
            'จ้างทำให้ร้าน: ราคาขึ้นกับว่าให้ AI ทำงานกี่อย่าง และต้องต่อกับอะไรบ้าง',
          ],
        },
        {
          h: 'คุ้มไหม ลองคิดแบบนี้',
          p: [
            'ก่อนจ่ายเงิน จับเวลาดูว่างานนั้นกินเวลาวันละกี่นาที สมมติว่านั่งพิมพ์บิลวันละ 1 ชั่วโมง เดือนหนึ่งก็ราว 30 ชั่วโมง ลองคิดว่าถ้าได้เวลานั้นคืนมา คุณจะเอาไปทำอะไร แล้วเทียบกับเงินที่ต้องจ่าย',
            'ถ้างานนั้นทำแค่อาทิตย์ละ 10 นาที ยังไม่ต้องจ้างทำ ใช้แอปฟรีไปก่อนก็พอ',
          ],
        },
        {
          h: 'เรื่องที่อย่าเพิ่งปล่อยให้ AI ทำเอง',
          p: [
            'AI ตอบผิดได้ และมักตอบผิดแบบมั่นใจ งานที่พลาดแล้วเสียเงินหรือเสียลูกค้า ต้องมีคนดูก่อนเสมอ',
            'และอย่าเอารูปบัตรประชาชน เลขบัญชี หรือเบอร์ลูกค้าไปใส่ในแอป AI ทั่วไป ข้อมูลลูกค้าเป็นเรื่องที่ร้านต้องรับผิดชอบ',
          ],
          list: [
            'ตั้งราคา ให้ส่วนลด หรือยืนยันว่ามีของ',
            'ตัวเลขเงิน ภาษี และยอดโอน ต้องเทียบกับของจริงทุกครั้ง',
            'เรื่องยา สุขภาพ หรือคำแนะนำที่อาจเป็นอันตราย',
          ],
        },
        {
          h: 'เริ่มยังไงให้ได้ผลใน 1 อาทิตย์',
          p: [
            'เลือกงานเดียวที่เบื่อที่สุด แล้วให้ AI ช่วยงานนั้นทุกวันจนครบ 7 วัน จดไว้ว่าประหยัดเวลาได้เท่าไร และต้องแก้งานมันบ่อยไหม ครบอาทิตย์จะรู้เองว่าควรใช้ต่อ เปลี่ยนงาน หรือถึงเวลาทำระบบให้ร้าน',
            'ถ้าไม่แน่ใจว่างานของร้านใช้ AI ได้ไหม เล่าให้ทีม Haliviq ฟังได้ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี ถ้าแอปฟรีก็พอแล้ว เราจะบอกตรงๆ',
          ],
        },
      ],
      takeaways: [
        'เขียนโพสต์ แปลภาษา ร่างคำตอบ ลองเองได้เลย ไม่ต้องจ้าง',
        'อยากให้ AI รู้ยอดขายหรือของในร้าน ต้องทำระบบให้',
        'จดข้อมูลให้อยู่ที่เดียวก่อน แล้วค่อยใส่ AI',
        'เรื่องเงิน ราคา และข้อมูลลูกค้า ต้องมีคนดูเสมอ',
        'เริ่มทีละงาน ลอง 7 วัน แล้วค่อยตัดสินใจจ่าย',
      ],
      figCaption: 'ถ่ายรูปบิล ให้ AI ดึงรายการออกมา แล้วคนในร้านตรวจอีกรอบ',
      faq: [
        { q: 'ร้านเล็กๆ จำเป็นต้องใช้ AI ไหม', a: 'ไม่จำเป็น ถ้างานยังทำทันและไม่พลาด แต่ถ้าต้องนั่งทำงานเดิมซ้ำๆ ทุกคืน ลองแบบฟรีดูก่อนก็ไม่เสียหาย' },
        { q: 'ใช้คอมไม่เก่ง ใช้ AI ได้ไหม', a: 'ได้ ถ้าพิมพ์ LINE เป็น ก็พิมพ์คุยกับ AI ได้ หลายแอปกดพูดแทนพิมพ์ได้ด้วย' },
        { q: 'จ้างทำ AI ให้ร้าน ต้องเตรียมอะไรบ้าง', a: 'เตรียมงานที่อยากให้ช่วย 1–2 อย่าง กับตัวอย่างของจริง เช่น บิล 10 ใบ หรือยอดขายเดือนล่าสุด แค่นี้ก็เริ่มคุยได้' },
        { q: 'AI จะมาแทนคนในร้านไหม', a: 'งานในบทความนี้ยังต้องมีคนตรวจ AI ช่วยตัดงานซ้ำออก คนในร้านจะได้มีเวลาดูแลลูกค้ามากขึ้น' },
      ],
    },
    en: {
      title: 'What Can AI Do for a Small Shop, and What Does It Cost?',
      excerpt: 'Some AI jobs cost nothing but an evening of trying. Others need a system built around your shop. Here is how to tell them apart before you spend anything.',
      metaTitle: 'AI for Small Shops: What It Can Do and What It Costs',
      metaDescription: 'What AI can do for a small shop: write posts, translate menus, read supplier bills and sum up sales. What you can try for free and what needs a custom build.',
      intro: 'The shop is closed, but there is still a post to write, a stack of supplier bills to add up and messages to answer. AI can help with all of that. Some of it you can try tonight on your phone. Some of it needs a system built around your shop, which is a different budget altogether. This guide separates the two so you do not pay for more than you need.',
      sections: [
        {
          h: 'What you can try tonight with just a phone',
          p: [
            'Apps such as ChatGPT and Gemini work in plain language. Brief them the way you would brief a new hire on their first day: the more detail you give, the more usable the result.',
          ],
          list: [
            'Sales posts: "Write a friendly post about our new cold brew, four lines at most."',
            'Customer replies: paste in a tricky question, ask for a draft, then rewrite it in your own voice before sending.',
            'Translation: menus, price signs and short messages for visitors who speak another language.',
            'Promotion ideas: explain when the shop is quiet and what is not selling, ask for five ideas and pick one you can actually run.',
          ],
        },
        {
          h: 'What needs a system built for your shop',
          p: [
            'A general app does not know how many units you have left or what you sold yesterday. For AI to work with your own numbers, someone has to connect it to them.',
            'It also needs something to read. If your sales live in three different notebooks, get them into one place on your phone first and add AI later.',
          ],
          list: [
            'Reading supplier bills: photograph the bill, let AI pull out items, quantities and prices, then have a person check them before saving.',
            'An evening summary: what sold, what sold best and what is running low, short enough to read on your phone.',
            'Asking your own data: type "how many bags of cement did we sell this month?" instead of leafing back through a notebook.',
          ],
          quote: 'However good the AI is, it cannot add up sales nobody wrote down.',
        },
        {
          h: 'What it costs',
          p: [
            'Think of it as three steps, and always start with the first. We do not quote a single price for custom work here because the scope changes it so much: a bot that answers common questions is a far smaller job than one that reads your stock. Our pricing page lists current starting prices.',
            'If you do have something built, ask what it costs to run. AI usually carries a monthly usage fee on top of the build.',
          ],
          list: [
            'Try it yourself: many AI apps have a free version, so all you spend is time.',
            'Pay monthly: upgrade only when you use it daily and the free version is no longer enough. Check the price in the app and make sure you can cancel.',
            'Have it built: the price depends on how many jobs the AI does and what it has to connect to.',
          ],
        },
        {
          h: 'Is it worth paying for?',
          p: [
            'Time the job before you spend anything. If typing up bills takes an hour a day, that is roughly 30 hours a month. Decide what those hours are worth to you, then compare that with the cost.',
            'If the job takes ten minutes a week, a free app is enough.',
          ],
        },
        {
          h: 'What not to hand over yet',
          p: [
            'AI makes mistakes, and it tends to sound confident when it does. Anything that could cost you money or a customer needs a person to check it first.',
            'Do not paste ID cards, bank details or customer phone numbers into a general AI app. Looking after customer data is your responsibility.',
          ],
          list: [
            'Setting prices, giving discounts or confirming that something is in stock',
            'Money, tax and transfer amounts, which should always be checked against the real records',
            'Medicine, health or any advice that could hurt someone',
          ],
        },
        {
          h: 'A one-week way to start',
          p: [
            'Pick the one job you dread most and use AI for it every day for seven days. Note how much time it saves and how often you have to fix its work. By the end of the week you will know whether to keep going, try a different job or have something built.',
            'Not sure whether AI fits your shop? Tell the Haliviq team what the job looks like through our contact page. The first conversation is free, and if a free app is all you need, we will say so.',
          ],
        },
      ],
      takeaways: [
        'Posts, translation and draft replies: try them yourself first',
        'For AI to know your sales or stock, it has to be connected to your data',
        'Get your records into one place before adding AI',
        'Keep a person checking money, prices and customer data',
        'Try one job for seven days before you pay for anything',
      ],
      figCaption: 'Photograph a bill, let AI pull out the items, then have a person check them',
      faq: [
        { q: 'Does a small shop really need AI?', a: 'No, not if the work gets done on time and without mistakes. If you repeat the same task every night, a free app is worth a try.' },
        { q: 'Can I use AI if I am not good with computers?', a: 'Yes. If you can send a text message, you can use an AI app. Many let you speak instead of typing.' },
        { q: 'What should I prepare before having something built?', a: 'One or two jobs you want help with and some real examples, such as ten supplier bills or last month\'s sales. That is enough for a first conversation.' },
        { q: 'Will AI replace my staff?', a: 'The jobs in this guide still need a person to check them. AI takes away repetitive work so your team has more time for customers.' },
      ],
    },
  },
]
