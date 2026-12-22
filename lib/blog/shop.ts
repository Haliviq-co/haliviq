import type { Article } from '@/lib/blog-types'

// Plain-Thai posts for shop and small-business owners (drafted from Soro topics, rewritten and checked by hand).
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
    related: ['choose-custom-web-app-development-company', 'build-vs-buy', 'how-to-write-test-cases'],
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
    slug: 'check-shop-stock-on-phone',
    cat: 'Business',
    date: '2026-12-19',
    readMin: 6,
    tags: ['inventory', 'stock control', 'small business', 'mobile', 'Thailand'],
    related: ['shop-app-or-line-oa', 'before-hiring-web-developer-checklist', 'clinic-booking-no-missed-appointments'],
    th: {
      title: 'วิธีเช็กสต็อกร้านค้าด้วยมือถือ ให้ของไม่ขาด',
      excerpt: 'ลูกค้าถามว่ามีของไหม แต่ต้องเดินไปดูหลังร้านก่อนทุกครั้ง บทความนี้บอกวิธีเริ่มเช็กสต็อกในมือถือแบบง่ายๆ รู้ของเข้าออก รู้ของใกล้หมด แม้อยู่นอกร้าน',
      metaTitle: 'วิธีเช็กสต็อกร้านค้าด้วยมือถือ ให้ของไม่ขาด',
      metaDescription: 'วิธีเช็กสต็อกร้านค้าด้วยมือถือแบบง่าย ตั้งชื่อสินค้าให้ตรงกัน ตัดของทันทีที่ขาย ตั้งเตือนของใกล้หมด และขายหลายช่องทางโดยของไม่เกิน เริ่มได้ทีละขั้น',
      intro: 'ลูกค้าโทรมาถามว่ายังมีของไหม คนเฝ้าร้านต้องเดินไปดูชั้น ดูหลังร้าน หรือโทรถามอีกคนก่อนตอบ เรื่องนี้เกิดทุกวันในร้านวัสดุก่อสร้าง ร้านอะไหล่ ร้านขายส่ง และร้านของฝาก การเช็กสต็อกด้วยมือถือไม่ได้แปลว่าต้องเปลี่ยนทุกอย่างในวันเดียว แค่ทำให้ทุกคนในร้านเห็นตัวเลขชุดเดียวกัน แล้วหยิบมือถือขึ้นมาดูได้เลย',
      sections: [
        {
          h: 'ทำไมสต็อกในร้านถึงไม่ตรง',
          p: [
            'ส่วนใหญ่ไม่ได้เกิดจากใครทำพลาดคนเดียว แต่เพราะข้อมูลอยู่หลายที่ คนหนึ่งจดขายลงสมุด อีกคนรับของเข้าในกระดาษ ลูกหลานตอบลูกค้าใน LINE แล้วลืมบอกหน้าร้าน พอถึงวันนับของก็เจอตัวเลขคนละชุด',
            'ถ้าตัวเลขอยู่ในมือถือที่เดียว เจ้าของร้านไม่ต้องรอถามคนที่ร้าน จะไปส่งของ ไปสวน หรืออยู่บ้าน ก็เปิดดูได้ว่าเหลือเท่าไร ขายอะไรไปแล้ว และอะไรควรสั่งเพิ่ม',
          ],
        },
        {
          h: 'เริ่มจากตั้งชื่อสินค้าให้ตรงกัน',
          p: [
            'ของทุกชิ้นควรมีชื่อเดียว รหัสเดียว และหน่วยนับเดียว เช่น ปูนนับเป็นถุง น้ำดื่มนับเป็นแพ็ก ถ้าคนหนึ่งพิมพ์ว่า "น็อตเบอร์ 10" อีกคนพิมพ์ว่า "น็อตสิบ" ในมือถือจะกลายเป็นของสองรายการ',
            'ไม่ต้องใส่ของทุกชิ้นตั้งแต่วันแรก เริ่มจากของขายดี ของราคาแพง และของที่ถ้าหมดแล้วเสียลูกค้า ที่เหลือค่อยเพิ่มทีหลัง',
          ],
          list: [
            'ของเข้ามา บันทึกทันที',
            'ขายออก ตัดทันที',
            'ของเสีย ของคืน ของที่หยิบไปใช้เอง ก็ต้องลงด้วย',
          ],
        },
        {
          h: 'ตั้งเตือนของใกล้หมดตามการขายจริง',
          p: [
            'คำว่า "ใกล้หมด" ของแต่ละสินค้าไม่เท่ากัน นมในร้านกาแฟอาจต้องสั่งตั้งแต่เหลือไม่กี่กล่อง เพราะของมาส่งพรุ่งนี้ไม่ทัน แต่อะไหล่ที่ขายเดือนละชิ้นไม่ต้องเก็บไว้เยอะ',
            'ตั้งจำนวนขั้นต่ำเฉพาะของที่ขาดแล้วเสียยอดขายมากที่สุดก่อน ถ้าตั้งทุกชิ้นจะมีเตือนเต็มจอจนไม่มีใครอ่าน ใช้ไปสักพักแล้วค่อยปรับตัวเลข',
          ],
          quote: 'มือถือควรบอกให้รู้ก่อนลูกค้าถาม ไม่ใช่รอให้ชั้นว่างแล้วค่อยรู้',
        },
        {
          h: 'ขายหลายช่องทาง ต้องตัดของจากที่เดียวกัน',
          p: [
            'ร้านที่รับออเดอร์ทั้งหน้าร้าน LINE Facebook และ Shopee ถ้าต่างคนต่างจด มีโอกาสขายของชิ้นเดียวให้ลูกค้าสองคน ต้องให้ทุกออเดอร์ตัดของจากรายการเดียวกัน',
            'แยก "จอง" กับ "ขายแล้ว" ให้ชัด ลูกค้าจองแล้วยังไม่โอน ให้ตั้งเวลาจองไว้ ครบเวลาแล้วไม่ยืนยัน ของต้องกลับมาขายได้ ไม่อย่างนั้นของจะค้างในระบบทั้งที่ยังวางอยู่บนชั้น',
          ],
        },
        {
          h: 'ค่อยๆ เริ่ม ดีกว่าทำครบแล้วไม่มีใครใช้',
          p: [
            'หลายร้านพลาดเพราะอยากทำทุกอย่างตั้งแต่วันแรก ทั้งของเก่า รายชื่อลูกค้า และรายงานหลายแบบ ใช้ไปไม่กี่วันคนในร้านรู้สึกยุ่งกว่าเดิม แล้วก็กลับไปจดสมุด',
            'ลองเริ่มกับของกลุ่มเดียวก่อน เช่น ของขายดีในร้านกาแฟ หรืออะไหล่ที่ขายเร็วในอู่ ให้คนรับของ คนขาย และเจ้าของลองใช้วิธีเดียวกันจนคล่อง ถ้าร้านอยู่ต่างจังหวัดที่เน็ตไม่ค่อยดี ต้องคิดไว้ก่อนว่าวันเน็ตล่มจะจดยังไง แล้วค่อยลงทีหลัง',
          ],
        },
        {
          h: 'เมื่อไหร่ควรมีระบบของร้านเอง',
          p: [
            'ร้านที่มีของไม่กี่รายการและขายคนเดียว ใช้วิธีง่ายๆ หรือแอปสำเร็จรูปก่อนก็พอ แต่ถ้าเริ่มมีหลายคน หลายสาขา หลายช่องทาง หรือนับของทีไรไม่ตรง นั่นคือสัญญาณว่าควรมีระบบที่ทำมาให้เข้ากับร้าน',
            'ระบบที่ดีต้องทำตามจังหวะงานของร้าน ร้านยา ร้านอาหาร และร้านอะไหล่รับของและขายของไม่เหมือนกัน ถ้าอยากรู้ว่าร้านคุณควรเริ่มตรงไหน ทักทีม Haliviq ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี หรือลองคิดราคาคร่าวๆ เองที่หน้าเครื่องคิดราคาบนเว็บเรา',
          ],
        },
      ],
      takeaways: [
        'ทำให้ทุกคนในร้านเห็นตัวเลขชุดเดียวกันในมือถือ',
        'ตั้งชื่อ รหัส และหน่วยนับของแต่ละสินค้าให้ตรงกัน',
        'ตั้งเตือนของใกล้หมดเฉพาะของที่ขาดแล้วเสียยอดขาย',
        'ทุกช่องทางขายต้องตัดของจากรายการเดียวกัน',
        'เริ่มกับของกลุ่มเดียวก่อน แล้วค่อยขยาย',
      ],
      figCaption: 'ของเข้า ขายออก และเตือนของใกล้หมด ดูได้ในมือถือเครื่องเดียว',
      faq: [
        { q: 'ร้านเล็กต้องลงทุนทำระบบเลยไหม', a: 'ไม่จำเป็น ถ้าของไม่เยอะและขายคนเดียว เริ่มจากแอปสำเร็จรูปหรือตารางง่ายๆ ก่อนได้ ค่อยทำระบบของร้านเองเมื่อมีหลายคน หลายสาขา หรือหลายช่องทาง' },
        { q: 'เน็ตที่ร้านไม่ค่อยดี ใช้ได้ไหม', a: 'ได้ แต่ต้องวางวิธีไว้ก่อน เช่น ให้จดไว้ในเครื่องแล้วส่งข้อมูลเมื่อสัญญาณกลับมา และให้ทุกคนรู้ว่าวันเน็ตล่มต้องทำยังไง' },
        { q: 'ขายทั้งหน้าร้านและ Shopee จะไม่ให้ของเกินทำยังไง', a: 'ให้ทุกออเดอร์ตัดของจากรายการเดียวกัน และตั้งเวลาจองสำหรับลูกค้าที่ยังไม่โอน ครบเวลาแล้วของกลับมาขายได้' },
      ],
    },
    en: {
      title: 'How to Check Your Shop’s Stock on Your Phone',
      excerpt: 'Customers ask if you have something and someone has to walk to the back to check. Here is a simple way to track stock on a phone: what came in, what sold and what is running low.',
      metaTitle: 'How to Check Shop Stock on Your Phone (Simple Guide)',
      metaDescription: 'A simple way for small shops to track stock on a phone: consistent item names, deduct on every sale, low-stock alerts and multi-channel selling without overselling.',
      intro: 'A customer calls to ask if something is in stock, and someone has to check the shelf, the back room or call a colleague before answering. It happens every day in hardware stores, spare-parts shops, wholesalers and souvenir shops. Tracking stock on a phone does not mean changing everything at once. It starts with everyone in the shop seeing the same numbers, one tap away.',
      sections: [
        {
          h: 'Why shop stock never matches',
          p: [
            'It is rarely one person’s mistake. The data lives in too many places: one person writes sales in a notebook, another logs deliveries on paper, a family member answers customers on LINE and forgets to tell the counter. On count day, the numbers do not agree.',
            'With one set of numbers on a phone, the owner does not need to call the shop. Out on a delivery or at home, they can see what is left, what sold and what to reorder.',
          ],
        },
        {
          h: 'Start with consistent item names',
          p: [
            'Every item needs one name, one code and one unit: cement by the bag, water by the pack. If one person types "M10 bolt" and another types "bolt size 10", the phone shows two different items.',
            'You do not need every item on day one. Start with best sellers, expensive items and anything that loses you customers when it runs out.',
          ],
          list: [
            'Goods arrive: record them right away',
            'Goods sold: deduct right away',
            'Damaged, returned or used in-house: record those too',
          ],
        },
        {
          h: 'Set low-stock alerts from real sales',
          p: [
            '"Running low" differs by item. A café may need to reorder milk with a few cartons left because delivery takes a day, while a part that sells once a month does not need deep stock.',
            'Set minimums first for items where running out costs the most sales. Alerts on everything just fill the screen and get ignored. Adjust the numbers after a few weeks.',
          ],
          quote: 'Your phone should warn you before a customer asks, not after the shelf is empty.',
        },
        {
          h: 'Selling on several channels? Deduct from one list',
          p: [
            'If orders come in at the counter, on LINE, Facebook and Shopee, and everyone keeps their own notes, you will sell the same item twice. Every order must deduct from the same list.',
            'Separate "reserved" from "sold". If a customer reserves but has not paid, set a time limit. When it passes without confirmation, the item goes back on sale instead of sitting in the system while it is still on the shelf.',
          ],
        },
        {
          h: 'Start small rather than build everything nobody uses',
          p: [
            'Many shops try to do everything on day one: old stock, customer lists, several reports. After a few days the team finds it harder than before and goes back to the notebook.',
            'Start with one group of items, such as a café’s best sellers or a garage’s fast-moving parts, until the person receiving goods, the person selling and the owner all use it the same way. If the shop has patchy internet, agree beforehand how to record sales when the connection drops.',
          ],
        },
        {
          h: 'When it is time for your own system',
          p: [
            'A shop with few items and one person selling can start with a ready-made app. When you have several staff, branches or sales channels, or counts never match, it is time for a system built around how your shop works.',
            'A pharmacy, a restaurant and a parts shop receive and sell goods differently. To find where your shop should start, book a free call with the Haliviq team, or try the cost calculator on our site for a rough price.',
          ],
        },
      ],
      takeaways: [
        'Give everyone in the shop the same numbers on their phone',
        'Use one name, code and unit for every item',
        'Set low-stock alerts only where running out costs sales',
        'Every sales channel deducts from one list',
        'Start with one group of items, then expand',
      ],
      figCaption: 'Stock in, sales out and low-stock alerts on one phone',
      faq: [
        { q: 'Does a small shop need to build a system right away?', a: 'No. With few items and one seller, a ready-made app or simple sheet is enough to start. Build your own system once you have several staff, branches or channels.' },
        { q: 'Will it work with poor internet at the shop?', a: 'Yes, if you plan for it: record on the device and sync when the signal returns, and make sure everyone knows what to do when the connection drops.' },
        { q: 'How do I avoid overselling between the counter and Shopee?', a: 'Have every order deduct from one list, and give unpaid reservations a time limit so items return to sale automatically.' },
      ],
    },
  },
  {
    slug: 'automate-repetitive-shop-work',
    cat: 'Business',
    date: '2026-12-20',
    readMin: 6,
    tags: ['workflow automation', 'small business', 'orders', 'mobile', 'Thailand'],
    related: ['check-shop-stock-on-phone', 'clinic-booking-no-missed-appointments', 'shop-app-or-line-oa'],
    th: {
      title: 'ลดงานซ้ำในร้าน ด้วยระบบที่ส่งต่องานให้เอง',
      excerpt: 'ออเดอร์เข้า LINE มีคนจดสมุด อีกคนพิมพ์ใบสั่ง อีกคนเดินไปเช็กของ ตกเย็นเจ้าของต้องนั่งไล่ว่าอะไรส่งแล้ว บทความนี้บอกวิธีเริ่มให้ระบบช่วยส่งต่องานซ้ำๆ ทีละเรื่อง',
      metaTitle: 'Workflow Automation คืออะไร ลดงานซ้ำในร้านได้อย่างไร',
      metaDescription: 'Workflow automation สำหรับร้านค้าแบบเข้าใจง่าย ลดงานจดซ้ำ ออเดอร์ตกหล่น และลืมนัด เริ่มจากงานเดียวที่เกิดทุกวัน ไล่งานเดิมให้เห็นภาพ แล้วค่อยขยาย',
      intro: 'ลูกค้าทักมาสั่งของใน LINE คนหนึ่งจดลงสมุด อีกคนพิมพ์ใบสั่ง อีกคนเดินไปเช็กของในโกดัง ตกเย็นเจ้าของร้านต้องนั่งไล่ดูว่าออเดอร์ไหนส่งแล้ว ออเดอร์ไหนยังค้าง ตรงนี้แหละที่ workflow automation ช่วยได้ มันไม่ใช่การเอาเครื่องมือยากๆ มาให้คนในร้านใช้ไม่เป็น แต่คือให้ข้อมูลที่มีอยู่แล้วเดินไปถึงคนที่ต้องใช้เอง ไม่ต้องพิมพ์ซ้ำหลายรอบ',
      sections: [
        {
          h: 'Workflow automation ในภาษาคนทำร้าน',
          p: [
            'พูดง่ายๆ คือกรอกครั้งเดียว แล้วทุกคนเห็นข้อมูลชุดเดียวกัน ร้านวัสดุก่อสร้างที่รับออเดอร์ทั้งหน้าร้าน โทรศัพท์ และ LINE พนักงานกรอกรายการครั้งเดียว คนจัดของเห็นทันที ของถูกตัดจากจำนวนคงเหลือ คนรับเงินเห็นยอดเดียวกัน ลูกค้าโทรมาเร่งก็เปิดดูได้เลยว่าถึงไหนแล้ว',
            'อัตโนมัติไม่ได้แปลว่าไม่ต้องมีคน งานตรวจของก่อนส่ง ยืนยันนัด หรือดูแลลูกค้า ยังต้องใช้คน แต่ระบบช่วยตัดงานจด งานค้น และงานบอกต่อที่ซ้ำกันออกไป',
          ],
        },
        {
          h: 'ร้านคุณเสียเวลากับเรื่องไหนอยู่',
          p: [
            'ดูจากงานที่เกิดทุกวัน มีเรื่องไหนที่พนักงานทำซ้ำ หรือเจ้าของต้องคอยตามเองเป็นประจำ ปัญหาแต่ละร้านต่างกัน แต่ต้นเหตุมักเหมือนกัน คือข้อมูลอยู่คนละที่',
          ],
          list: [
            'ร้านอะไหล่: ของมีแต่หาไม่เจอ ขายไปแล้วแต่ตัวเลขไม่เปลี่ยน',
            'ร้านขายส่ง: ราคาหลายแบบจนคิดผิด',
            'ร้านอาหาร ร้านกาแฟ: รับออเดอร์หลายช่องทางจนตกหล่น',
            'คลินิก ร้านเสริมสวย รีสอร์ต: ตอบเรื่องคิวซ้ำๆ ลืมนัด คิวชน',
            'ร้านรับซื้อผลผลิต: ต้องรวมตัวเลขจากหลายคนก่อนรู้ยอดวันนี้',
            'ร้านออนไลน์: ไล่เช็ก Facebook LINE Shopee ว่าใครโอนแล้ว',
          ],
        },
        {
          h: 'เริ่มจากงานเดียวที่เห็นผลทุกวัน',
          p: [
            'เลือกงานที่เกิดบ่อย มีหลายคนทำ และถ้าพลาดแล้วกระทบลูกค้าหรือเงินโดยตรง ร้านที่สต็อกไม่ตรง เริ่มจากให้การขายทุกช่องทางตัดของจากรายการเดียวกัน คลินิกหรือร้านเสริมสวย เริ่มจากตารางจองคิวที่ทุกคนเห็นเหมือนกัน รีสอร์ตหรือโฮมสเตย์ เริ่มจากรับจองให้ห้องว่าง ราคา และชื่อแขกอยู่ที่เดียว ไม่ต้องเปิดแชตหลายกลุ่ม',
            'ทำทีละเรื่องดีกว่าเปลี่ยนทุกอย่างในวันเดียว คนในร้านได้เรียนรู้จากงานจริง เจ้าของก็เห็นชัดว่าส่วนไหนช่วยได้ ส่วนไหนต้องปรับ',
          ],
          quote: 'ไม่ต้องเริ่มจากระบบใหญ่ เริ่มจากงานที่ทำให้เสียเวลาทุกวันก่อน',
        },
        {
          h: 'ก่อนทำระบบ ไล่งานเดิมให้เห็นภาพ',
          p: [
            'เล่าง่ายๆ ว่าลูกค้าทักมาแล้ว ใครรับเรื่อง ใครเช็กของ ใครเตรียมของ ใครรับเงิน ใครบอกลูกค้าว่าส่งแล้ว ระหว่างทางจดไว้ที่ไหนบ้าง ตรงไหนต้องโทรถามกันทุกวัน ทำแบบนี้จะเห็นงานที่ไม่จำเป็น เช่น เขียนชื่อและเบอร์ลูกค้าซ้ำสามที่ หรือถ่ายรูปสมุดส่งเข้ากลุ่มทุกเย็น',
            'กำหนดด้วยว่าใครทำอะไรได้ คนรับออเดอร์เห็นราคาและจำนวนของ แต่ไม่ต้องแก้ยอดย้อนหลังได้ทุกคน เจ้าของเปิดดูยอดขาย ของขายดี และออเดอร์ค้างในมือถือได้เอง ข้อมูลลูกค้าอย่างชื่อและเบอร์ ให้เก็บเท่าที่จำเป็นและดูแลให้ดี',
          ],
        },
        {
          h: 'ทำให้คนในร้านใช้ง่าย ไม่ใช่งานเพิ่มอีกก้อน',
          p: [
            'ระบบที่ดีสำหรับร้านไม่ควรมีปุ่มเยอะ หน้ารับออเดอร์กรอกเท่าที่จำเป็น หน้าดูยอดเห็นแค่ที่เจ้าของอยากรู้ วันนี้ขายได้เท่าไร อะไรยังไม่ส่ง ของอะไรใกล้หมด ถ้ายังต้องกรอกซ้ำหลายที่ หรือเจ้าของยังต้องนั่งรวมยอดเองทุกสิ้นเดือน แปลว่ายังแก้ไม่ตรงจุด',
            'ก่อนเปิดใช้ ให้คนที่ใช้ทุกวันลองกับเรื่องจริง ลูกค้าสั่งเพิ่มหลังยืนยันแล้ว เลื่อนนัด ของหมด คืนสินค้า ยกเลิกออเดอร์ แล้วดูว่ายอดรวมกับจำนวนของเปลี่ยนถูกไหม ช่วงแรกใช้สมุดคู่กันไปก่อนก็ได้ ไม่ต้องฝืนย้ายทุกอย่างทันที',
          ],
        },
        {
          h: 'สัญญาณว่าถึงเวลาเริ่มแล้ว',
          p: [
            'ออเดอร์ตกหล่น ของหมดโดยไม่รู้ คิวลูกค้าชน หรือไม่รู้ยอดขายวันนี้จนกว่าจะปิดร้าน ถ้าเจออย่างใดอย่างหนึ่ง ก็ควรเริ่มจัดงานให้เป็นระบบได้แล้ว ไม่ต้องรอให้ร้านใหญ่ ร้านที่เก็บข้อมูลเป็นที่ตั้งแต่วันนี้ จะเพิ่มคน เพิ่มช่องทางขาย หรือเปิดสาขาได้ง่ายกว่า',
            'อยากรู้ว่าร้านคุณควรเริ่มตรงไหน ทักทีม Haliviq ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี เราช่วยไล่ดูงานจริงแล้วบอกตรงๆ ว่าอะไรควรทำก่อน อะไรยังไม่ต้องรีบ หรือลองคิดราคาคร่าวๆ เองที่หน้าเครื่องคิดราคาบนเว็บเรา',
          ],
        },
      ],
      takeaways: [
        'กรอกครั้งเดียว ให้ทุกคนเห็นข้อมูลชุดเดียวกัน',
        'เลือกงานที่เกิดทุกวันและพลาดแล้วเสียเงินก่อน',
        'ไล่งานเดิมให้เห็นว่าใครทำอะไร จดซ้ำที่ไหน',
        'ให้คนที่ใช้จริงลองกับเรื่องจริงก่อนเปิดใช้',
        'ทำทีละเรื่อง แล้วค่อยขยาย',
      ],
      figCaption: 'ออเดอร์เข้าครั้งเดียว ส่งต่อถึงคนจัดของ คนรับเงิน และเจ้าของร้านเอง',
      faq: [
        { q: 'ร้านเล็กจำเป็นต้องมี workflow automation ไหม', a: 'ไม่ต้องทำใหญ่ ถ้ามีงานที่จดซ้ำหรือตามกันทุกวัน เริ่มแก้แค่เรื่องนั้นก่อนก็คุ้มแล้ว' },
        { q: 'ทำแล้วไม่ต้องใช้พนักงานแล้วใช่ไหม', a: 'ไม่ใช่ ระบบตัดงานจด งานค้น และงานบอกต่อ แต่การตรวจของ ดูแลลูกค้า และตัดสินใจยังต้องใช้คน' },
        { q: 'พนักงานไม่ถนัดเทคโนโลยี จะใช้ได้ไหม', a: 'ได้ ถ้าออกแบบจากงานจริง ปุ่มน้อย กรอกเท่าที่จำเป็น และให้ลองใช้ก่อนเปิดจริง ช่วงแรกใช้คู่กับสมุดได้' },
      ],
    },
    en: {
      title: 'Workflow Automation for Small Shops: Cut the Repeat Work',
      excerpt: 'An order arrives on LINE, one person writes it down, another types the order slip, another checks the stockroom, and the owner spends the evening chasing what shipped. Here is how to let a system pass the work along, one task at a time.',
      metaTitle: 'Workflow Automation for Small Shops: Where to Start',
      metaDescription: 'Plain-language workflow automation for small shops: stop re-entering orders, missing deliveries and double-booking. Start with one daily task, map how work flows today, then grow.',
      intro: 'A customer orders on LINE. One person writes it in a notebook, another types an order slip, another walks to the stockroom to check. In the evening the owner goes through it all to see what shipped and what is still waiting. This is where workflow automation helps. It is not about tools your staff cannot use. It is about letting information you already have reach the people who need it, without typing it again.',
      sections: [
        {
          h: 'Workflow automation in shop terms',
          p: [
            'Enter it once, and everyone sees the same record. A hardware store taking orders at the counter, by phone and on LINE enters each order once: the packer sees it right away, stock is deducted, the cashier sees the same total, and when a customer calls to chase, anyone can check where it is.',
            'Automation does not mean no people. Checking goods before delivery, confirming appointments and looking after customers still need people. The system removes the repeated writing, searching and passing on of messages.',
          ],
        },
        {
          h: 'Where is your shop losing time?',
          p: [
            'Look at daily work. Which tasks do staff repeat, and what does the owner keep chasing? Problems differ by shop, but the cause is usually the same: information lives in different places.',
          ],
          list: [
            'Spare-parts shops: items in stock but hard to find, sold items not deducted',
            'Wholesalers: several price lists and calculation mistakes',
            'Restaurants and cafés: orders from many channels get missed',
            'Clinics, salons and resorts: the same booking questions, missed or double-booked appointments',
            'Produce buyers: totals gathered from several people before anyone knows today’s volume',
            'Online sellers: checking Facebook, LINE and Shopee to see who has paid',
          ],
        },
        {
          h: 'Start with one task that matters every day',
          p: [
            'Pick work that happens often, involves several people and costs money or customers when it goes wrong. A shop with stock that never matches can start by having every channel deduct from one list. A clinic or salon can start with one booking schedule everyone sees. A resort or homestay can start by keeping availability, rates and guest names in one place instead of several chat groups.',
            'One task at a time beats changing everything in a day. Staff learn on real work, and the owner sees clearly what helps and what needs adjusting.',
          ],
          quote: 'Do not start with a big system. Start with the task that wastes time every day.',
        },
        {
          h: 'Map today’s work before building anything',
          p: [
            'Describe it simply: when a customer messages, who takes it, who checks stock, who packs, who takes payment, who tells the customer it shipped? Where is it written down along the way, and where do people call each other every day? This shows the waste, such as a customer’s name and number written in three places, or photos of the notebook posted to a group every evening.',
            'Decide who can do what. Order takers see prices and quantities but do not all need to edit past totals. The owner should see sales, best sellers and pending orders on a phone. Keep only the customer data you need, and look after it.',
          ],
        },
        {
          h: 'Make it easy, not one more job',
          p: [
            'A good shop system has few buttons. The order screen asks only for what is needed. The owner’s screen shows what matters: today’s sales, what has not shipped, what is running low. If staff still enter data in several places, or the owner still adds up totals at month end, the real problem has not been solved.',
            'Before launch, have daily users try real situations: extra items after confirmation, a rescheduled appointment, an out-of-stock item, a return, a cancellation. Check that totals and stock change correctly. Running the notebook alongside for a while is fine.',
          ],
        },
        {
          h: 'Signs it is time to start',
          p: [
            'Missed orders, surprise stock-outs, clashing appointments or not knowing today’s sales until closing time. Any one of these means it is time to organise the work. You do not have to wait until you are big: a shop that keeps its data in one place now finds it easier to add staff, channels or branches later.',
            'To find where your shop should start, book a free call with the Haliviq team. We look at how you work today and tell you plainly what to do first and what can wait, or try the cost calculator on our site for a rough price.',
          ],
        },
      ],
      takeaways: [
        'Enter once, and everyone sees the same record',
        'Start with daily work that costs money when it goes wrong',
        'Map who does what and where data gets re-entered',
        'Test with real situations and real users before launch',
        'One task at a time, then expand',
      ],
      figCaption: 'One order, passed automatically to the packer, the cashier and the owner',
      faq: [
        { q: 'Does a small shop need workflow automation?', a: 'Not a big system. If a task gets re-entered or chased every day, fixing just that one is worth it.' },
        { q: 'Does it replace staff?', a: 'No. It removes repeated writing, searching and messaging. Checking goods, caring for customers and making decisions still need people.' },
        { q: 'Will staff who are not tech-savvy cope?', a: 'Yes, if it is designed around real work with few buttons and only the fields needed, and tested before launch. You can run it alongside the notebook at first.' },
      ],
    },
  },
  {
    slug: 'shop-website-features',
    cat: 'Business',
    date: '2026-12-21',
    readMin: 6,
    tags: ['online store', 'ecommerce features', 'small business', 'web design', 'Thailand'],
    related: ['shop-app-or-line-oa', 'check-shop-stock-on-phone', 'automate-repetitive-shop-work'],
    th: {
      title: 'เว็บขายของสำหรับร้านค้า ควรมีฟีเจอร์อะไรบ้าง',
      excerpt: 'เว็บขายของที่ดีไม่ใช่แค่หน้าสวย แต่ต้องช่วยให้ลูกค้าสั่งง่ายและคนในร้านทำงานน้อยลง บทความนี้บอกว่าฟีเจอร์ไหนควรมีก่อน และอะไรยังไม่ต้องรีบทำ',
      metaTitle: 'ฟีเจอร์เว็บขายของสำหรับร้านค้า ที่ควรมีก่อน',
      metaDescription: 'ฟีเจอร์เว็บขายของสำหรับร้านค้าที่ควรมีก่อน หน้าสินค้าชัด ค้นหาเจอเร็ว รับออเดอร์ไม่ตกหล่น บอกสถานะส่งของ และดูยอดในมือถือ พร้อมสิ่งที่ยังไม่ต้องรีบทำ',
      intro: 'ลูกค้าทักมาถามราคา ถามสี ถามขนาด คนในร้านตอบเรื่องเดิมทั้งวัน พอตกลงซื้อก็จดออเดอร์ไว้ในแชต แล้วลืมบอกคนแพ็กของ เว็บขายของที่ดีจึงไม่ใช่แค่หน้าสวย แต่ต้องตอบคำถามแทนคนในร้าน และส่งออเดอร์ไปถึงคนที่ต้องทำต่อ ฟีเจอร์ไม่ต้องครบตั้งแต่วันแรก เลือกอันที่แก้ปัญหาของร้านก่อน',
      sections: [
        {
          h: 'หน้าสินค้า ต้องตอบคำถามแทนคนในร้าน',
          p: [
            'ก่อนทัก ลูกค้าอยากรู้ไม่กี่เรื่อง ของคืออะไร มีแบบไหน ราคาเท่าไร เหลือไหม และสั่งยังไง ใช้รูปจริง เขียนให้ชัด ช่วยได้มากกว่าคำโฆษณายาวๆ',
            'ถ้ามีหลายสี หลายขนาด หรือหลายรุ่น ให้ลูกค้าเลือกให้จบก่อนกดสั่ง จะได้ไม่ต้องไล่ถามกันใน LINE ทีหลัง และออเดอร์ผิดน้อยลงด้วย',
          ],
          list: [
            'ร้านวัสดุก่อสร้าง: ขนาด และขายเป็นชิ้น กล่อง หรือเส้น',
            'ร้านของฝาก อาหารแปรรูป: ขนาดบรรจุ วิธีเก็บ และวันส่งโดยประมาณ',
            'ร้านกาแฟที่ขายเมล็ด: ขนาดถุงและระดับการคั่ว',
          ],
        },
        {
          h: 'ช่องค้นหา ถ้าของในร้านมีเยอะ',
          p: [
            'ร้านที่มีของหลักสิบรายการ แบ่งหมวดไม่กี่หมวดก็พอ แต่ร้านอะไหล่หรือร้านขายส่งที่มีของเยอะ ต้องมีช่องค้นหาที่พิมพ์ชื่อ รหัส หรือรุ่นรถแล้วเจอเลย',
            'ลองนึกถึงลูกค้าที่ยืนอยู่หน้าอู่ เขาไม่อยากเลื่อนดูของนาน เขาอยากรู้แค่ว่ามีรุ่นที่ต้องใช้ไหม ถ้าหาเจอเอง ตอนทักมาก็บอกได้เลยว่าเอาตัวไหน',
          ],
        },
        {
          h: 'รับออเดอร์และรับเงิน ให้ตรงกับวิธีขายของร้าน',
          p: [
            'สั่งผ่านเว็บไม่จำเป็นต้องจ่ายจบบนเว็บเสมอไป บางร้านรับพร้อมเพย์ บางร้านต้องเช็กค่าส่งก่อน บางร้านให้มารับหน้าร้าน ถ้าลูกค้าของคุณชอบคุยก่อนซื้อ ให้เลือกของใส่ตะกร้าแล้วส่งรายการเข้า LINE ก็ได้ คนขายไม่ต้องถามชื่อของกับจำนวนซ้ำ',
            'ที่ขาดไม่ได้คือทุกคนในร้านต้องเห็นออเดอร์เดียวกัน ใครสั่ง สั่งอะไร ส่งที่ไหน จ่ายหรือยัง และตอนนี้ถึงขั้นไหนแล้ว',
          ],
          quote: 'ออเดอร์ที่ไม่มีคนรับผิดชอบ จะอยู่ในเว็บหรือในแชตก็ค้างเหมือนกัน',
        },
        {
          h: 'บอกสถานะ ให้ลูกค้าไม่ต้องทักมาตาม',
          p: [
            'คำถามที่เจอบ่อยหลังโอนเงินคือ "ส่งหรือยัง" ถ้าลูกค้าเปิดดูเองได้ว่ารับออเดอร์แล้ว กำลังแพ็ก หรือส่งแล้ว คนในร้านก็ไม่ต้องคอยตอบ',
            'ใช้แค่ 3–4 สถานะ และตกลงกันว่าใครเป็นคนกด ถ้าไม่มีใครกด ลูกค้าจะเห็นข้อมูลเก่าแล้วยิ่งงงกว่าเดิม',
          ],
        },
        {
          h: 'หลังร้านในมือถือ เห็นเท่าที่ต้องใช้',
          p: [
            'เจ้าของร้านควรเปิดมือถือแล้วรู้ว่าวันนี้ขายอะไรไปบ้าง ออเดอร์ไหนยังค้าง และของอะไรใกล้หมด ไม่ต้องมีกราฟเต็มจอ',
            'เรื่องสต็อก ต้องตกลงกันก่อนว่าจะตัดของตอนไหน ตอนลูกค้ากดสั่ง ตอนจ่ายเงิน หรือตอนแพ็กเสร็จ แล้วเริ่มกับของขายดีก่อน อ่านวิธีทำทีละขั้นได้ในบทความเช็กสต็อกด้วยมือถือ',
          ],
        },
        {
          h: 'อะไรยังไม่ต้องรีบทำ และเริ่มคุยยังไง',
          p: [
            'ร้านที่ขายของไม่กี่อย่าง และลูกค้าส่วนใหญ่เดินเข้าร้าน เริ่มจากหน้าแนะนำร้าน สินค้าเด่น แผนที่ และปุ่มทัก LINE ก็พอ ระบบสมาชิก แต้มสะสม หรือราคาหลายกลุ่ม ค่อยเพิ่มเมื่อต้องใช้จริง',
            'ก่อนคุยกับคนทำเว็บ ลองจดไว้ว่าออเดอร์มาจากทางไหน ขั้นตอนไหนช้าหรือพลาดบ่อย และลูกค้าถามอะไรซ้ำๆ แล้วทักทีม Haliviq ทาง LINE @haliviq หรือโทร 090-918-9009 คุยฟรี หรือลองคิดราคาคร่าวๆ เองที่หน้าเครื่องคิดราคาบนเว็บเรา',
          ],
        },
      ],
      takeaways: [
        'หน้าสินค้าต้องบอกแบบ ราคา ของเหลือ และวิธีสั่งให้ครบ',
        'ของเยอะต้องมีช่องค้นหาที่ใช้ชื่อ รหัส หรือรุ่นได้',
        'ทุกคนในร้านต้องเห็นออเดอร์และสถานะเดียวกัน',
        'ตกลงให้ชัดว่าตัดสต็อกตอนไหน และใครอัปเดตสถานะ',
        'เริ่มจากฟีเจอร์ที่แก้ปัญหาจริง ที่เหลือค่อยเพิ่ม',
      ],
      figCaption: 'ลูกค้าเลือกของ สั่งซื้อ และติดตามสถานะได้ในที่เดียว',
      faq: [
        { q: 'ร้านเล็กต้องมีเว็บขายของไหม', a: 'ไม่จำเป็นต้องมีระบบสั่งซื้อเต็มรูปแบบ ถ้าขายของไม่กี่อย่าง เริ่มจากหน้าแนะนำร้าน สินค้าเด่น และปุ่มทัก LINE ก่อนได้' },
        { q: 'ลูกค้าชอบสั่งทาง LINE ยังต้องมีเว็บไหม', a: 'ใช้คู่กันได้ ให้ลูกค้าเลือกของบนเว็บแล้วส่งรายการเข้า LINE คนขายจะได้ไม่ต้องถามชื่อของและจำนวนซ้ำ' },
        { q: 'ควรทำฟีเจอร์ไหนก่อน', a: 'เริ่มจากจุดที่ร้านพลาดบ่อยที่สุด ถ้าตอบคำถามเดิมทั้งวันให้ทำหน้าสินค้าให้ชัด ถ้าออเดอร์ตกหล่นให้เริ่มจากระบบรับออเดอร์' },
      ],
    },
    en: {
      title: 'Online Store Features Small Shops Actually Need',
      excerpt: 'Most small shops do not need every ecommerce feature on day one. Here is what to build first, what can wait, and how to decide based on where your shop loses time or sales.',
      metaTitle: 'Online Store Features for Small Business: What to Build First',
      metaDescription: 'The online store features a small business needs first: clear product pages, search, guest checkout, order status and stock control. Plus what can wait until later.',
      intro: 'Ask what an online store needs and you will get a list of fifty features. A small shop needs far fewer. The useful ones do one of two things: they help a customer buy without having to ask, or they save your team from handling the same order twice. This guide covers the features worth building first, the questions to settle before you build them, and what you can safely leave for later.',
      sections: [
        {
          h: 'Product pages that answer the question before it is asked',
          p: [
            'Shoppers want to know five things: what it is, which options exist, what it costs, whether it is in stock and when it will arrive. Real photos and specific details do more here than marketing copy. If your inbox keeps getting the same question about a product, the answer belongs on its page.',
            'Make customers choose size, color or model before they can add to cart. Sorting it out by email afterwards is slow, and it is how wrong orders get shipped.',
          ],
          list: [
            'Hardware and building supplies: dimensions, and whether it sells by piece, box or length',
            'Food and gifts: pack size, storage and estimated delivery date',
            'Coffee roasters: bag size, roast level and grind',
            'Auto parts: part number and the vehicles it fits',
          ],
        },
        {
          h: 'Search, once you have more than a few dozen products',
          p: [
            'With a small catalog, a handful of clear categories is enough. With hundreds of items, search becomes the main way people shop. It should accept a name, a part number or a model, and cope with small typos.',
            'Think of a mechanic with a car on the lift. They will not browse. They want to know whether you have the part, and if your site cannot tell them quickly, another one will.',
          ],
        },
        {
          h: 'A checkout that matches how you sell',
          p: [
            'If you sell standard items at fixed prices, keep checkout short: guest checkout, the payment methods your customers already use, and shipping cost shown before the last step. Do not force people to create an account to buy.',
            'If you sell bulky, custom or wholesale goods, a full checkout may be the wrong tool. Let customers build a list and request a quote, or reserve online and pick up in store. Either way, everyone on your team should see the same order: who, what, where, paid or not, and what happens next.',
          ],
          quote: 'An order nobody owns gets stuck, whether it sits in a dashboard or an inbox.',
        },
        {
          h: 'Order status, so customers do not have to chase you',
          p: [
            'Once someone has paid, the next question is where the order is. A confirmation email, a shipping notice with tracking and a simple status page answer it without anyone on your team typing a reply.',
            'Keep it to three or four statuses, such as received, packing, shipped and ready for pickup. Decide who updates them. A status that never changes worries customers more than having none.',
          ],
        },
        {
          h: 'Stock and sales you can check from your phone',
          p: [
            'As the owner, you need three answers at a glance: what sold today, which orders are waiting and what is running low. A dashboard full of charts is optional.',
            'Settle one rule before anything is built: does stock go down when the order is placed, when it is paid or when it is packed? If you also sell in store or on a marketplace, every channel has to draw from the same count, or you will sell the same item twice. Our guide to checking shop stock on your phone covers this step by step.',
          ],
        },
        {
          h: 'What can wait, and how to brief a developer',
          p: [
            'Loyalty points, customer accounts, tiered pricing, product recommendations and a mobile app can all come later, once real orders show you need them. If you sell only a few items and most customers walk in, a simple site with your location, hours, main products and a contact button may be all you need for now. A ready-made platform is often enough for a standard store. Custom work makes sense when your pricing, stock or ordering does not fit one.',
            'Before you talk to a developer, write down where orders come from, which step is slowest or goes wrong most, and what customers ask again and again. That one page is a better brief than a list of features. You can price the work with our cost calculator, or book a free call with the Haliviq team and we will tell you what to build first and what to skip.',
          ],
        },
      ],
      takeaways: [
        'Put options, price, stock and delivery on every product page',
        'Add search that handles part numbers once the catalog grows',
        'Match checkout to how you sell: pay now, quote or pickup',
        'Decide when stock is deducted and who updates order status',
        'Leave loyalty, accounts and apps until orders prove the need',
      ],
      figCaption: 'Choose, order and track: the three steps an online store has to get right',
      faq: [
        { q: 'What features does a small online store need first?', a: 'Clear product pages, a short checkout or quote request, order notifications, order status and basic stock control. Add search once you have more than a few dozen products.' },
        { q: 'Should I use a ready-made platform or a custom website?', a: 'A ready-made platform suits standard products at fixed prices. Consider custom work when your pricing, stock, booking or ordering process does not fit, or when staff keep re-entering data between systems.' },
        { q: 'Does a small shop need a mobile app as well?', a: 'Usually not at the start. A website that works well on phones reaches customers without asking them to install anything. Consider an app when regular customers order often.' },
      ],
    },
  },
  {
    slug: 'ai-for-small-shops',
    cat: 'AI',
    date: '2026-12-22',
    readMin: 6,
    tags: ['AI for small business', 'small shop', 'AI assistant', 'AI cost', 'Thailand'],
    related: ['automate-repetitive-shop-work', 'check-shop-stock-on-phone', 'shop-app-or-line-oa'],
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
