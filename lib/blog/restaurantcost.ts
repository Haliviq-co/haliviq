import type { Article } from '../blog-types'

// Competitor prices were read on owner.com/pricing and squarespace.com/pricing on 27 Dec 2026.
// Recheck them when this article is updated.
export const restaurantCostArticles: Article[] = [
  {
    slug: 'restaurant-website-cost',
    cat: 'Business',
    date: '2026-12-27',
    readMin: 6,
    tags: ['restaurant website cost', 'restaurant website design', 'Thai restaurant website', 'online ordering', 'small restaurant'],
    related: ['restaurant-orders-no-missed-tickets', 'before-hiring-web-developer-checklist', 'website-redesign-keep-google-rankings'],
    th: {
      title: 'ทำเว็บร้านอาหารในอเมริกา ใช้เงินเท่าไร เทียบให้ดู 3 แบบ',
      excerpt: 'เว็บร้านอาหารในอเมริกามีตั้งแต่เดือนละ 25 ดอลลาร์ไปถึงเดือนละ 500 เทียบยอดรวม 3 ปีให้ดู พร้อมวิธีคิดว่าแบบหักเปอร์เซ็นต์หรือจ่ายคงที่ถูกกว่า',
      metaTitle: 'ทำเว็บร้านอาหารในอเมริกา ราคาเท่าไร เทียบ 3 แบบ',
      metaDescription: 'เทียบค่าทำเว็บร้านอาหารในอเมริกา ทำเอง จ่ายรายเดือน หรือจ้างทำ พร้อมยอดรวม 3 ปี ค่าหักต่อออเดอร์ และคำถามที่ควรถามก่อนจ่ายเงิน',
      intro: 'เว็บร้านอาหารในอเมริกามีตั้งแต่เดือนละ 25 ดอลลาร์ไปจนถึงเดือนละ 500 แพงกว่าไม่ได้แปลว่าเหมาะกว่า ให้ดูว่าร้านรับออเดอร์ออนไลน์เดือนละเท่าไร และใครจะเป็นคนแก้เมนู บทความนี้เทียบ 3 แบบให้ดูยาว 3 ปี จากราคาที่เราเช็กเมื่อเดือนธันวาคม 2026',
      sections: [
        {
          h: 'สรุปสั้นๆ ก่อน',
          p: ['สามแบบนี้ได้ของไม่เหมือนกัน ระบบร้านอาหารรายเดือนรับออเดอร์ออนไลน์ได้ในตัว ส่วนราคาเริ่มต้นของเรายังไม่รวม ให้เทียบจากสิ่งที่ร้านต้องใช้ ไม่ใช่ดูแค่ตัวเลข'],
          list: [
            'ทำเอง: เริ่มราวเดือนละ 25 ดอลลาร์ แต่ต้องมีเวลาทำ',
            'ใช้ระบบร้านอาหารที่รับออเดอร์ได้ในตัว: เดือนละ 249 ถึง 499 ดอลลาร์ (ราคาของ Owner ซึ่งเปิดราคาไว้บนเว็บ)',
            'จ้างทำเว็บของร้านเอง: Haliviq เริ่ม 2,250 ดอลลาร์ จ่ายครั้งเดียว เป็นราคาหลังลด 10% ช่วงเปิดตัว ยังไม่รวมโดเมนและโฮสติ้ง',
          ],
        },
        {
          h: 'ใช้ 3 ปี จ่ายรวมเท่าไร',
          p: ['Squarespace จะถูกลงถ้าจ่ายทีเดียวทั้งปี ส่วน Owner บอกไว้ว่าลูกค้าที่สั่งต้องจ่ายค่าบริการอีก 5% ทั้งสองแผน ราคาเปลี่ยนได้ เปิดหน้าราคาของแต่ละเจ้าดูอีกทีก่อนตัดสินใจ'],
          table: {
            head: ['แบบ', 'จ่ายครั้งแรก', 'ต่อเดือน', 'รวม 3 ปี', 'รับออเดอร์ออนไลน์'],
            rows: [
              ['Squarespace Core', '$0', '$39 (จ่ายรายเดือน)', '$1,404', 'ต้องต่อกับบริการอื่น'],
              ['Owner Flexible', '$0', '$249 + หัก 5% ต่อออเดอร์', '$8,964 + 5% ของออเดอร์', 'มีในตัว'],
              ['Owner Flat', '$0', '$499', '$17,964', 'มีในตัว'],
              ['Haliviq 1–3 หน้า', '$2,250', 'ค่าโดเมนและโฮสติ้ง', '$2,250 + โดเมนและโฮสติ้ง', 'ยังไม่รวม'],
            ],
          },
        },
        {
          h: 'จ่ายคงที่หรือหักเปอร์เซ็นต์ แบบไหนถูกกว่า',
          p: [
            'สองแผนของ Owner ต่างกันเดือนละ 250 ดอลลาร์ แผนที่ถูกกว่าหัก 5% ทุกออเดอร์ เอา 250 หารด้วย 5% ได้ 5,000 ตัวเลขนี้คือจุดตัด',
            'วิธีคิดนี้ใช้ได้กับทุกเจ้าที่ให้เลือกระหว่างจ่ายคงที่กับหักเปอร์เซ็นต์',
          ],
          list: [
            'ขายออนไลน์ไม่ถึงเดือนละ 5,000 ดอลลาร์: แบบหักเปอร์เซ็นต์ถูกกว่า',
            'ขายออนไลน์เกินเดือนละ 5,000 ดอลลาร์: แบบจ่ายคงที่ถูกกว่า',
          ],
        },
        {
          h: 'ร้านแบบไหนทำเองก็พอ ร้านแบบไหนควรจ้าง',
          p: [
            'ถ้าลูกค้าส่วนใหญ่เดินเข้าร้านหรือโทรมา เว็บอาจต้องมีแค่เมนู เวลาเปิด ปุ่มโทร กับแผนที่ แบบนี้ทำเองได้ แต่ต้องตกลงกันว่าใครจะแก้เมนูเวลาขึ้นราคา เมนูเก่าทำให้ลูกค้าหมดความเชื่อใจมากกว่าเว็บที่หน้าตาธรรมดา',
            'ควรจ้างเมื่ออยากให้รูปอาหารกับบรรยากาศร้านช่วยขาย อยากมีสองภาษา หรืออยากเป็นเจ้าของเว็บเอง ถ้าทำกับเรา โดเมน โฮสติ้ง และโค้ดเป็นของร้าน ส่วนระบบให้แก้เมนู ราคา และรูปจากมือถือ เริ่มที่ 480 ดอลลาร์',
          ],
        },
        {
          h: 'เว็บร้านอาหารไทยในอเมริกา ควรมีอะไร',
          p: ['ลูกค้าที่ไม่คุ้นอาหารไทยตัดสินใจจากเมนู เมนูจึงต้องอ่านแล้วเข้าใจเอง สี่อย่างนี้ช่วยได้'],
          list: [
            'เมนูเป็นตัวหนังสือบนหน้าเว็บ ไม่ใช่แค่รูปหรือ PDF มือถือกับ Google จะได้อ่านออก',
            'มีคำอธิบายสั้นๆ เป็นภาษาอังกฤษ และบอกระดับความเผ็ดทุกจาน',
            'บอกของที่คนแพ้บ่อย เช่น ถั่วลิสง กุ้ง หอย น้ำปลา และให้ครัวตรวจก่อนขึ้นเว็บ',
            'ชื่อร้าน ที่อยู่ เบอร์ และเวลาเปิด ต้องตรงกันทั้งบนเว็บและใน Google Maps',
          ],
          cta: { text: 'เปิดร้านอาหารในอเมริกาอยู่ใช่ไหม คุยกับเราเป็นภาษาไทยได้ ส่วนเว็บเราเขียนเป็นอังกฤษให้ลูกค้าของร้าน', label: 'เล่าเรื่องร้านให้เราฟัง', path: 'contact' },
        },
        {
          h: '7 คำถามที่ควรถามก่อนจ่ายเงิน',
          p: ['ถามให้ครบ แล้วขอคำตอบเป็นตัวหนังสือ จะได้ไม่เจอค่าใช้จ่ายที่ไม่รู้มาก่อน'],
          list: [
            'ปีแรกจ่ายรวมทั้งหมดเท่าไร รวมค่าติดตั้ง โดเมน และโฮสติ้งแล้วหรือยัง',
            'หักเปอร์เซ็นต์หรือเก็บค่าบริการต่อออเดอร์ไหม ใครเป็นคนจ่าย',
            'ถ้าเลิกใช้ โดเมนเป็นของใคร',
            'เอาเมนู รูป และรายชื่อลูกค้าออกไปได้ไหม',
            'แก้ราคาเองจากมือถือได้ไหม',
            'สัญญานานแค่ไหน ยกเลิกยังไง',
            'ถ้าเว็บล่มคืนวันศุกร์ ใครดูให้',
          ],
        },
      ],
      takeaways: [
        'เทียบยอดรวม 3 ปี อย่าดูแค่ราคาต่อเดือน',
        'ดูให้ชัดว่ารวมระบบรับออเดอร์ออนไลน์หรือยัง',
        'คิดจุดตัดว่าขายเดือนละเท่าไร จ่ายคงที่ถึงจะถูกกว่า',
        'จดโดเมนเป็นชื่อร้านหรือชื่อเจ้าของเสมอ',
      ],
      figCaption: 'สามทางเลือก: ทำเอง ใช้ระบบร้านอาหารรายเดือน หรือจ้างทำเว็บของร้านเอง',
      faq: [
        { q: 'ร้านเล็กควรจ่ายค่าเว็บเท่าไร?', a: 'ถ้าต้องการแค่เมนู เวลาเปิด และแผนที่ เริ่มจากทำเองก่อนก็พอ ค่อยจ่ายเพิ่มเมื่อออเดอร์ออนไลน์ การจองโต๊ะ หรือการมีสองภาษาช่วยให้ได้เงินคุ้มกว่าที่จ่าย' },
        { q: 'มี Google Maps กับ Instagram แล้ว ต้องมีเว็บอีกไหม?', a: 'สองอย่างนั้นช่วยให้คนเจอร้าน แต่เราคุมหน้าตาและวิธีใช้ไม่ได้ เว็บของร้านเป็นที่เดียวที่รวมเมนู เวลาเปิด และลิงก์สั่งอาหารที่ถูกต้องไว้ครบ' },
        { q: 'เพิ่มระบบสั่งออนไลน์ทีหลังได้ไหม?', a: 'ได้ เริ่มจากเมนูกับช่องทางติดต่อก่อน แล้วค่อยใส่ลิงก์ไปบริการสั่งอาหาร หรือทำระบบของร้านเองเมื่อออเดอร์มากพอ' },
      ],
    },
    en: {
      title: 'How Much Does a Restaurant Website Cost? Three Ways to Pay, Compared',
      excerpt: 'A restaurant website can cost $25 a month or $500 a month. See the three-year totals, and the simple sum that shows whether a flat fee or a percentage is cheaper.',
      metaTitle: 'Restaurant Website Cost: What You Pay Over 3 Years',
      metaDescription: 'What a restaurant website costs in the US: build it yourself, pay a monthly platform or hire a studio. Real prices, 3-year totals and the fees to check.',
      intro: 'A restaurant website can cost $25 a month or $500 a month, and both can be the right answer. What matters is how many orders you take online and who will keep the menu up to date. Here is how three options compare over three years, using prices we checked in December 2026.',
      sections: [
        {
          h: 'The short answer',
          p: ['These are not the same product. A restaurant platform includes online ordering and our starting price does not, so compare what you need and not only the number.'],
          list: [
            'Build it yourself: from about $25 a month, plus your time',
            'Restaurant platform with ordering: $249 to $499 a month at Owner, one of the platforms that publishes its prices',
            'Hire a studio for your own site: from $2,250 once at Haliviq, after our current 10% launch discount, plus domain and hosting',
          ],
        },
        {
          h: 'What each option costs over three years',
          p: ['Squarespace costs less if you pay for a year at a time. Owner also says guests pay a 5% order support fee on both plans. Prices change, so check each company\'s own page before you decide.'],
          table: {
            head: ['Option', 'Upfront', 'Monthly', '3-year total', 'Online ordering'],
            rows: [
              ['Squarespace Core', '$0', '$39 (paid monthly)', '$1,404', 'Through a separate service'],
              ['Owner Flexible', '$0', '$249 + 5% per order', '$8,964 + 5% of orders', 'Included'],
              ['Owner Flat', '$0', '$499', '$17,964', 'Included'],
              ['Haliviq, 1–3 pages', '$2,250', 'Domain and hosting', '$2,250 + domain and hosting', 'Not included'],
            ],
          },
        },
        {
          h: 'Flat fee or percentage? Do this sum first',
          p: [
            'On Owner\'s two plans the gap is $250 a month, and the lower plan takes 5% of each order. Divide $250 by 5% and you get $5,000. That is the break-even point.',
            'The same sum works for any platform that offers a choice between a fee and a percentage.',
          ],
          list: [
            'Under $5,000 a month in online orders: the percentage plan costs less',
            'Over $5,000 a month in online orders: the flat plan costs less',
          ],
        },
        {
          h: 'When to do it yourself, and when to hire someone',
          p: [
            'If most guests walk in or call, you may only need a menu, hours, a phone button and a map. A website builder handles that well. Decide who will change the menu when prices go up, because an out-of-date menu loses more trust than a plain design.',
            'A site of your own is worth paying for when the food and the room are why people come, when you need two languages, or when you want to own the site and not rent it. With us you own the domain, the hosting account and the code. A simple admin for changing menu items, prices and photos from your phone starts at $480.',
          ],
        },
        {
          h: 'What a Thai restaurant website needs',
          p: ['Guests who don\'t know Thai food decide from the menu, so the menu has to explain itself. Four things help.'],
          list: [
            'Put the menu on the page as text, not only as a PDF or a photo, so phones and Google can read it',
            'Add a short English description and a spice level to each dish',
            'Mark common allergens such as peanuts, shellfish and fish sauce, and check them with your kitchen',
            'Keep the name, address, phone and hours the same on your website and your Google Business Profile',
          ],
          cta: { text: 'Running a Thai restaurant in the US? Talk to us in Thai or English, and we will write the site in English for your guests.', label: 'Tell us about your restaurant', path: 'contact' },
        },
        {
          h: 'Seven questions to ask before you pay',
          p: ['Ask all seven and get the answers in writing, so no cost comes as a surprise.'],
          list: [
            'What is the total for the first year, including setup, domain and hosting?',
            'Is there a percentage or a fee on each order, and who pays it?',
            'Who owns the domain if I leave?',
            'Can I take my menu, photos and customer list with me?',
            'Can I change a price myself, from my phone?',
            'How long is the contract, and how do I cancel?',
            'Who helps when something breaks on a Friday night?',
          ],
        },
      ],
      takeaways: [
        'Compare three-year totals, not monthly prices',
        'Check whether online ordering is included',
        'Work out the order volume where a flat fee beats a percentage',
        'Keep the domain in your own name',
      ],
      figCaption: 'Three ways to get a restaurant website: build it, rent a platform or own a custom site',
      faq: [
        { q: 'How much should a small restaurant spend on a website?', a: 'If you only need a menu, hours and directions, start with a website builder. Spend more when online orders, bookings or a second language would bring in enough to cover the cost.' },
        { q: 'Do I need a website if I have Google Maps and Instagram?', a: 'They help people find you, but you don\'t control how they look or work. Your own site gives you one place for the correct menu, hours and ordering link.' },
        { q: 'Can I add online ordering later?', a: 'Yes. Start with the menu and contact details, then link to an ordering service or build ordering in when the volume justifies it.' },
      ],
    },
  },
]
