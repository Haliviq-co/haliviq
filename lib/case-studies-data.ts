export type CaseStudyContent = {
  badge: string
  client: string
  title: string
  desc: string
  duration: string
  servicesProvided: string[]
  heroImage: string
  challengeHeading: string
  challenge: string
  solutionHeading: string
  solution: string
  overviewHeading: string
  overview: string
  approachHeading: string
  approach: { title: string; desc: string }[]
  keyFeaturesHeading: string
  keyFeatures: { title: string; bullets: string[] }[]
  backLabel: string
  servicesLabel: string
}

export type CaseStudy = {
  slug: string
  industryTag: string
  result: string
  year: string
  th: CaseStudyContent
  en: CaseStudyContent
}

// Shared section labels (same on every case study page)
const hTH = {
  challengeHeading: 'โจทย์ของโปรเจกต์',
  solutionHeading: 'แนวทางที่เราทำ',
  overviewHeading: 'ภาพรวมโปรเจกต์',
  approachHeading: 'ขั้นตอนการทำงาน',
  keyFeaturesHeading: 'ฟีเจอร์เด่น',
  backLabel: 'กลับไปหน้าผลงาน',
  servicesLabel: 'บริการที่เราทำ',
}
const hEN = {
  challengeHeading: 'The Challenge',
  solutionHeading: 'Our Solution',
  overviewHeading: 'Project Overview',
  approachHeading: 'Our Approach',
  keyFeaturesHeading: 'Key Features',
  backLabel: 'Back to Case Studies',
  servicesLabel: 'Services Provided',
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'savelberg',
    industryTag: 'F&B',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'F&B',
      client: 'Savelberg Restaurant',
      title: 'เว็บไซต์ร้านอาหารระดับมิชลินสตาร์ Savelberg',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ใหม่ให้ Savelberg ร้านอาหารฝรั่งเศสระดับมิชลินสตาร์ย่านยานนาวา กรุงเทพฯ โดยให้ภาพอาหารและบรรยากาศในร้านเป็นตัวเล่าเรื่อง แล้วช่วยวางแนวทางคอนเทนต์ การตลาดดิจิทัล และทำแชทบอท AI ตอบคำถามลูกค้า เพื่อให้ทั้งคนไทยและนักท่องเที่ยวเห็นความใส่ใจของร้านตั้งแต่เปิดเว็บเข้ามา',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ดูแลทิศทางภาพถ่ายและคอนเทนต์', 'ช่วยวางแผนการตลาดดิจิทัล', 'แชทบอท AI ตอบคำถามลูกค้า'],
      heroImage: '/images/case-studies/savelberg/cover.jpg',
      challenge: 'Savelberg เป็นร้านอาหารฝรั่งเศสระดับมิชลินสตาร์ของเชฟ Henk Savelberg ร้านอยากได้เว็บไซต์ที่ดูได้มาตรฐานสมกับเป็นร้านไฟน์ไดนิ่ง แต่ก็ต้องใช้ง่ายด้วย เพราะคนที่เข้ามามีทั้งคนไทยและนักท่องเที่ยวที่กำลังหาร้านสำหรับมื้อพิเศษ ทั้งสองกลุ่มต้องเปิดดูเมนู จองโต๊ะ และรู้สึกถึงความพรีเมียมของร้านได้ตั้งแต่หน้าแรก โดยไม่ต้องไล่คลิกหาข้อมูลเอง',
      solution: 'เราออกแบบเว็บไซต์ใหม่ทั้งหมดด้วยโทนขาวสะอาด เรียบหรู ให้ภาพอาหารและบรรยากาศร้านเด่นที่สุดในหน้า แล้วจัดโครงสร้างให้เปิดเมนู จองโต๊ะ และอ่านเรื่องราวของเชฟได้ภายในไม่กี่คลิก เว็บไซต์มีทั้งภาษาไทยและอังกฤษ และเรายังช่วยวางแนวทางคอนเทนต์สำหรับการตลาดออนไลน์ให้ไปทางเดียวกับงานออกแบบ พร้อมเพิ่มแชทบอท AI ที่ช่วยตอบคำถามเรื่องเมนูและการจองโต๊ะ',
      overview: 'Savelberg ตั้งอยู่ย่านยานนาวา กรุงเทพฯ เสิร์ฟอาหารฝรั่งเศสร่วมสมัยที่มีกลิ่นอายเมดิเตอร์เรเนียน โดยเชฟเคยได้รับการยอมรับจากมิชลินมาแล้วถึง 5 ร้าน โจทย์หลักของเราคือทำให้คนที่เปิดเว็บเข้ามา รับรู้มาตรฐานนี้ได้ทันที ตั้งแต่ตัวอักษร สี ไปจนถึงจังหวะที่ภาพแต่ละใบปรากฏขึ้น',
      approach: [
        { title: 'ทำความเข้าใจแบรนด์', desc: 'เราไปดูร้านจริง เก็บบรรยากาศ สไตล์การเสิร์ฟ และตัวตนของเชฟ แล้วแปลงสิ่งที่เห็นเป็นโทนภาพและน้ำเสียงของข้อความบนเว็บไซต์ จะได้ไม่ใช่เทมเพลตร้านอาหารทั่วไป' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้เมนู การจองโต๊ะ และแกลเลอรีภาพเข้าถึงง่าย ใช้ภาพใหญ่และเว้นพื้นที่ว่างแบบร้านไฟน์ไดนิ่ง ให้แต่ละหน้ามีเรื่องเดียวที่อยากให้คนอ่าน' },
        { title: 'พัฒนาและเชื่อมระบบจอง', desc: 'เราพัฒนาเว็บไซต์ให้โหลดเร็ว มีทั้งภาษาไทยและอังกฤษ และเชื่อมกับช่องทางจองโต๊ะออนไลน์ ลูกค้าจึงเลือกวันเวลาและส่งคำขอจองได้จากหน้าเว็บเลย' },
        { title: 'วางแผนคอนเทนต์การตลาด', desc: 'เราช่วยวางแนวทางภาพและข้อความสำหรับโซเชียลมีเดีย ให้ตรงกับกลุ่มลูกค้าไฟน์ไดนิ่ง และจัดภาพถ่ายให้หยิบไปใช้ต่อในงานโฆษณาได้สะดวก' },
      ],
      keyFeatures: [
        {
          title: 'แบรนด์ที่สื่อผ่านเว็บไซต์',
          bullets: [
            'ดีไซน์โทนขาวสะอาด เรียบหรู เข้ากับภาพลักษณ์ร้านไฟน์ไดนิ่ง',
            'แกลเลอรีภาพอาหารและบรรยากาศร้านความละเอียดสูง',
            'เรื่องราวของเชฟและความเป็นมาของร้าน',
          ],
        },
        {
          title: 'การจองโต๊ะที่ใช้งานง่าย',
          bullets: [
            'จองโต๊ะออนไลน์ได้จากเว็บไซต์โดยตรง',
            'แสดง Tasting Menu และไวน์ลิสต์ให้อ่านง่าย',
            'มีทั้งภาษาไทยและอังกฤษ สำหรับลูกค้าต่างชาติ',
          ],
        },
        {
          title: 'ช่วยด้านการตลาด',
          bullets: [
            'วางแนวทางคอนเทนต์สำหรับโซเชียลมีเดีย',
            'จัดภาพถ่ายให้พร้อมใช้ในงานโฆษณา',
            'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว',
            'แชทบอท AI ตอบคำถามเรื่องเมนูและช่วยแนะนำการจองโต๊ะได้ตลอด 24 ชั่วโมง',
          ],
        },
      ],
    },
    en: {
      ...hEN,
      badge: 'F&B',
      client: 'Savelberg Restaurant',
      title: 'Savelberg — Michelin-Starred Restaurant Website',
      desc: "We built a new bilingual website for Savelberg, the Michelin-starred French restaurant in Bangkok's Yan Nawa district, with the food and the dining room doing most of the talking. Content direction, marketing support and an AI chatbot came with it, so guests from Thailand and abroad can read the menu, ask questions and request a table without leaving the page.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Photography & Content Direction', 'Digital Marketing Support', 'AI Concierge Chatbot'],
      heroImage: '/images/case-studies/savelberg/cover.jpg',
      challenge: "Savelberg is the Michelin-starred French restaurant of Chef Henk Savelberg, and its website had to look the part. At the same time it had to be easy to use, because the people landing on it include Thai diners and visitors planning a special evening, and both want to see the menu, book a table and sense the quality of the place from the first screen. Nobody should have to hunt for that information.",
      solution: "We redesigned the site from scratch in a clean, restrained white palette that lets photographs of the dishes and the room lead each page. The menu, reservations and the chef's story sit a few clicks apart, everything works in Thai and English, and we shaped the content direction for the restaurant's marketing channels so it follows the same visual voice. An AI chatbot handles common questions about the menu and booking.",
      overview: "Savelberg sits in Bangkok's Yan Nawa district and serves contemporary French cooking with Mediterranean touches, from a chef whose work has earned Michelin recognition across five earlier restaurants. Our job was to make the website carry that standard the moment it opens, from the typography and colour to the pace at which each photograph appears.",
      approach: [
        { title: 'Brand Immersion', desc: "We visited the restaurant, took in the room, the service style and the chef's story, and turned what we saw into a visual tone and a writing voice for the site. The aim was something that could only belong to Savelberg, not a restaurant template with a new logo." },
        { title: 'UX/UI Design', desc: 'We arranged the pages so the menu, reservations and photo gallery are easy to reach, with large images and generous whitespace in the manner of a fine-dining room. Each page was given one clear thing to say.' },
        { title: 'Development & Booking Integration', desc: 'We built a fast website in Thai and English and connected it to an online table-reservation flow, so guests can choose a date and send a booking request straight from the page.' },
        { title: 'Marketing Content Direction', desc: "We helped plan photography and copy for the restaurant's social channels, aimed at fine-dining guests, and organised the image library so it can be reused in advertising without starting over." },
      ],
      keyFeatures: [
        {
          title: 'Brand Experience Online',
          bullets: [
            'Clean, elegant design language that matches the fine-dining brand',
            'High-resolution gallery of dishes and the restaurant ambience',
            "The chef's story and the background of the restaurant",
          ],
        },
        {
          title: 'Effortless Reservations',
          bullets: [
            'Online table reservation reachable directly from the website',
            'Tasting menu and wine list laid out so they are easy to read',
            'Fully bilingual in Thai and English for international guests',
          ],
        },
        {
          title: 'Marketing Support',
          bullets: [
            'Content direction for social media channels',
            'Photography organised and ready for ad placements',
            'Site structure built with long-term SEO in mind',
            'AI chatbot answering menu questions and guiding table bookings around the clock',
          ],
        },
      ],
    },
  },
  {
    slug: 'ovo',
    industryTag: 'F&B',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'F&B',
      client: 'OVO',
      title: 'เว็บไซต์แบรนด์ไอศกรีม OVO',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้ OVO แบรนด์ไอศกรีมและของหวาน ใช้ภาพถ่ายโทนอบอุ่นเป็นกันเองให้ตรงกับนิสัยของแบรนด์ ลูกค้าเปิดดูเมนูและสั่งซื้อออนไลน์ได้เลย และเรายังช่วยวางแนวทางคอนเทนต์สำหรับโซเชียลมีเดียด้วย',
      duration: '2 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ดูแลทิศทางภาพถ่ายและคอนเทนต์', 'ช่วยวางแผนการตลาดดิจิทัล'],
      heroImage: '/images/case-studies/ovo/cover.jpg',
      challenge: 'OVO เป็นแบรนด์ไอศกรีมและของหวานที่ภาพลักษณ์อบอุ่นเป็นกันเอง แต่ยังไม่มีเว็บไซต์ที่เล่าตัวตนนี้ได้ครบ ลูกค้าที่อยากรู้ว่ามีเมนูอะไร อยากสั่งกลับบ้าน หรืออยากหาข้อมูลร้าน จึงยังไม่มีที่ให้ดูออนไลน์ที่ครบและสะดวกในที่เดียว',
      solution: 'เราออกแบบเว็บไซต์โทนสว่างอบอุ่น ให้ภาพสินค้าเป็นพระเอกของทุกหน้า ทำระบบสั่งซื้อออนไลน์ที่ใช้ง่ายทั้งบนมือถือและคอมพิวเตอร์ แล้ววางแนวทางคอนเทนต์บนโซเชียลมีเดียให้เข้ากับโทนของแบรนด์ คนที่เห็นโพสต์แล้วกดเข้ามาที่เว็บจะรู้สึกว่าเป็นแบรนด์เดียวกัน',
      overview: 'OVO ต้องการให้เว็บไซต์เป็นหน้าร้านออนไลน์หลักของแบรนด์ ลูกค้าดูเมนู สั่งซื้อ และรับรู้ความเป็นกันเองของ OVO ได้ตั้งแต่เข้ามาครั้งแรก เราจึงเน้นให้ภาพไอศกรีมสดใส อ่านง่าย และสั่งซื้อได้โดยไม่ต้องคิดมาก',
      approach: [
        { title: 'ทำความเข้าใจแบรนด์', desc: 'เราเก็บข้อมูลโทนภาพ สไตล์การสื่อสาร และกลุ่มลูกค้าของแบรนด์ คุยกับทีม OVO ว่าอยากให้คนจำแบรนด์ว่าอย่างไร แล้วใช้เป็นเข็มทิศตอนออกแบบ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้ดูเมนูและสั่งซื้อได้ง่าย เน้นให้ภาพสินค้าชัดและเห็นราคาทันที ลดจำนวนขั้นตอนระหว่างเลือกของกับกดสั่ง' },
        { title: 'พัฒนาและเชื่อมระบบสั่งซื้อ', desc: 'เราพัฒนาเว็บไซต์ให้โหลดเร็วบนมือถือ และเชื่อมกับช่องทางสั่งซื้อออนไลน์ ให้ทีมงานรับออเดอร์ต่อได้เป็นระเบียบ' },
        { title: 'วางแผนคอนเทนต์การตลาด', desc: 'เราช่วยวางแนวทางภาพและข้อความสำหรับโซเชียลมีเดีย พร้อมจัดภาพถ่ายสินค้าให้พร้อมใช้ต่อในงานโฆษณา' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ที่สื่อผ่านเว็บไซต์', bullets: ['ดีไซน์โทนสว่างอบอุ่น เข้ากับภาพลักษณ์แบรนด์', 'แกลเลอรีภาพสินค้าความละเอียดสูง', 'เรื่องราวของแบรนด์ที่อ่านแล้วรู้สึกเป็นกันเอง'] },
        { title: 'สั่งซื้อออนไลน์สะดวก', bullets: ['สั่งซื้อออนไลน์ได้จากเว็บไซต์โดยตรง', 'แสดงเมนูสินค้าและราคาให้ดูง่าย', 'ใช้งานบนมือถือได้ครบทุกขั้นตอน'] },
        { title: 'ช่วยด้านการตลาด', bullets: ['วางแนวทางคอนเทนต์สำหรับโซเชียลมีเดีย', 'จัดภาพถ่ายให้พร้อมใช้ในงานโฆษณา', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'F&B',
      client: 'OVO',
      title: 'OVO — Ice Cream Brand Website',
      desc: "We designed and built the website for OVO, an ice cream and dessert brand, using warm, friendly photography that matches how the brand talks to people. Customers can browse the menu and order online, and we added content direction so the brand's social channels sound like the website.",
      duration: '2 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Photography & Content Direction', 'Digital Marketing Support'],
      heroImage: '/images/case-studies/ovo/cover.jpg',
      challenge: "OVO's identity is warm and easygoing, but there was no website to carry it. Someone wondering what flavours were on offer, wanting to place an order or looking for the shop's details had no single, complete place online to find them.",
      solution: "We built a bright, warm site where product photography leads every page, with an online ordering flow that works as comfortably on a phone as on a laptop. Content direction for social media follows the same tone, so a customer who taps from a post to the website feels they are still in the same place.",
      overview: "OVO wanted the website to be its main online storefront: a place to see the menu, order, and get a sense of the brand's friendliness on the first visit. We kept the ice cream colourful, the text easy to scan and the path from choosing to ordering short.",
      approach: [
        { title: 'Brand Immersion', desc: "We gathered the brand's visual tone, how it likes to speak and who its customers are, and talked with the OVO team about what they want people to remember. That became our compass during design." },
        { title: 'UX/UI Design', desc: 'We laid out the menu and ordering so they are quick to reach, with clear product photography and visible pricing. The steps between choosing a flavour and placing the order were kept to a minimum.' },
        { title: 'Development & Ordering Integration', desc: 'We built a fast, mobile-friendly site and connected it to an online ordering channel, so the team can pick up each order in an organised way.' },
        { title: 'Marketing Content Direction', desc: 'We helped define photography and copy for social media and organised the product images so they are ready to reuse in advertising.' },
      ],
      keyFeatures: [
        { title: 'Brand Experience Online', bullets: ['Bright, warm design language that matches the brand', 'High-resolution gallery of products', "The brand's story, told in a friendly voice"] },
        { title: 'Effortless Online Ordering', bullets: ['Online ordering reachable directly from the website', 'Menu and pricing presented clearly', 'Fully responsive, so every step works on mobile'] },
        { title: 'Marketing Support', bullets: ['Content direction for social media channels', 'Photography organised and ready for ad placements', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'base',
    industryTag: 'Fitness & Wellness',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Fitness & Wellness',
      client: 'BASE',
      title: 'เว็บไซต์สตูดิโอฟิตเนส BASE',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้ BASE สตูดิโอฟิตเนสและเวลเนส มีระบบจองคลาสออนไลน์และหน้าแนะนำเทรนเนอร์ ให้คนที่สนใจดูตารางคลาส รู้จักเทรนเนอร์ แล้วตัดสินใจลองหรือสมัครได้ง่ายขึ้น',
      duration: '2 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ระบบจองคลาสออนไลน์', 'ดูแลทิศทางภาพถ่ายและคอนเทนต์'],
      heroImage: '/images/case-studies/base/cover.jpg',
      challenge: 'BASE เป็นสตูดิโอฟิตเนสที่ดูแลสุขภาพแบบองค์รวม มีทีมเทรนเนอร์และอุปกรณ์ทันสมัย แต่เว็บไซต์เดิมไม่ได้สะท้อนความเป็นมืออาชีพนี้ และคนที่สนใจก็จองคลาสทดลองได้ไม่สะดวก หลายคนจึงอาจเลิกสนใจก่อนจะได้เริ่มลอง',
      solution: 'เราออกแบบเว็บไซต์โทนมืดที่ดูทันสมัย เน้นภาพเทรนเนอร์และบรรยากาศสตูดิโอ แล้วทำระบบจองคลาสออนไลน์ที่ใช้ง่าย ให้ลูกค้าใหม่เห็นตารางคลาส เลือกเทรนเนอร์ และจองได้ในที่เดียว ตัดสินใจสมัครได้เร็วกว่าเดิม',
      overview: 'BASE ต้องการเว็บไซต์ที่โชว์ความเป็นมืออาชีพของทีมเทรนเนอร์ และทำให้ลูกค้าใหม่จองคลาสทดลองได้ง่ายขึ้น เราจึงให้ความสำคัญกับสองอย่างพร้อมกัน คือบรรยากาศของสตูดิโอที่ทำให้อยากมา กับขั้นตอนจองที่สั้นพอจะจบได้ในไม่กี่แตะ',
      approach: [
        { title: 'ทำความเข้าใจแบรนด์', desc: 'เราเก็บข้อมูลบรรยากาศสตูดิโอ ทีมเทรนเนอร์ และกลุ่มลูกค้าเป้าหมาย เพื่อรู้ว่าคนที่จะมาสมัครคาดหวังอะไรจากการเข้าเว็บ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้ดูคลาสและเทรนเนอร์ได้ง่าย และเว้นพื้นที่ไว้สำหรับภาพเคลื่อนไหวที่ทำให้เว็บดูมีพลัง' },
        { title: 'พัฒนาและเชื่อมระบบจอง', desc: 'เราพัฒนาเว็บไซต์ให้โหลดเร็ว และเชื่อมกับระบบจองคลาสออนไลน์ ให้ตารางคลาสบนเว็บตรงกับที่สตูดิโอใช้งานจริง' },
        { title: 'วางแผนคอนเทนต์', desc: 'เราช่วยวางแนวทางภาพและข้อความสำหรับโซเชียลมีเดีย ให้ภาพเทรนเนอร์และคลาสออกมาเป็นสไตล์เดียวกับหน้าเว็บ' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ที่สื่อผ่านเว็บไซต์', bullets: ['ดีไซน์โทนมืดทันสมัย เข้ากับภาพลักษณ์ฟิตเนส', 'แกลเลอรีภาพเทรนเนอร์และอุปกรณ์', 'โปรไฟล์เทรนเนอร์แต่ละคน'] },
        { title: 'จองคลาสที่ใช้งานง่าย', bullets: ['จองคลาสออนไลน์ได้จากเว็บไซต์โดยตรง', 'แสดงตารางคลาสและความพร้อมของเทรนเนอร์', 'ใช้งานบนมือถือได้ครบทุกขั้นตอน'] },
        { title: 'ช่วยด้านการตลาด', bullets: ['วางแนวทางคอนเทนต์สำหรับโซเชียลมีเดีย', 'จัดภาพถ่ายให้พร้อมใช้ในงานโฆษณา', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Fitness & Wellness',
      client: 'BASE',
      title: 'BASE — Fitness Studio Website',
      desc: "We designed and built a website for BASE, a fitness and wellness studio, with online class booking and trainer profiles. Visitors can look at the schedule, get to know the trainers and decide on a trial or membership without sending a single message first.",
      duration: '2 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Class Booking System', 'Photography & Content Direction'],
      heroImage: '/images/case-studies/base/cover.jpg',
      challenge: "BASE takes a whole-person approach to wellness and has a strong trainer team and modern equipment, but its old website did not show that professionalism, and new customers had no easy way to book a trial class. Plenty of people lose interest before they ever get to try.",
      solution: "We built a modern, dark-toned website that puts trainers and studio photography up front, with an online class-booking flow that is simple to use. A new customer can see the class schedule, pick a trainer and book in one place, and reach a decision sooner than before.",
      overview: "BASE needed a website that showed off the skill of its trainers and made booking a trial class easier for newcomers. We worked on two things side by side: the atmosphere of the studio, which should make people want to turn up, and a booking path short enough to finish in a few taps.",
      approach: [
        { title: 'Brand Immersion', desc: "We gathered the studio's atmosphere, its trainer team and its target members, so we understood what a person about to sign up expects to find on the site." },
        { title: 'UX/UI Design', desc: 'We arranged the site so classes and trainers are quick to browse, and left room for motion and dynamic photography that gives the pages some energy.' },
        { title: 'Development & Booking Integration', desc: "We built a fast website and connected it to the online class-booking system, keeping the schedule on the site in line with what the studio actually runs." },
        { title: 'Content Direction', desc: 'We helped set the photography and copy direction for social channels so trainer and class imagery matches the look of the website.' },
      ],
      keyFeatures: [
        { title: 'Brand Experience Online', bullets: ['Modern, dark design language matching the fitness brand', 'Gallery of trainers and equipment', 'Individual trainer profiles'] },
        { title: 'Effortless Class Booking', bullets: ['Online class booking reachable directly from the website', 'Class schedule and trainer availability shown clearly', 'Fully responsive, so every step works on mobile'] },
        { title: 'Marketing Support', bullets: ['Content direction for social media channels', 'Photography organised and ready for ad placements', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'blue-bear',
    industryTag: 'Apparel & Uniforms',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Apparel & Uniforms',
      client: 'Blue Bear',
      title: 'เว็บไซต์ผู้ผลิตชุดยูนิฟอร์มทางการแพทย์ Blue Bear',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้ Blue Bear ผู้ผลิตชุดยูนิฟอร์มทางการแพทย์ มีแคตตาล็อกสินค้าแยกตามการใช้งาน และช่องทางติดต่อสั่งซื้อสำหรับลูกค้าองค์กร เช่น โรงพยาบาลและคลินิก ที่ต้องการสั่งทีละมาก ๆ',
      duration: '2 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ระบบแคตตาล็อกสินค้า', 'ฟอร์มติดต่อสั่งซื้อแบบองค์กร (B2B)'],
      heroImage: '/images/case-studies/blue-bear/cover.jpg',
      challenge: 'Blue Bear ผลิตชุดยูนิฟอร์มทางการแพทย์คุณภาพสูงให้โรงพยาบาลและคลินิก แต่ยังไม่มีเว็บไซต์ที่โชว์สินค้าและรับคำสั่งซื้อจากลูกค้าองค์กรได้เป็นระเบียบ ฝ่ายจัดซื้อที่อยากดูแบบ ดูผ้า และเทียบขนาดก่อนสั่ง จึงต้องติดต่อสอบถามทีละเรื่อง',
      solution: 'เราออกแบบเว็บไซต์ที่ดูน่าเชื่อถือและเป็นมืออาชีพ มีแคตตาล็อกสินค้าแยกตามประเภท ให้ดูรายละเอียดผ้าและขนาดได้เองก่อนตัดสินใจ และทำฟอร์มติดต่อสั่งซื้อสำหรับลูกค้าองค์กรโดยเฉพาะ รวมถึงช่องทางขอใบเสนอราคาเมื่อสั่งจำนวนมาก',
      overview: 'Blue Bear ต้องการเว็บไซต์ที่ช่วยให้โรงพยาบาลและคลินิกค้นหาสินค้า เปรียบเทียบตัวเลือก และติดต่อสั่งซื้อได้สะดวกขึ้น เพราะลูกค้ากลุ่มนี้มักต้องดูหลายรุ่นพร้อมกัน และต้องเอาข้อมูลไปคุยต่อกับคนในองค์กรก่อนอนุมัติ',
      approach: [
        { title: 'ทำความเข้าใจธุรกิจ', desc: 'เราเก็บข้อมูลสินค้า กลุ่มลูกค้า และขั้นตอนการสั่งซื้อของลูกค้าองค์กรว่าใครเป็นคนเลือก ใครเป็นคนอนุมัติ และต้องใช้ข้อมูลอะไรบ้าง' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดแคตตาล็อกให้ค้นหาและเปรียบเทียบสินค้าได้ง่าย แยกหมวดตามการใช้งาน และวางข้อมูลสำคัญอย่างผ้าและขนาดไว้ในที่ที่หาพบเร็ว' },
        { title: 'พัฒนาและเชื่อมฟอร์มสั่งซื้อ', desc: 'เราพัฒนาเว็บไซต์พร้อมฟอร์มติดต่อสั่งซื้อสำหรับลูกค้าองค์กร ให้ส่งรายการที่ต้องการและขอใบเสนอราคาได้ในครั้งเดียว' },
        { title: 'วางแผนคอนเทนต์สินค้า', desc: 'เราช่วยจัดภาพและข้อมูลสินค้าให้ครบและน่าเชื่อถือ ทั้งภาพถ่ายความละเอียดสูง ขนาด และรายละเอียดวัสดุ' },
      ],
      keyFeatures: [
        { title: 'แคตตาล็อกสินค้าครบถ้วน', bullets: ['แยกหมวดหมู่สินค้าตามประเภทการใช้งาน', 'ภาพสินค้าความละเอียดสูง พร้อมรายละเอียดผ้าและขนาด', 'ค้นหาและกรองสินค้าได้สะดวก'] },
        { title: 'รองรับลูกค้าองค์กร (B2B)', bullets: ['ฟอร์มติดต่อสั่งซื้อสำหรับโรงพยาบาลและคลินิกโดยเฉพาะ', 'ระบบขอใบเสนอราคาสำหรับคำสั่งซื้อจำนวนมาก', 'ข้อมูลติดต่อฝ่ายขายที่เข้าถึงง่าย'] },
        { title: 'ความน่าเชื่อถือของแบรนด์', bullets: ['ดีไซน์ที่ดูเป็นมืออาชีพ เหมาะกับลูกค้าองค์กร', 'หน้าแนะนำมาตรฐานคุณภาพและขั้นตอนการผลิต', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Apparel & Uniforms',
      client: 'Blue Bear',
      title: 'Blue Bear — Medical Uniform Manufacturer Website',
      desc: "We designed and built a website for Blue Bear, a manufacturer of medical uniforms, with a product catalogue organised by use and an enquiry flow for institutional buyers such as hospitals and clinics. It gives purchasing teams what they need to compare items and place large orders.",
      duration: '2 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Product Catalog System', 'B2B Order Inquiry Forms'],
      heroImage: '/images/case-studies/blue-bear/cover.jpg',
      challenge: "Blue Bear makes high-quality medical uniforms for hospitals and clinics, but it had no website to show the range or take orders from institutional customers in an orderly way. A purchasing officer who wanted to see styles, check the fabric and compare sizes had to ask about each item one message at a time.",
      solution: "We designed a professional, trustworthy site with a catalogue split by category, where buyers can read fabric and size details for themselves before deciding. A dedicated order-inquiry form for institutions sits alongside a quote request for bulk orders.",
      overview: "Blue Bear needed a website that helps hospitals and clinics find products, compare options and get in touch to order. Buyers in this segment usually look at several models at once and carry the information back to colleagues for approval, so the site is built to be easy to read and easy to forward.",
      approach: [
        { title: 'Business Immersion', desc: "We gathered the product range, the customer base and the way institutional orders actually move: who picks, who approves, and what information each person needs." },
        { title: 'UX/UI Design', desc: 'We organised the catalogue so products can be searched and compared easily, grouped by use, with key details such as fabric and size placed where they are found quickly.' },
        { title: 'Development & Order Form Integration', desc: 'We built the website with an order-inquiry form for institutional customers, so a buyer can send a list of what they need and request a quote in one go.' },
        { title: 'Product Content Direction', desc: 'We helped organise product photography, sizes and material details so each listing reads as complete and trustworthy.' },
      ],
      keyFeatures: [
        { title: 'Complete Product Catalog', bullets: ['Products organised by category and use case', 'High-resolution photos with fabric and size details', 'Easy search and filtering'] },
        { title: 'Built for B2B Customers', bullets: ['Dedicated order-inquiry form for hospitals and clinics', 'Quote request flow for bulk orders', 'Easy-to-reach sales contact information'] },
        { title: 'Brand Credibility', bullets: ['Professional design suited to institutional buyers', 'A page on quality standards and the manufacturing process', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'thai-metal-aluminium',
    industryTag: 'Manufacturing',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Manufacturing',
      client: 'Thai Metal Aluminium',
      title: 'เว็บไซต์โรงงานผลิตชิ้นส่วนอะลูมิเนียม Thai Metal Aluminium',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์องค์กรให้ Thai Metal Aluminium โรงงานผลิตชิ้นส่วนโลหะและอะลูมิเนียมความแม่นยำสูง โดยโชว์เครื่องจักร ขั้นตอนการผลิต และมาตรฐานคุณภาพ ให้ลูกค้าอุตสาหกรรมเห็นภาพก่อนที่จะติดต่อเข้ามา และจัดคอนเทนต์ให้ค้นพบได้บน Google',
      duration: '2 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ดูแลทิศทางคอนเทนต์เชิงเทคนิค', 'SEO สำหรับลูกค้าอุตสาหกรรม'],
      heroImage: '/images/case-studies/thai-metal-aluminium/cover.jpg',
      challenge: 'Thai Metal Aluminium เป็นโรงงานผลิตชิ้นส่วนโลหะและอะลูมิเนียมความแม่นยำสูง แต่เว็บไซต์เดิมทำให้ลูกค้าอุตสาหกรรมเห็นภาพเครื่องจักรและมาตรฐานคุณภาพได้ไม่ชัด ผู้ซื้อที่กำลังหาโรงงานรับผลิตจึงมีข้อมูลไม่พอจะเอาไปเทียบกับเจ้าอื่น',
      solution: 'เราออกแบบเว็บไซต์องค์กรที่ดูน่าเชื่อถือ แสดงขั้นตอนการผลิต เครื่องจักร และมาตรฐานคุณภาพอย่างเป็นระเบียบ แล้วจัดโครงสร้างคอนเทนต์ให้ลูกค้าอุตสาหกรรมที่ค้นหาบน Google พบได้ง่าย พร้อมฟอร์มสอบถามที่ส่งถึงฝ่ายขายโดยตรง',
      overview: 'Thai Metal Aluminium ต้องการเว็บไซต์ที่สร้างความน่าเชื่อถือกับลูกค้าอุตสาหกรรมรายใหม่ และอธิบายความสามารถด้านการผลิตให้ชัด เพราะลูกค้ากลุ่มนี้มักอ่านข้อมูลจริงจังก่อนเสนอชื่อโรงงานเข้าไปในรายชื่อผู้ผลิตที่จะติดต่อ',
      approach: [
        { title: 'ทำความเข้าใจธุรกิจ', desc: 'เราเก็บข้อมูลขั้นตอนการผลิต เครื่องจักร และกลุ่มลูกค้าอุตสาหกรรม เพื่อรู้ว่าผู้ซื้อแต่ละกลุ่มอยากรู้อะไรเป็นอย่างแรก' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้ดูความสามารถของโรงงานและมาตรฐานคุณภาพได้ง่าย โดยไม่ต้องไล่อ่านทีละหน้า' },
        { title: 'พัฒนาเว็บไซต์องค์กร', desc: 'เราพัฒนาเว็บไซต์ที่โหลดเร็วและดูน่าเชื่อถือสำหรับลูกค้า B2B ทั้งบนคอมพิวเตอร์ที่ออฟฟิศและมือถือ' },
        { title: 'วางแผน SEO เชิงเทคนิค', desc: 'เราจัดโครงสร้างคอนเทนต์และคำที่ผู้ซื้อใช้ค้นหา ให้ลูกค้าอุตสาหกรรมพบโรงงานได้ง่ายขึ้นบน Google' },
      ],
      keyFeatures: [
        { title: 'แสดงความสามารถในการผลิต', bullets: ['แสดงเครื่องจักรและขั้นตอนการผลิตอย่างเป็นระเบียบ', 'ภาพถ่ายโรงงานและชิ้นงานความละเอียดสูง', 'หน้าแนะนำมาตรฐานคุณภาพและการรับรอง'] },
        { title: 'รองรับลูกค้าอุตสาหกรรม (B2B)', bullets: ['ฟอร์มติดต่อสอบถามสำหรับลูกค้าองค์กร', 'ข้อมูลติดต่อฝ่ายขายที่เข้าถึงง่าย', 'หน้าแสดงผลงานและลูกค้าอ้างอิง'] },
        { title: 'ความน่าเชื่อถือของแบรนด์', bullets: ['ดีไซน์ที่ดูเป็นมืออาชีพ เหมาะกับลูกค้าอุตสาหกรรม', 'โครงสร้างคอนเทนต์เชิงเทคนิคที่เข้าใจง่าย', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Manufacturing',
      client: 'Thai Metal Aluminium',
      title: 'Thai Metal Aluminium — Precision Manufacturing Website',
      desc: "We designed and built the corporate website for Thai Metal Aluminium, a maker of precision metal and aluminium parts. It shows the machinery, the production steps and the quality standards, so industrial buyers can see what the factory does before they get in touch, and the content is structured to be found on Google.",
      duration: '2 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Technical Content Direction', 'SEO for Industrial Customers'],
      heroImage: '/images/case-studies/thai-metal-aluminium/cover.jpg',
      challenge: "Thai Metal Aluminium manufactures precision metal and aluminium parts, but its old website gave industrial customers only a blurry picture of the machines and the quality standards behind the work. A buyer shortlisting suppliers did not have enough to compare it with anyone else.",
      solution: "We designed a credible corporate website that lays out the production process, the machinery and the quality standards in a clear order. Content is structured around the terms industrial buyers search for, and an enquiry form goes straight to the sales team.",
      overview: "Thai Metal Aluminium needed a website that earns trust with new industrial customers and explains its manufacturing capability plainly. Buyers in this field read carefully before they put a factory on the list of suppliers to contact.",
      approach: [
        { title: 'Business Immersion', desc: "We gathered the production process, the machinery and the industrial customer base, so we knew what each type of buyer wants to learn first." },
        { title: 'UX/UI Design', desc: 'We arranged the pages so capabilities and quality standards can be taken in quickly, without reading through page after page.' },
        { title: 'Corporate Website Development', desc: 'We built a fast, credible website for B2B customers that reads well on an office desktop and on a phone.' },
        { title: 'Technical SEO Planning', desc: 'We organised content around the terms buyers use when searching, so industrial customers can find the factory more easily on Google.' },
      ],
      keyFeatures: [
        { title: 'Showcasing Manufacturing Capability', bullets: ['Machinery and production process presented in order', 'High-resolution photos of the factory and finished parts', 'A page on quality standards and certifications'] },
        { title: 'Built for Industrial B2B Customers', bullets: ['Inquiry form for institutional customers', 'Easy-to-reach sales contact information', 'A page showcasing past work and reference clients'] },
        { title: 'Brand Credibility', bullets: ['Professional design suited to industrial buyers', 'Technical content structured to be easy to understand', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'vera',
    industryTag: 'E-Commerce',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'E-Commerce',
      client: 'VERA',
      title: 'เว็บไซต์อีคอมเมิร์ซแบรนด์กระเป๋า VERA',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์อีคอมเมิร์ซให้ VERA แบรนด์กระเป๋าที่ผลิตเองและขายออนไลน์เป็นหลัก มีตะกร้าสินค้า ระบบชำระเงิน และติดตามสถานะคำสั่งซื้อ เพื่อให้ขายตรงถึงลูกค้าทั่วประเทศได้โดยไม่ต้องพึ่งมาร์เก็ตเพลสอย่างเดียว',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์อีคอมเมิร์ซ', 'ดูแลทิศทางภาพถ่ายสินค้า', 'ช่วยวางแผนการตลาดดิจิทัล'],
      heroImage: '/images/case-studies/vera/cover.jpg',
      challenge: 'VERA เป็นแบรนด์กระเป๋าที่ผลิตเองและขายผ่านช่องทางออนไลน์เป็นหลัก ต้องการเว็บไซต์อีคอมเมิร์ซที่ดูพรีเมียมสมกับคุณภาพสินค้า มีตะกร้าสินค้าและระบบชำระเงินที่ใช้ง่าย จะได้ไม่ต้องพึ่งการขายผ่านมาร์เก็ตเพลสอย่างเดียว ซึ่งหน้าตาร้านและความสัมพันธ์กับลูกค้าไม่ได้อยู่ในมือแบรนด์เอง',
      solution: 'เราออกแบบเว็บไซต์อีคอมเมิร์ซโทนมินิมอลหรูหรา ให้ภาพถ่ายสินค้าหลายมุมเป็นจุดเด่น มีตะกร้าสินค้าและเช็คเอาต์ครบในเว็บเดียว ชำระเงินได้หลายช่องทาง แล้ววางแนวทางคอนเทนต์ให้เข้ากับภาพลักษณ์แบรนด์ ลูกค้าจึงเลือกกระเป๋า จ่ายเงิน และติดตามสถานะคำสั่งซื้อได้จากร้านของ VERA เอง',
      overview: 'VERA ต้องการเว็บไซต์ของแบรนด์เอง เพื่อขายตรงถึงลูกค้า พึ่งมาร์เก็ตเพลสให้น้อยลง และสร้างความสัมพันธ์กับลูกค้าในระยะยาว เพราะลูกค้าที่ซื้อผ่านเว็บของแบรนด์ จะเห็นเรื่องราวและคอลเลกชันของแบรนด์ครบกว่าบนหน้าสินค้าของมาร์เก็ตเพลส',
      approach: [
        { title: 'ทำความเข้าใจแบรนด์', desc: 'เราเก็บข้อมูลสินค้า โทนภาพ และกลุ่มลูกค้า ดูว่าลูกค้าเลือกซื้อกระเป๋าด้วยเหตุผลอะไร แล้วออกแบบหน้าร้านให้ตอบเรื่องนั้นก่อน' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าร้านออนไลน์ให้เลือกซื้อและเช็คเอาต์ได้สะดวก ลดขั้นตอนที่ทำให้คนทิ้งตะกร้า และให้ภาพสินค้าใหญ่พอจะเห็นวัสดุและงานเย็บ' },
        { title: 'พัฒนาระบบอีคอมเมิร์ซ', desc: 'เราพัฒนาตะกร้าสินค้า ระบบชำระเงิน และระบบจัดการคำสั่งซื้อ ให้ทีมงานดูออเดอร์และอัปเดตสถานะได้เอง' },
        { title: 'วางแผนคอนเทนต์การตลาด', desc: 'เราช่วยวางแนวทางภาพถ่ายสินค้าและคอนเทนต์สำหรับโซเชียลมีเดีย ให้ใช้ได้ทั้งบนเว็บไซต์และในโฆษณา' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ที่สื่อผ่านเว็บไซต์', bullets: ['ดีไซน์มินิมอลหรูหรา เข้ากับภาพลักษณ์แบรนด์', 'ภาพถ่ายสินค้าความละเอียดสูงหลายมุมมอง', 'หน้าคอลเลกชันที่อัปเดตตามฤดูกาล'] },
        { title: 'ช้อปปิ้งและชำระเงินในที่เดียว', bullets: ['ตะกร้าสินค้าและเช็คเอาต์ในหน้าเดียว', 'ชำระเงินได้หลายช่องทาง', 'ระบบติดตามสถานะคำสั่งซื้อ'] },
        { title: 'ช่วยด้านการตลาด', bullets: ['วางแนวทางคอนเทนต์สำหรับโซเชียลมีเดีย', 'จัดภาพถ่ายให้พร้อมใช้ในงานโฆษณา', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'E-Commerce',
      client: 'VERA',
      title: 'VERA — Bag Brand E-Commerce Website',
      desc: "We designed and built an e-commerce website for VERA, a bag brand that makes its own products and sells mainly online. It has a cart, checkout and order tracking, so the brand can sell straight to customers across the country without depending on marketplaces alone.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'E-Commerce Development', 'Product Photography Direction', 'Digital Marketing Support'],
      heroImage: '/images/case-studies/vera/cover.jpg',
      challenge: "VERA makes its own bags and sells mostly online. It needed an e-commerce site premium enough to match the product, with a cart and checkout that are easy to use, so that it would not rely on marketplace listings alone, where the storefront and the customer relationship do not belong to the brand.",
      solution: "We designed a minimal, premium storefront with multi-angle product photography in the lead, a complete cart and checkout, and several ways to pay. The content direction fits the brand's image, so shoppers can pick a bag, pay and follow their order on VERA's own site.",
      overview: "VERA wanted a website of its own to sell directly, lean less on marketplaces and build lasting relationships with customers. Someone buying through the brand's site sees the story and the collections in full, which a marketplace product page rarely shows.",
      approach: [
        { title: 'Brand Immersion', desc: "We gathered the product line, the visual tone and the target audience, looked at why people choose a bag like this, and designed the storefront to answer that question first." },
        { title: 'UX/UI Design', desc: 'We structured browsing and checkout to be smooth, trimmed the steps that make shoppers abandon a cart, and made product images large enough to show the material and the stitching.' },
        { title: 'E-Commerce Development', desc: 'We built the cart, checkout and order management system, so the team can view orders and update statuses by themselves.' },
        { title: 'Marketing Content Direction', desc: 'We helped define product photography and social content that works both on the website and in advertising.' },
      ],
      keyFeatures: [
        { title: 'Brand Experience Online', bullets: ['Minimal, premium design language matching the brand', 'High-resolution multi-angle product photography', 'A collections page updated by season'] },
        { title: 'Complete Shopping & Checkout', bullets: ['Single-page cart and checkout flow', 'Multiple payment methods supported', 'Order status tracking'] },
        { title: 'Marketing Support', bullets: ['Content direction for social media channels', 'Photography organised and ready for ad placements', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'nfi',
    industryTag: 'Government & Public Sector',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'NFI สถาบันอาหาร',
      title: 'เว็บไซต์สถาบันอาหาร กระทรวงอุตสาหกรรม',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้สถาบันอาหาร หน่วยงานวิจัยและทดสอบคุณภาพอาหารภายใต้กระทรวงอุตสาหกรรม โดยจัดบริการห้องปฏิบัติการและงานวิจัยเป็นหมวดหมู่ พร้อมระบบค้นหา ให้ผู้ประกอบการหาบริการที่ต้องการพบได้เร็วขึ้น',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์ (UX/UI)', 'พัฒนาเว็บไซต์', 'ระบบค้นหาบริการห้องปฏิบัติการ', 'จัดคอนเทนต์งานวิจัย'],
      heroImage: '/images/case-studies/nfi/cover.jpg',
      challenge: 'สถาบันอาหารมีบริการห้องปฏิบัติการและงานวิจัยหลายสาขา แต่เว็บไซต์เดิมหาข้อมูลยาก ผู้ประกอบการที่อยากรู้ว่าตรวจอะไรได้บ้าง ใช้เวลาเท่าไร หรือต้องติดต่อใคร จึงต้องใช้เวลาไล่หาเอง หรือโทรสอบถามก่อนทุกครั้ง',
      solution: 'เราออกแบบเว็บไซต์ใหม่ให้แบ่งหมวดหมู่บริการห้องปฏิบัติการและงานวิจัยเป็นระเบียบ มีระบบค้นหาที่ช่วยให้ผู้ประกอบการพบบริการที่ต้องการได้เร็ว และบอกขั้นตอนกับระยะเวลาให้บริการไว้ในหน้าเดียวกัน',
      overview: 'โปรเจกต์นี้ช่วยให้หน่วยงานรัฐสื่อสารได้ง่ายและทันสมัยขึ้น ทั้งกับผู้ประกอบการที่มาใช้บริการและนักวิจัยที่ต้องการอ่านผลงาน เว็บไซต์จึงต้องดูเป็นทางการและน่าเชื่อถือ แต่ใช้งานได้ง่ายสำหรับคนที่ไม่เคยเข้ามาก่อน',
      approach: [
        { title: 'ทำความเข้าใจหน่วยงาน', desc: 'เราเก็บข้อมูลบริการ ห้องปฏิบัติการ และกลุ่มผู้ใช้หลัก ดูว่าคำถามที่ผู้ประกอบการถามบ่อยที่สุดคืออะไร แล้วใช้เป็นตัวตั้งในการจัดโครงสร้างเว็บไซต์' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้ค้นหาบริการและงานวิจัยได้ง่าย ทั้งแบบเลือกจากหมวดหมู่และแบบพิมพ์ค้นหา' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่โหลดเร็ว และใช้งานได้ดีกับผู้ประกอบการหลายกลุ่ม ทั้งบนคอมพิวเตอร์และมือถือ' },
        { title: 'จัดคอนเทนต์', desc: 'เราช่วยจัดข้อมูลบริการและงานวิจัยให้ครบและค้นหาง่าย ตั้งชื่อหมวดและหัวข้อให้ตรงกับคำที่คนทั่วไปใช้เรียก' },
      ],
      keyFeatures: [
        { title: 'บริการห้องปฏิบัติการครบถ้วน', bullets: ['แยกหมวดหมู่บริการตามประเภทการทดสอบ', 'ระบบค้นหาบริการที่ใช้งานง่าย', 'ข้อมูลขั้นตอนและระยะเวลาการให้บริการชัดเจน'] },
        { title: 'เข้าถึงงานวิจัยง่าย', bullets: ['คลังข้อมูลงานวิจัยที่ค้นหาได้สะดวก', 'จัดหมวดหมู่ตามสาขาการวิจัย', 'เอกสารดาวน์โหลดพร้อมใช้งาน'] },
        { title: 'ความน่าเชื่อถือของหน่วยงาน', bullets: ['ดีไซน์ที่ดูเป็นหน่วยงานรัฐที่น่าเชื่อถือ', 'ข้อมูลติดต่อและช่องทางสอบถามที่เข้าถึงง่าย', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'NFI – National Food Institute',
      title: 'National Food Institute Website',
      desc: "We designed and built the website for the National Food Institute, the food research and testing body under Thailand's Ministry of Industry. Lab services and research are sorted into clear categories with built-in search, so business owners can find the service they need without phoning around first.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Lab Service Search System', 'Research Content Organization'],
      heroImage: '/images/case-studies/nfi/cover.jpg',
      challenge: "The institute offers lab and research services across many fields, but its old website made information hard to find. A business owner wanting to know what can be tested, how long it takes or whom to contact had to dig through pages or call ahead every time.",
      solution: "We rebuilt the site so lab services and research sit in orderly categories, added a search that gets business owners to the right service quickly, and put the process and turnaround information on the same page as each service.",
      overview: "The project helped a public institution communicate in a clearer, more current way, both to the businesses that use its services and to researchers who want to read its work. The site had to look official and trustworthy while staying easy for someone who has never visited before.",
      approach: [
        { title: 'Institutional Immersion', desc: "We gathered the institute's services, its laboratories and its core user groups, found out which questions businesses ask most often, and used those questions to shape the site structure." },
        { title: 'UX/UI Design', desc: 'We laid out the pages so services and research can be found two ways: by browsing categories or by typing a search.' },
        { title: 'Web Development', desc: 'We built a fast website that works well for a wide range of business users, on desktop and on mobile.' },
        { title: 'Content Organization', desc: 'We helped organise service and research content so it is complete and easy to search, naming categories and headings with the words people actually use.' },
      ],
      keyFeatures: [
        { title: 'Complete Lab Services', bullets: ['Services organised by testing category', 'Easy-to-use service search', 'Clear process and turnaround information'] },
        { title: 'Accessible Research', bullets: ['Searchable research archive', 'Organised by research field', 'Downloadable documents ready to use'] },
        { title: 'Institutional Credibility', bullets: ['Design that reads as a trustworthy public institution', 'Easy-to-reach contact and inquiry channels', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'mbk',
    industryTag: 'Retail & Shopping Mall',
    result: 'แอปมือถือใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Retail & Shopping Mall',
      client: 'MBK Center',
      title: 'แอปมือถือศูนย์การค้า MBK',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้ศูนย์การค้า MBK Center รวมร้านค้า โปรโมชัน ผังศูนย์ และสิทธิพิเศษสมาชิกไว้ในแอปเดียว ลูกค้าจึงเปิดดูได้ว่าร้านที่อยากไปอยู่ตรงไหน และตอนนี้มีโปรอะไรบ้าง ก่อนเดินเข้ามาในศูนย์',
      duration: '4 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาแอปมือถือ', 'ระบบค้นหาร้านค้าและโปรโมชัน', 'ระบบสมาชิกและสิทธิพิเศษ'],
      heroImage: '/images/case-studies/mbk/cover.jpg',
      challenge: 'ศูนย์การค้าใหญ่มีร้านค้าและโปรโมชันมากมาย แต่ลูกค้ายังไม่มีช่องทางดิจิทัลที่รวมข้อมูลเหล่านี้ไว้ให้ค้นหาในที่เดียว คนที่มาเดินจึงมักต้องหาป้ายหรือถามพนักงาน และพลาดโปรที่อยู่ในอีกชั้นไปโดยไม่รู้ตัว',
      solution: 'เราพัฒนาแอปมือถือที่รวมร้านค้า โปรโมชัน และผังศูนย์การค้าไว้ในที่เดียว ค้นหาร้านตามหมวดหมู่ได้ พร้อมระบบสมาชิกที่ให้สิทธิพิเศษกับลูกค้าประจำ ทั้งสะสมแต้มและแจ้งเตือนข้อเสนอเฉพาะสมาชิก',
      overview: 'โปรเจกต์นี้ทำให้ลูกค้าศูนย์การค้าช็อปปิ้งได้สะดวกขึ้นผ่านช่องทางดิจิทัล โดยออกแบบรอบสิ่งที่คนมาศูนย์การค้าอยากรู้จริง ๆ คือร้านที่ตามหาอยู่ตรงไหน และมีโปรอะไรให้ใช้ และต้องรองรับคนใช้พร้อมกันจำนวนมากได้',
      approach: [
        { title: 'ทำความเข้าใจผู้ใช้งาน', desc: 'เราเก็บข้อมูลพฤติกรรมลูกค้าและผังร้านค้าภายในศูนย์การค้า ดูว่าคนมักค้นหาอะไรก่อนมา และติดขัดตรงไหนระหว่างเดิน' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดโครงสร้างแอปให้ค้นหาร้านค้าและโปรโมชันได้ง่าย กดดูผังชั้นต่าง ๆ ได้ และให้ข้อมูลสำคัญอยู่ไม่เกินไม่กี่แตะ' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราพัฒนาแอปที่ใช้งานลื่น และรองรับผู้ใช้จำนวนมากพร้อมกันในช่วงที่ศูนย์การค้าคนมาก' },
        { title: 'เชื่อมระบบสมาชิก', desc: 'เราเชื่อมระบบสมาชิกและสิทธิพิเศษเข้ากับแอป ให้แต้มและประวัติการใช้สิทธิ์ของลูกค้าแต่ละคนดูได้ในที่เดียว' },
      ],
      keyFeatures: [
        { title: 'ค้นหาร้านค้าและโปรโมชันง่าย', bullets: ['ผังศูนย์การค้าที่กดดูได้', 'ค้นหาร้านค้าตามหมวดหมู่', 'รวบรวมโปรโมชันล่าสุดในที่เดียว'] },
        { title: 'สิทธิพิเศษสมาชิก', bullets: ['สะสมแต้มและแลกของรางวัล', 'แจ้งเตือนสิทธิพิเศษเฉพาะสมาชิก', 'ประวัติการใช้งานและสิทธิประโยชน์'] },
        { title: 'ประสบการณ์ใช้งานที่ลื่นไหล', bullets: ['ดีไซน์ทันสมัยใช้งานง่าย', 'รองรับผู้ใช้พร้อมกันจำนวนมาก', 'โครงสร้างระบบที่ต่อยอดได้ในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Retail & Shopping Mall',
      client: 'MBK Center',
      title: 'MBK Center Mobile App',
      desc: "We designed and built the mobile app for MBK Center, bringing stores, promotions, the mall directory and member perks into a single place. Shoppers can check where a shop is and what deals are running before they walk in.",
      duration: '4 months',
      servicesProvided: ['UX/UI Design', 'Mobile App Development', 'Store & Promotion Search System', 'Membership & Rewards System'],
      heroImage: '/images/case-studies/mbk/cover.jpg',
      challenge: "A large shopping mall has a huge number of stores and promotions, yet shoppers had no digital channel that collected them in one searchable place. People ended up looking for signs or asking staff, and could miss a deal on another floor without knowing it.",
      solution: "We built a mobile app that combines stores, promotions and the mall directory, with search by category and a membership system that rewards regular shoppers through points and member-only offers.",
      overview: "The project made shopping at the mall easier through a digital channel designed around what visitors really want to know: where the shop they are after is, and which promotions they can use. It also had to hold up when many people use the app at once.",
      approach: [
        { title: 'User Immersion', desc: 'We gathered shopper behaviour and the layout of stores across the mall, looking at what people search for before they visit and where they get stuck while walking around.' },
        { title: 'UX/UI Design', desc: 'We structured the app so stores and promotions are easy to find, with tappable floor directories and the key information kept within a few taps.' },
        { title: 'Mobile App Development', desc: 'We built a smooth app that scales to a large number of simultaneous users during the mall\'s busy periods.' },
        { title: 'Membership Integration', desc: 'We connected the membership and rewards system to the app, so each shopper\'s points and benefit history can be seen in one place.' },
      ],
      keyFeatures: [
        { title: 'Easy Store & Promotion Search', bullets: ['Interactive mall directory', 'Search stores by category', 'Latest promotions gathered in one place'] },
        { title: 'Member Perks', bullets: ['Earn and redeem points', 'Member-only perk notifications', 'Usage history and benefits'] },
        { title: 'Smooth User Experience', bullets: ['Modern, easy-to-use design', 'Scales to a high volume of concurrent users', 'System structure built to extend in the future'] },
      ],
    },
  },
  {
    slug: 'ditp',
    industryTag: 'Government & Public Sector',
    result: 'แอปมือถือใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'DITP กรมส่งเสริมการค้าระหว่างประเทศ',
      title: 'แอปมือถือส่งเสริมผู้ประกอบการส่งออก DITP',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้กรมส่งเสริมการค้าระหว่างประเทศ โดยต่อยอดจากแอปที่เราเคยทำให้ ปรับให้ทันสมัยและดูข้อมูลตลาดส่งออกได้ง่ายขึ้น เพื่อช่วยผู้ประกอบการไทยหาโอกาสขยายตลาดต่างประเทศ',
      duration: '4 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาแอปมือถือ', 'ระบบข้อมูลตลาดส่งออก', 'เชื่อมต่อฐานข้อมูลผู้ประกอบการ'],
      heroImage: '/images/case-studies/ditp/cover.jpg',
      challenge: 'กรมฯ ต้องการแอปมือถือเวอร์ชันใหม่ที่ต่อยอดจากของเดิม ให้ทันสมัยและตรงกับความต้องการของผู้ส่งออกไทยในปัจจุบัน ทั้งเรื่องข้อมูลตลาด กิจกรรมและงานแสดงสินค้า โดยไม่ทำให้คนที่ใช้แอปเดิมอยู่ต้องเริ่มเรียนรู้ใหม่ทั้งหมด',
      solution: 'เราเริ่มจากศึกษาแอปเดิมที่เคยทำให้ แล้วต่อยอดด้วยเทคโนโลยีและดีไซน์ใหม่ ปรับโครงสร้างให้ดูข้อมูลตลาดส่งออกได้สะดวกขึ้น ค้นหาตามสินค้าและประเทศเป้าหมายได้ และเชื่อมกับฐานข้อมูลผู้ประกอบการ',
      overview: 'โปรเจกต์นี้ทำให้เครื่องมือดิจิทัลของภาครัฐช่วยผู้ส่งออกไทยได้ดีขึ้น เราเคยทำแอปเวอร์ชันก่อนหน้าให้กรมฯ อยู่แล้ว จึงรู้ว่าโครงสร้างเดิมมีอะไรที่ควรเก็บไว้ และตรงไหนที่ควรปรับให้คนใช้งานสบายขึ้น',
      approach: [
        { title: 'ศึกษาแนวทางเดิม', desc: 'เราศึกษาโครงสร้างและฟีเจอร์ของแอปเดิม ดูว่าส่วนไหนผู้ใช้ใช้บ่อย ส่วนไหนควรปรับ เพื่อต่อยอดโดยไม่ทิ้งของที่ยังดีอยู่' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบหน้าตาใหม่ให้ทันสมัยและใช้ง่ายขึ้นสำหรับผู้ประกอบการ จัดเมนูให้พบข้อมูลตลาดและกิจกรรมได้โดยไม่ต้องไล่หา' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราพัฒนาแอปด้วยเทคโนโลยีปัจจุบัน ให้ใช้งานได้เสถียรและพร้อมเพิ่มฟีเจอร์ในอนาคต' },
        { title: 'เชื่อมฐานข้อมูล', desc: 'เราเชื่อมฐานข้อมูลผู้ประกอบการและข้อมูลตลาดส่งออก ให้ข้อมูลในแอปตรงกับที่หน่วยงานดูแลอยู่' },
      ],
      keyFeatures: [
        { title: 'ข้อมูลตลาดส่งออกครบถ้วน', bullets: ['ข้อมูลตลาดและโอกาสส่งออกที่อัปเดตสม่ำเสมอ', 'ค้นหาข้อมูลตามประเภทสินค้าและประเทศเป้าหมาย', 'แจ้งเตือนกิจกรรมและงานแสดงสินค้า'] },
        { title: 'ช่วยผู้ประกอบการ', bullets: ['ฐานข้อมูลผู้ประกอบการที่เชื่อมถึงกัน', 'ช่องทางติดต่อหน่วยงานที่หาง่าย', 'คู่มือและเอกสารสำหรับผู้ส่งออก'] },
        { title: 'ประสบการณ์ใช้งานที่ทันสมัย', bullets: ['ดีไซน์ใหม่ใช้งานง่ายกว่าเดิม', 'ทำงานได้เสถียร', 'โครงสร้างระบบที่ต่อยอดได้ในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'DITP – Department of International Trade Promotion',
      title: 'DITP Export Promotion Mobile App',
      desc: "We designed and built a mobile app for Thailand's Department of International Trade Promotion, extending an app we had developed for them earlier. It is modernised and organised so exporters can read market information more easily and spot openings in new countries.",
      duration: '4 months',
      servicesProvided: ['UX/UI Design', 'Mobile App Development', 'Export Market Data System', 'Business Database Integration'],
      heroImage: '/images/case-studies/ditp/cover.jpg',
      challenge: "The department wanted a new version of its mobile app that keeps the earlier version's direction but suits today's Thai exporters better, in market information, events and trade fairs, without forcing current users to learn everything again from zero.",
      solution: "We began by reviewing the earlier app we had built, then extended it with current technology and a fresh design. The structure now makes export market data easier to read, lets users search by product and target country, and connects to the database of businesses.",
      overview: "The project made a public-sector digital tool more useful to Thai exporters. Because we had built the previous version for the department, we knew which parts of the existing structure were worth keeping and where users needed an easier time.",
      approach: [
        { title: 'Reviewing the Earlier App', desc: 'We studied the structure and features of the app we built before, noting which parts users rely on and which need to change, so we could extend it without discarding what already works.' },
        { title: 'UX/UI Design', desc: 'We designed a modern, easier-to-use interface for exporters, arranging menus so market data and events are reached without hunting.' },
        { title: 'Mobile App Development', desc: 'We built the app with current technology so it runs reliably and has room for new features later.' },
        { title: 'Database Integration', desc: 'We connected the business database and export market data so the information in the app matches what the department maintains.' },
      ],
      keyFeatures: [
        { title: 'Complete Export Market Data', bullets: ['Regularly updated market and export opportunity data', 'Search by product category and target country', 'Notifications for trade events and fairs'] },
        { title: 'Support for Exporters', bullets: ['Connected business database', 'Easy-to-reach department contact channels', 'Guides and documents for exporters'] },
        { title: 'Modernised Experience', bullets: ['New design, easier to use than before', 'Stable performance', 'System structure built to extend in the future'] },
      ],
    },
  },
  {
    slug: 'sra-bua',
    industryTag: 'F&B',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'F&B',
      client: 'Sra Bua by Kiin Kiin',
      title: 'เว็บไซต์ร้านอาหารไฟน์ไดนิ่ง Sra Bua by Kiin Kiin',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้ร้านอาหารไฟน์ไดนิ่งสไตล์ไทยโมเดิร์น พร้อมระบบจองโต๊ะออนไลน์ ภาพและบรรยากาศบนเว็บถูกจัดให้สื่อถึงความหรูหราและความประณีตของอาหาร สำหรับทั้งลูกค้าชาวไทยและต่างชาติ',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'ระบบจองโต๊ะออนไลน์', 'ดูแลภาพถ่ายและคอนเทนต์'],
      heroImage: '/images/case-studies/sra-bua/cover.jpg',
      challenge: 'ร้านอาหารไฟน์ไดนิ่งต้องการเว็บไซต์ที่สื่อความหรูหราและเอกลักษณ์ของอาหารไทยโมเดิร์นให้ครบ และมีช่องทางจองโต๊ะที่สะดวกสำหรับลูกค้า เพราะคนที่เลือกร้านระดับนี้มักดูภาพ อ่านแนวคิดของอาหาร แล้วค่อยตัดสินใจจอง ก่อนมาถึงร้านจริง',
      solution: 'เราออกแบบเว็บไซต์ให้ภาพและบรรยากาศของร้านเด่นที่สุด เล่าแนวคิดอาหารไทยโมเดิร์นอย่างเรียบง่าย และเชื่อมระบบจองโต๊ะออนไลน์ที่ใช้ง่ายทั้งภาษาไทยและอังกฤษ ลูกค้าต่างชาติก็จองเองได้โดยไม่ต้องรอตอบกลับ',
      overview: 'โปรเจกต์นี้ช่วยให้แบรนด์ร้านไฟน์ไดนิ่งดูทันสมัย และเข้าถึงลูกค้าทั้งในและต่างประเทศได้ดีขึ้น เว็บไซต์ทำหน้าที่เหมือนประตูบานแรกของร้าน ที่ต้องทำให้คนรู้สึกว่าน่าไปก่อนจะได้ชิมจริง',
      approach: [
        { title: 'ทำความเข้าใจแบรนด์', desc: 'เราไปดูร้านจริง เก็บบรรยากาศ สไตล์อาหาร และตัวตนของเชฟ แล้วสรุปเป็นโทนภาพและเรื่องที่อยากเล่าบนเว็บ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บให้ดูเมนูและจองโต๊ะได้ง่าย เน้นภาพบรรยากาศหรูหรา เว้นพื้นที่ให้ภาพได้หายใจ' },
        { title: 'พัฒนาและเชื่อมระบบจอง', desc: 'เราพัฒนาเว็บไซต์สองภาษา และเชื่อมระบบจองโต๊ะออนไลน์ ให้ใช้งานได้ครบทั้งบนมือถือและคอมพิวเตอร์' },
        { title: 'ดูแลภาพถ่ายคอนเทนต์', desc: 'เราช่วยวางแนวทางภาพถ่ายอาหารและบรรยากาศร้านให้ดูประณีต และเป็นสไตล์เดียวกันทุกภาพ' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ที่สื่อผ่านเว็บไซต์', bullets: ['ภาพบรรยากาศร้านและอาหารความละเอียดสูง', 'ดีไซน์หรูหรา เข้ากับภาพลักษณ์ไฟน์ไดนิ่ง', 'เรื่องราวแนวคิดอาหารไทยโมเดิร์น'] },
        { title: 'การจองโต๊ะที่ใช้งานง่าย', bullets: ['จองโต๊ะออนไลน์ได้จากเว็บไซต์โดยตรง', 'มีทั้งภาษาไทยและอังกฤษ สำหรับลูกค้าต่างชาติ', 'ใช้งานบนมือถือได้ครบ'] },
        { title: 'ความน่าเชื่อถือของแบรนด์', bullets: ['ดีไซน์ที่ดูเป็นร้านอาหารระดับพรีเมียม', 'หน้าแนะนำเชฟและแนวคิดอาหาร', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'F&B',
      client: 'Sra Bua by Kiin Kiin',
      title: 'Sra Bua by Kiin Kiin — Fine-Dining Restaurant Website',
      desc: "We designed and built a website for a modern Thai fine-dining restaurant, complete with an online table-reservation system. Photography and layout are arranged to convey the restaurant's luxury and the care that goes into the food, for both Thai and international guests.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Online Reservation System', 'Photography & Content Direction'],
      heroImage: '/images/case-studies/sra-bua/cover.jpg',
      challenge: "The restaurant needed a website that fully captured its luxurious atmosphere and its modern Thai identity, with a reservation flow that is convenient for guests. People choosing a place at this level usually look at the photographs, read about the concept, and only then decide to book.",
      solution: "We designed the site so the restaurant's imagery and atmosphere come first, explained the modern Thai concept in a simple way, and connected an easy online reservation system in Thai and English. International guests can book on their own without waiting for a reply.",
      overview: "The project modernised the restaurant's brand communication and helped it reach both local and international guests. The website works as the first door into the restaurant, and it has to make people want to visit before they have tasted anything.",
      approach: [
        { title: 'Brand Immersion', desc: "We visited the restaurant, took in the ambience, the style of cooking and the chef's story, and distilled it into a visual tone and the stories to tell on the site." },
        { title: 'UX/UI Design', desc: 'We structured the pages so the menu and reservations are easy to reach, with the atmosphere in front and enough space around each image to let it breathe.' },
        { title: 'Development & Booking Integration', desc: 'We built a bilingual website and connected it to an online table-reservation flow that works fully on both mobile and desktop.' },
        { title: 'Photography & Content Direction', desc: 'We directed photography of the food and the room so it reads as refined and keeps a consistent style across every image.' },
      ],
      keyFeatures: [
        { title: 'Brand Experience Online', bullets: ['High-resolution photography of the food and ambience', 'Luxury design language matching fine dining', "The story behind the restaurant's modern Thai concept"] },
        { title: 'Effortless Reservations', bullets: ['Online table reservation reachable directly from the website', 'Bilingual for international guests', 'Fully responsive on mobile'] },
        { title: 'Brand Credibility', bullets: ['Design that reads as a premium dining destination', 'A page on the chef and culinary concept', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'world-surprise-travel',
    industryTag: 'Travel & Tourism',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Travel & Tourism',
      client: 'World Surprise Travel',
      title: 'เว็บไซต์ แบรนด์ และ AI CRM ให้บริษัททัวร์ World Surprise Travel',
      desc: 'เราออกแบบแบรนด์ใหม่ พัฒนาเว็บไซต์ และสร้างระบบ AI CRM ให้บริษัททัวร์ World Surprise Travel แบรนด์จึงดูน่าเชื่อถือขึ้น ลูกค้าดูและเทียบแพ็กเกจทัวร์ได้ง่าย และทีมขายติดตามลูกค้าแต่ละรายได้เป็นระบบ',
      duration: '4 เดือน',
      servicesProvided: ['ออกแบบแบรนด์', 'ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'พัฒนา AI CRM'],
      heroImage: '/images/case-studies/world-surprise-travel/cover.jpg',
      challenge: 'บริษัททัวร์มีแพ็กเกจท่องเที่ยวหลากหลายและมีลูกค้าเพิ่มขึ้นเรื่อย ๆ แต่ยังไม่มีระบบจัดการลูกค้า ใครสอบถามอะไรไว้ ใครเคยสนใจทริปไหน ต้องอาศัยความจำของทีมขาย และแบรนด์เองก็ยังดูไม่น่าเชื่อถือเท่าที่ควรสำหรับคนที่จะจ่ายเงินจองทริป',
      solution: 'เราทำแบรนด์ใหม่ให้ทันสมัยและน่าเชื่อถือ พัฒนาเว็บไซต์ที่นำเสนอแพ็กเกจทัวร์ให้น่าสนใจและเปรียบเทียบง่าย แล้วสร้างระบบ AI CRM ที่ช่วยติดตามลูกค้า และแนะนำแพ็กเกจที่น่าจะตรงกับความสนใจของลูกค้าแต่ละคน',
      overview: 'โปรเจกต์นี้ทำตั้งแต่อัตลักษณ์แบรนด์ไปจนถึงเครื่องมือดิจิทัลที่ช่วยให้ทีมขายทัวร์ทำงานได้ดีขึ้น ทั้งหน้าบ้านที่ลูกค้าเห็นและหลังบ้านที่ทีมใช้ ทุกส่วนจึงใช้โทนและภาษาเดียวกัน',
      approach: [
        { title: 'ทำแบรนด์ใหม่', desc: 'เราออกแบบโลโก้ โทนสี และแนวทางภาพลักษณ์ ให้ดูน่าเชื่อถือแต่ยังสนุกแบบการเดินทาง แล้วทำเป็นคู่มือให้ทีมใช้ต่อได้' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดเว็บไซต์ให้ค้นหาและเปรียบเทียบแพ็กเกจทัวร์ได้ง่าย ดูราคาและรายละเอียดทริปได้โดยไม่ต้องกดหลายรอบ' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่โหลดเร็วและแสดงภาพทริปให้น่าสนใจ ใช้งานได้ดีบนมือถือซึ่งเป็นเครื่องที่คนใช้เลือกทัวร์บ่อยที่สุด' },
        { title: 'พัฒนา AI CRM', desc: 'เราสร้างระบบ AI ที่ติดตามพฤติกรรมลูกค้า และแนะนำแพ็กเกจทัวร์ที่ตรงกับความสนใจ พร้อมแดชบอร์ดให้ทีมขายเห็นภาพรวม' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ที่น่าเชื่อถือ', bullets: ['อัตลักษณ์แบรนด์ใหม่ทันสมัย', 'โทนภาพที่ให้ความรู้สึกผจญภัยและสนุก', 'ใช้ได้เหมือนกันทั้งเว็บไซต์และสื่อการตลาด'] },
        { title: 'แสดงแพ็กเกจทัวร์ชัดเจน', bullets: ['แกลเลอรีภาพทริปความละเอียดสูง', 'เปรียบเทียบแพ็กเกจและราคาได้สะดวก', 'ใช้งานบนมือถือได้ครบ'] },
        { title: 'AI CRM ดูแลลูกค้า', bullets: ['ติดตามสถานะลูกค้าแต่ละรายอัตโนมัติ', 'แนะนำแพ็กเกจทัวร์ตามความสนใจด้วย AI', 'แดชบอร์ดสรุปยอดขายและลูกค้าแบบเรียลไทม์'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Travel & Tourism',
      client: 'World Surprise Travel',
      title: 'World Surprise Travel — Website, Branding & AI CRM',
      desc: "We created a new brand identity, built the website and developed an AI-powered CRM for the tour company World Surprise Travel. The brand now looks more trustworthy, customers can browse and compare tour packages with ease, and the sales team can follow each customer in a proper system.",
      duration: '4 months',
      servicesProvided: ['Brand Identity Design', 'UX/UI Design', 'Web Development', 'AI CRM Development'],
      heroImage: '/images/case-studies/world-surprise-travel/cover.jpg',
      challenge: "The company had a wide range of travel packages and a growing customer base, but no real system for managing customers. Who had asked about what, and who had shown interest in which trip, lived in the sales team's memory. The brand also did not yet look trustworthy enough for someone about to pay for a holiday.",
      solution: "We gave the company a modern, credible brand, built a website that presents tour packages attractively and makes them easy to compare, and developed an AI CRM that tracks customers and suggests the packages likely to match each person's interests.",
      overview: "The project ran from brand identity through to the digital tools that help the tour sales team work better, covering both what customers see and what the team uses behind the scenes, with one tone and one visual language across all of it.",
      approach: [
        { title: 'Brand Identity', desc: 'We designed a logo, colour palette and visual direction that feel trustworthy yet playful, as travel should, and packaged it as guidelines the team can keep using.' },
        { title: 'UX/UI Design', desc: 'We structured the website so packages are easy to browse and compare, with prices and trip details visible without extra clicks.' },
        { title: 'Web Development', desc: 'We built a fast website that shows trip photography at its best and works well on mobile, where many people choose their tours.' },
        { title: 'AI CRM Development', desc: 'We built an AI system that tracks customer behaviour and recommends matching tour packages, plus a dashboard that gives the sales team the overall picture.' },
      ],
      keyFeatures: [
        { title: 'A Trustworthy Brand', bullets: ['New, modern brand identity', 'Visual tone that captures adventure and fun', 'Applied consistently across the website and marketing'] },
        { title: 'Clear Package Presentation', bullets: ['High-resolution trip photo galleries', 'Easy package and price comparison', 'Fully responsive on mobile'] },
        { title: 'AI-Powered CRM', bullets: ["Automatic tracking of each customer's status", 'AI-recommended packages based on interest', 'Real-time sales and customer dashboard'] },
      ],
    },
  },
  {
    slug: 'awii-house',
    industryTag: 'Construction & Real Estate',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Construction & Real Estate',
      client: 'Awii House',
      title: 'เว็บไซต์และระบบ CRM ให้บริษัทรับสร้างบ้าน Awii House',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ให้ Awii House บริษัทรับสร้างบ้าน พร้อมระบบ CRM ดูแลลูกค้าตั้งแต่เริ่มสนใจแบบบ้านจนถึงปิดการขาย ทีมขายจึงรู้ว่าลูกค้าแต่ละรายอยู่ขั้นไหน และควรติดตามอะไรต่อ',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'พัฒนาระบบ CRM', 'แกลเลอรีแบบบ้านและผลงาน'],
      heroImage: '/images/case-studies/awii-house/cover.jpg',
      challenge: 'บริษัทรับสร้างบ้านมีแบบบ้านและผลงานมากมาย แต่ขาดเว็บไซต์ที่นำเสนอได้น่าสนใจ และไม่มีระบบติดตามลูกค้าที่มาปรึกษาเรื่องแบบบ้าน การสร้างบ้านเป็นการตัดสินใจที่ใช้เวลานาน ถ้าไม่มีใครตามต่ออย่างสม่ำเสมอ ลูกค้าที่สนใจก็อาจเงียบหายไปได้ง่าย',
      solution: 'เราพัฒนาเว็บไซต์ที่แสดงแบบบ้านและผลงานอย่างเป็นระเบียบ ให้ลูกค้าเลือกดูตามสไตล์และขนาดได้ แล้วเชื่อมระบบ CRM ที่ช่วยติดตามลูกค้าตั้งแต่ขอคำปรึกษาจนถึงเซ็นสัญญา พร้อมบันทึกประวัติการติดต่อไว้ในที่เดียว',
      overview: 'โปรเจกต์นี้ให้บริษัทรับสร้างบ้านมีเครื่องมือดิจิทัลที่ใช้ได้ตั้งแต่โชว์ผลงานไปจนถึงดูแลลูกค้า ฝั่งหน้าเว็บช่วยให้คนเห็นฝีมือของบริษัทชัดขึ้น ส่วนฝั่งหลังบ้านช่วยให้ทีมขายไม่ปล่อยให้ลูกค้าที่สนใจหลุดไป',
      approach: [
        { title: 'ทำความเข้าใจธุรกิจ', desc: 'เราเก็บข้อมูลแบบบ้าน ขั้นตอนการขาย และพฤติกรรมของลูกค้าที่สนใจสร้างบ้าน ตั้งแต่ตอนหาแบบจนถึงตอนตัดสินใจเซ็นสัญญา' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดเว็บไซต์ให้ค้นหาและเปรียบเทียบแบบบ้านและผลงานได้ง่าย พร้อมวางปุ่มขอคำปรึกษาไว้ในจุดที่เห็นชัด' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่แสดงภาพแบบบ้านและผลงานจริงให้สวยงาม โหลดเร็วแม้ภาพจะมาก' },
        { title: 'พัฒนาระบบ CRM', desc: 'เราเชื่อมระบบ CRM ติดตามสถานะลูกค้าตั้งแต่ขอคำปรึกษาจนถึงปิดการขาย ให้ทีมเห็นว่าใครรอการติดต่อกลับอยู่' },
      ],
      keyFeatures: [
        { title: 'แสดงแบบบ้านครบ', bullets: ['แกลเลอรีแบบบ้านและผลงานจริงความละเอียดสูง', 'แยกหมวดหมู่แบบบ้านตามสไตล์และขนาด', 'ฟอร์มขอคำปรึกษาที่หาง่าย'] },
        { title: 'ระบบ CRM ดูแลลูกค้า', bullets: ['ติดตามสถานะลูกค้าตั้งแต่สนใจจนถึงปิดการขาย', 'บันทึกประวัติการติดต่อและความต้องการลูกค้า', 'แดชบอร์ดสรุปยอดขายสำหรับผู้บริหาร'] },
        { title: 'ความน่าเชื่อถือของแบรนด์', bullets: ['ดีไซน์ที่ดูเป็นมืออาชีพ เหมาะกับธุรกิจรับสร้างบ้าน', 'หน้าผลงานบ้านที่สร้างจริงพร้อมรีวิวลูกค้า', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Construction & Real Estate',
      client: 'Awii House',
      title: 'Awii House — Website with CRM for a Home Builder',
      desc: "We designed and built a website for Awii House, a home-building company, together with a CRM that follows each customer from the first look at a house design through to closing the sale. The sales team can see which stage every lead is at and what to follow up next.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'CRM Development', 'House Design & Portfolio Gallery'],
      heroImage: '/images/case-studies/awii-house/cover.jpg',
      challenge: "The builder had many house designs and finished projects, but no website that presented them well and no system for tracking people who came to discuss a design. Building a home is a slow decision, and without steady follow-up an interested customer can easily go quiet.",
      solution: "We built a website that presents designs and portfolio work in an orderly way, letting visitors browse by style and size, and linked it to a CRM that tracks each customer from the first consultation request to a signed contract, with contact history kept in one place.",
      overview: "The project gave the home builder a digital toolkit that reaches from showing off its work to looking after customers. The public side makes the company's craft easier to see, while the internal side helps the sales team keep interested customers from slipping away.",
      approach: [
        { title: 'Business Immersion', desc: "We gathered the company's house designs, its sales process and how customers behave when they want to build, from the moment they start looking at designs to the day they decide to sign." },
        { title: 'UX/UI Design', desc: 'We laid out the site so house designs and portfolio work are easy to browse and compare, with the consultation request placed where it cannot be missed.' },
        { title: 'Web Development', desc: 'We built a website that shows house designs and real projects beautifully and still loads quickly with a lot of imagery.' },
        { title: 'CRM Development', desc: 'We connected a CRM that tracks customer status from consultation through to closed sale, so the team can see who is still waiting for a call back.' },
      ],
      keyFeatures: [
        { title: 'Complete House Design Showcase', bullets: ['High-resolution gallery of designs and real projects', 'Designs organised by style and size', 'Easy-to-reach consultation request form'] },
        { title: 'CRM for Customer Management', bullets: ['Tracks customer status from interest to closed sale', 'Logs contact history and customer requirements', 'Sales dashboard for management'] },
        { title: 'Brand Credibility', bullets: ['Professional design suited to the home-building business', 'A portfolio page of completed homes with customer reviews', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'canapaya-residences',
    industryTag: 'Real Estate',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Real Estate',
      client: 'Canapaya Residences',
      title: 'เว็บไซต์ แบรนด์ CI และ CRM ให้โครงการอสังหาริมทรัพย์ Canapaya Residences',
      desc: 'เราออกแบบอัตลักษณ์แบรนด์ (Brand CI) พัฒนาเว็บไซต์ และสร้างระบบ CRM เฉพาะทางอสังหาริมทรัพย์ ให้โครงการที่พักอาศัยริมแม่น้ำ Canapaya Residences โดยสื่อความหรูหราและวิวแม่น้ำบนเว็บ และให้ทีมขายติดตามผู้สนใจจองยูนิตได้เป็นระบบ',
      duration: '5 เดือน',
      servicesProvided: ['ออกแบบ Brand CI', 'ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'พัฒนา CRM อสังหาริมทรัพย์'],
      heroImage: '/images/case-studies/canapaya-residences/cover.jpg',
      challenge: 'โครงการอสังหาริมทรัพย์ระดับพรีเมียมต้องการสื่อถึงความหรูหราและวิวแม่น้ำซึ่งเป็นจุดขายหลัก พร้อมระบบดูแลลูกค้าที่สนใจจองยูนิตอย่างเป็นระเบียบ เพราะกว่าลูกค้าจะตัดสินใจซื้อต้องผ่านหลายขั้น ตั้งแต่ดูรูป นัดดูห้อง จนถึงโอน และทีมขายต้องรู้ว่าแต่ละคนอยู่ตรงไหน',
      solution: 'เราทำอัตลักษณ์แบรนด์ให้ดูหรูหราแบบริมแม่น้ำ พัฒนาเว็บไซต์ที่แสดงยูนิตและสิ่งอำนวยความสะดวกได้อย่างน่าประทับใจ ผังโครงการกดดูได้ แล้วเพิ่มระบบ CRM เฉพาะทางอสังหาริมทรัพย์ ติดตามลูกค้าตั้งแต่นัดดูห้องจนถึงโอนกรรมสิทธิ์',
      overview: 'โปรเจกต์นี้ทำตั้งแต่แบรนด์ไปจนถึงเครื่องมือดิจิทัลที่ช่วยให้ทีมขายอสังหาริมทรัพย์ปิดการขายได้ดีขึ้น ทั้งโลโก้ สี ภาพถ่าย เว็บไซต์ และ CRM ถูกออกแบบให้ไปทางเดียวกัน เพื่อให้ลูกค้ารู้สึกถึงโครงการเดียวกันไม่ว่าจะพบที่ช่องทางไหน',
      approach: [
        { title: 'ทำ Brand CI', desc: 'เราออกแบบโลโก้ โทนสี และแนวทางภาพลักษณ์ ให้สื่อถึงความหรูหราและวิวแม่น้ำ พร้อมเขียนแนวทางการใช้งานให้ทีมการตลาดนำไปใช้ต่อ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดเว็บไซต์ให้ดูยูนิตและสิ่งอำนวยความสะดวกได้ง่ายและน่าประทับใจ โดยให้ภาพโครงการนำสายตาไปสู่ข้อมูลยูนิต' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่แสดงภาพโครงการและวิวแม่น้ำให้สวยงาม ใช้ได้ดีทั้งบนคอมพิวเตอร์และมือถือ' },
        { title: 'พัฒนา CRM อสังหาริมทรัพย์', desc: 'เราเชื่อมระบบ CRM ติดตามลูกค้าตั้งแต่นัดดูห้องจนถึงโอนกรรมสิทธิ์ พร้อมจัดการการจองยูนิตและนัดเข้าชมในที่เดียว' },
      ],
      keyFeatures: [
        { title: 'แบรนด์ระดับพรีเมียม', bullets: ['อัตลักษณ์แบรนด์หรูหราที่สื่อถึงวิวแม่น้ำ', 'ภาพถ่ายโครงการและยูนิตความละเอียดสูง', 'ใช้ได้เหมือนกันทั้งเว็บไซต์และสื่อการตลาด'] },
        { title: 'แสดงโครงการให้น่าประทับใจ', bullets: ['ผังโครงการและยูนิตที่กดดูได้', 'ข้อมูลสิ่งอำนวยความสะดวกครบ', 'ใช้งานบนมือถือได้ครบ'] },
        { title: 'CRM เฉพาะทางอสังหาริมทรัพย์', bullets: ['ติดตามสถานะลูกค้าตั้งแต่นัดดูห้องจนถึงโอนกรรมสิทธิ์', 'จัดการการจองยูนิตและนัดเข้าชม', 'แดชบอร์ดสรุปยอดขายและสถานะยูนิตแบบเรียลไทม์'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Real Estate',
      client: 'Canapaya Residences',
      title: 'Canapaya Residences — Website, Brand CI & Real Estate CRM',
      desc: "We designed the brand identity, built the website and developed a CRM made for property sales for Canapaya Residences, a riverside residential project. The luxury and the river view carry the site, and the sales team can follow every buyer who is interested in reserving a unit.",
      duration: '5 months',
      servicesProvided: ['Brand CI Design', 'UX/UI Design', 'Web Development', 'Real Estate CRM Development'],
      heroImage: '/images/case-studies/canapaya-residences/cover.jpg',
      challenge: "A premium residential project had to communicate its luxury positioning and its main selling point, the river view, while keeping order among customers interested in reserving a unit. A purchase passes through many stages, from browsing photos to viewing a room to ownership transfer, and the sales team needs to know where each person stands.",
      solution: "We built a brand identity that reads as riverside luxury, a website that presents units and amenities impressively with tappable project and unit plans, and a CRM made for property sales that tracks customers from viewing appointment through to ownership transfer.",
      overview: "The project spanned brand identity through to the digital tools that help a real-estate sales team close more effectively. Logo, colour, photography, website and CRM were designed to move in the same direction, so buyers feel they are dealing with one project on every channel.",
      approach: [
        { title: 'Brand CI', desc: 'We designed a logo, colour palette and visual direction that reads as luxury and riverside, and wrote usage guidelines the marketing team can pick up and apply.' },
        { title: 'UX/UI Design', desc: 'We structured the site so units and amenities are impressive and easy to reach, letting project photography lead the eye towards unit details.' },
        { title: 'Web Development', desc: 'We built a website that presents the project and the river views beautifully and works well on both desktop and mobile.' },
        { title: 'Real Estate CRM Development', desc: 'We connected a CRM that tracks customers from unit viewing to ownership transfer and manages unit reservations and viewing appointments in one place.' },
      ],
      keyFeatures: [
        { title: 'Premium Brand', bullets: ['Luxury brand identity capturing the river view', 'High-resolution photography of the project and units', 'Applied consistently across the website and marketing'] },
        { title: 'Impressive Project Presentation', bullets: ['Interactive project and unit floor plans', 'Complete amenity information', 'Fully responsive on mobile'] },
        { title: 'Dedicated Real Estate CRM', bullets: ['Tracks customer status from viewing to ownership transfer', 'Manages unit bookings and viewing appointments', 'Real-time sales and unit-status dashboard'] },
      ],
    },
  },
  {
    slug: 'rfs',
    industryTag: 'Telecommunications',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Telecommunications',
      client: 'RFS',
      title: 'เว็บไซต์และ AI CRM ให้ RFS ผู้ให้บริการโครงสร้างพื้นฐานโทรคมนาคมระดับโลก',
      desc: 'เราออกแบบและพัฒนาเว็บไซต์ พร้อมระบบ AI CRM ให้ RFS ผู้ให้บริการโครงสร้างพื้นฐานโทรคมนาคมและโซลูชันสมาร์ทซิตี้ระดับโลก เว็บไซต์อธิบายโซลูชันให้ลูกค้าองค์กรเข้าใจง่ายขึ้น ส่วน CRM ช่วยทีมขายติดตามและดูแลความสัมพันธ์กับลูกค้า B2B',
      duration: '4 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'พัฒนา AI CRM', 'จัดคอนเทนต์โซลูชัน'],
      heroImage: '/images/case-studies/rfs/cover.jpg',
      challenge: 'RFS มีโซลูชันด้านโครงสร้างพื้นฐานโทรคมนาคมและสมาร์ทซิตี้หลายอย่าง แต่เว็บไซต์เดิมอธิบายได้ไม่ชัด คนที่เข้ามาดูจึงยากที่จะเห็นว่าโซลูชันไหนเหมาะกับงานของตัวเอง และฝั่งทีมขายก็ยังไม่มีระบบดูแลลูกค้าองค์กรที่เป็นระเบียบ',
      solution: 'เราออกแบบเว็บไซต์ใหม่ให้อธิบายโซลูชันได้ชัดและน่าเชื่อถือ แยกตามการใช้งาน พร้อมกรณีศึกษา แล้วพัฒนาระบบ AI CRM ที่ช่วยติดตามโอกาสการขายและดูแลความสัมพันธ์กับลูกค้าองค์กรแบบ B2B',
      overview: 'โปรเจกต์นี้ช่วยให้แบรนด์เทคโนโลยีระดับสากลเข้าถึงลูกค้าองค์กรได้ดีขึ้น พร้อมเครื่องมือ AI ที่ช่วยทีมขายทำงาน ลูกค้ากลุ่มนี้มักใช้เวลาตัดสินใจนาน และมีหลายคนเกี่ยวข้อง เว็บไซต์กับ CRM จึงต้องช่วยกันให้ข้อมูลตรงและต่อเนื่อง',
      approach: [
        { title: 'ทำความเข้าใจธุรกิจ', desc: 'เราศึกษาโซลูชันโครงสร้างพื้นฐานโทรคมนาคมและกลุ่มลูกค้าองค์กร เพื่อรู้ว่าผู้ซื้อแต่ละฝ่ายอยากรู้อะไรก่อนติดต่อ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดเว็บไซต์ให้ลูกค้า B2B ดูโซลูชันและกรณีศึกษาได้ง่าย และเข้าถึงข้อมูลทางเทคนิคโดยไม่ต้องเริ่มจากหน้าแรกใหม่ทุกครั้ง' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่ดูเป็นมืออาชีพและน่าเชื่อถือสำหรับลูกค้าองค์กร โหลดเร็วและอ่านง่าย' },
        { title: 'พัฒนา AI CRM', desc: 'เราสร้างระบบ AI ที่ช่วยติดตามโอกาสการขาย จัดลำดับความสำคัญของลูกค้า และสรุปสถานะการขายให้ทีมเห็นภาพรวม' },
      ],
      keyFeatures: [
        { title: 'แสดงโซลูชันชัดเจน', bullets: ['แยกหมวดโซลูชันตามประเภทการใช้งาน', 'กรณีศึกษาและผลงานที่ผ่านมา', 'ข้อมูลทางเทคนิคที่เข้าใจง่ายสำหรับลูกค้าองค์กร'] },
        { title: 'AI CRM ดูแลลูกค้าองค์กร', bullets: ['ติดตามโอกาสการขาย B2B อัตโนมัติ', 'AI วิเคราะห์และจัดลำดับความสำคัญของลูกค้า', 'แดชบอร์ดสรุปสถานะการขายแบบเรียลไทม์'] },
        { title: 'ความน่าเชื่อถือระดับสากล', bullets: ['ดีไซน์ที่ดูเป็นผู้นำด้านเทคโนโลยี', 'ข้อมูลติดต่อฝ่ายขายที่เข้าถึงง่าย', 'โครงสร้างเว็บไซต์ที่เหมาะกับการทำ SEO ต่อในระยะยาว'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Telecommunications',
      client: 'RFS',
      title: 'RFS — Website with AI CRM for a Global Telecom Infrastructure Provider',
      desc: "We designed and built a website with an AI-powered CRM for RFS, a global provider of telecom infrastructure and smart-city solutions. The site explains each solution clearly to enterprise buyers, while the CRM helps the sales team follow up and look after B2B relationships.",
      duration: '4 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'AI CRM Development', 'Solution Content Organization'],
      heroImage: '/images/case-studies/rfs/cover.jpg',
      challenge: "RFS offers a range of telecom infrastructure and smart-city solutions, but its old website explained them poorly. A visitor could hardly tell which solution fitted their own project, and the sales side had no orderly system for managing enterprise customers.",
      solution: "We redesigned the website to describe each solution clearly and credibly, organised by use case with supporting case studies, and built an AI CRM that tracks sales opportunities and manages B2B enterprise relationships.",
      overview: "The project helped a global technology brand reach enterprise customers more effectively, with AI tools that support the sales team. Buyers in this field take a long time to decide and involve several people, so the website and the CRM have to work together to keep information accurate and continuous.",
      approach: [
        { title: 'Business Immersion', desc: 'We studied the telecom infrastructure solutions and the target enterprise customers, to learn what each person on a buying committee wants to know before getting in touch.' },
        { title: 'UX/UI Design', desc: 'We structured the site so solutions and case studies are easy for B2B visitors to reach, and technical detail can be opened without starting again from the home page.' },
        { title: 'Web Development', desc: 'We built a professional, credible website for enterprise customers that loads fast and reads clearly.' },
        { title: 'AI CRM Development', desc: 'We built an AI system that tracks sales opportunities, prioritises customers and summarises sales status so the team sees the overall picture.' },
      ],
      keyFeatures: [
        { title: 'Clear Solution Presentation', bullets: ['Solutions organised by use case', 'Case studies and past project work', 'Technical information made easy for enterprise customers to understand'] },
        { title: 'AI CRM for Enterprise Customers', bullets: ['Automatic tracking of B2B sales opportunities', 'AI-driven customer analysis and prioritisation', 'Real-time sales status dashboard'] },
        { title: 'Global Credibility', bullets: ['Design that reads as a technology leader', 'Easy-to-reach sales contact information', 'Site structure built with long-term SEO in mind'] },
      ],
    },
  },
  {
    slug: 'excise-department',
    industryTag: 'Government & Public Sector',
    result: 'แอปมือถือใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'กรมสรรพสามิต',
      title: 'แอปมือถือตรวจสอบภาษีสรรพสามิต เชื่อมข้อมูลระหว่างหน่วยงาน',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้กรมสรรพสามิต ให้เจ้าหน้าที่ตรวจสอบและยืนยันการชำระภาษีสรรพสามิตได้จากหน้างาน พร้อมเชื่อมข้อมูลกับหน่วยงานที่เกี่ยวข้อง จึงเช็กได้เร็วขึ้นและพลาดน้อยลง',
      duration: '5 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาแอปมือถือ', 'เชื่อมข้อมูลระหว่างหน่วยงาน', 'ระบบตรวจสอบและยืนยันภาษี'],
      heroImage: '/images/case-studies/excise-department/cover.jpg',
      challenge: 'เจ้าหน้าที่ภาคสนามต้องตรวจสอบการชำระภาษีสรรพสามิตของสินค้าหลายประเภท แต่ขั้นตอนเดิมต้องเช็กข้อมูลจากหลายหน่วยงานแยกกัน ใช้เวลานานและพลาดง่าย โดยเฉพาะเมื่อต้องตรวจหลายรายการในวันเดียว และอยู่ในที่ที่สัญญาณไม่ดี',
      solution: 'เราพัฒนาแอปมือถือให้เจ้าหน้าที่ตรวจสอบและยืนยันการชำระภาษีได้จากหน้างานโดยตรง สแกนรหัสสินค้าแล้วดูสถานะได้ทันที และเชื่อมฐานข้อมูลจากหน่วยงานที่เกี่ยวข้องมาแสดงในที่เดียว ไม่ต้องสลับเช็กหลายระบบ',
      overview: 'โปรเจกต์นี้ช่วยให้เจ้าหน้าที่รัฐตรวจสอบภาษีได้เร็วขึ้น และลดขั้นตอนกับข้อมูลที่ซ้ำซ้อน เราออกแบบแอปจากมุมของคนที่ยืนอยู่หน้างานจริง คือมือถือเครื่องเดียว เวลาจำกัด และต้องได้คำตอบที่เชื่อถือได้',
      approach: [
        { title: 'ทำความเข้าใจกระบวนการ', desc: 'เราเก็บข้อมูลขั้นตอนการตรวจสอบภาษีและหน่วยงานที่เกี่ยวข้อง ดูว่าเจ้าหน้าที่ต้องเปิดข้อมูลอะไรบ้างในแต่ละครั้งที่ตรวจ' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบแอปให้เจ้าหน้าที่ใช้สะดวกแม้อยู่หน้างาน ปุ่มใหญ่ อ่านผลได้ทันที และใช้มือเดียวได้' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราพัฒนาแอปที่เสถียรและเร็ว สำหรับตรวจสอบหน้างาน รวมถึงให้ใช้ต่อได้เมื่อสัญญาณอินเทอร์เน็ตไม่นิ่ง' },
        { title: 'เชื่อมต่อข้อมูลหน่วยงาน', desc: 'เราเชื่อมฐานข้อมูลจากหน่วยงานที่เกี่ยวข้องมาแสดงรวมในแอปเดียว ให้ข้อมูลอัปเดตตรงกันทุกจุด' },
      ],
      keyFeatures: [
        { title: 'ตรวจสอบภาษีได้รวดเร็ว', bullets: ['ค้นหาและเช็กสถานะการชำระภาษีแบบเรียลไทม์', 'สแกนรหัสสินค้าเพื่อตรวจสอบได้ทันที', 'บันทึกผลตรวจพร้อมภาพถ่ายเป็นหลักฐาน'] },
        { title: 'เชื่อมข้อมูลระหว่างหน่วยงาน', bullets: ['รวมข้อมูลจากหน่วยงานที่เกี่ยวข้องไว้ในที่เดียว', 'อัปเดตสถานะข้อมูลแบบเรียลไทม์', 'ไม่ต้องเช็กข้อมูลซ้ำในหลายระบบ'] },
        { title: 'รองรับการทำงานภาคสนาม', bullets: ['ใช้งานได้แม้สัญญาณอินเทอร์เน็ตไม่เสถียร', 'ออกแบบให้เจ้าหน้าที่ภาคสนามใช้ง่าย', 'รายงานสรุปผลสำหรับผู้บริหาร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'Excise Department',
      title: 'Excise Tax Inspection App with Cross-Agency Data Integration',
      desc: "We designed and built a mobile app for Thailand's Excise Department so field officers can verify excise tax payments on the spot. It draws on data from related government agencies, which makes each check quicker and less error-prone.",
      duration: '5 months',
      servicesProvided: ['UX/UI Design', 'Mobile App Development', 'Cross-Agency Data Integration', 'Tax Verification System'],
      heroImage: '/images/case-studies/excise-department/cover.jpg',
      challenge: "Field officers have to verify excise tax payments across many product categories, but the old process meant looking up data from several agencies separately. It was slow and easy to get wrong, especially with many items to check in a day and weak signal at some sites.",
      solution: "We built a mobile app that lets officers verify and confirm tax payments directly on-site. They scan a product code and see the status at once, and data from the related agencies appears in one place, so nobody has to switch between systems.",
      overview: "The project made tax inspection in the public sector faster and removed duplicated steps and lookups. We designed the app from the point of view of the person standing at the inspection site: one phone, limited time, and a need for an answer they can trust.",
      approach: [
        { title: 'Process Immersion', desc: 'We gathered the tax verification steps and the agencies involved, and looked at what information an officer has to open each time they run a check.' },
        { title: 'UX/UI Design', desc: 'We designed the app to be comfortable for officers even in the field, with large controls, results readable at a glance and one-handed use.' },
        { title: 'Mobile App Development', desc: 'We built a stable, fast app for on-site verification, which keeps working when the internet connection is patchy.' },
        { title: 'Cross-Agency Data Integration', desc: 'We connected databases from the related agencies and brought the results into one app so data stays consistent everywhere.' },
      ],
      keyFeatures: [
        { title: 'Fast Tax Verification', bullets: ['Real-time search and status check of tax payments', 'Scan product codes for instant verification', 'Logs inspection results with photo evidence'] },
        { title: 'Cross-Agency Data Integration', bullets: ['Combines data from related agencies in one place', 'Real-time data status updates', 'Reduces duplicate lookups across multiple systems'] },
        { title: 'Built for Fieldwork', bullets: ['Works even with unstable internet connectivity', 'Designed to be easy for field officers to use', 'Summary reporting system for management'] },
      ],
    },
  },
  {
    slug: 'itagc',
    industryTag: 'Government & Public Sector',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'ITAGC (Integrity and Transparency Assessment of Government Contractors)',
      title: 'เว็บไซต์ตรวจสอบความโปร่งใสของผู้รับเหมาภาครัฐ ITAGC',
      desc: 'เราออกแบบ UX/UI ก่อน แล้วค่อยพัฒนาเว็บไซต์ให้ ITAGC หน่วยงานประเมินความซื่อตรงและความโปร่งใสของผู้รับเหมาภาครัฐ เพื่ออธิบายระบบตรวจสอบธุรกิจที่ทุจริตหรือไม่โปร่งใสให้ชัดเจนและน่าเชื่อถือ',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'ระบบตรวจสอบและประเมินผล', 'ดูแลเนื้อหาและความน่าเชื่อถือ'],
      heroImage: '/images/case-studies/itagc/cover.jpg',
      challenge: 'ITAGC ต้องการเว็บไซต์ที่อธิบายภารกิจตรวจสอบความโปร่งใสของผู้รับเหมาภาครัฐได้น่าเชื่อถือ ชัดเจน และใช้ง่ายสำหรับทั้งเจ้าหน้าที่และหน่วยงานที่เกี่ยวข้อง งานแบบนี้มีเรื่องละเอียดอ่อน ถ้าเนื้อหาไม่ชัดหรือหน้าตาดูไม่น่าไว้ใจ คนก็จะไม่เชื่อถือระบบทั้งระบบ',
      solution: 'เราเริ่มจากออกแบบ UX/UI เพื่อจัดโครงสร้างข้อมูลและวิธีใช้งานให้ชัดก่อน ให้ทุกฝ่ายตกลงกันได้ตั้งแต่ยังเป็นแบบ แล้วจึงพัฒนาเว็บไซต์ให้เข้ากับภาพลักษณ์ของหน่วยงานตรวจสอบภาครัฐ',
      overview: 'โปรเจกต์นี้ให้ ITAGC มีเครื่องมือดิจิทัลที่น่าเชื่อถือ ไว้อธิบายขั้นตอนประเมินความซื่อตรงและความโปร่งใสของผู้รับเหมาภาครัฐ เราแยกงานออกแบบกับงานพัฒนาออกจากกันอย่างชัดเจน เพื่อลดการแก้งานกลางทางและให้เนื้อหาถูกต้องก่อนขึ้นระบบ',
      approach: [
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดโครงสร้างข้อมูลและออกแบบการใช้งานก่อนเริ่มพัฒนา เพื่อให้ภารกิจของหน่วยงานอธิบายได้ชัด และผู้เกี่ยวข้องดูแบบแล้วให้ความเห็นได้เร็ว' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ตามดีไซน์ที่ตกลงกันไว้ ให้มั่นคงและเข้ากับภาพลักษณ์หน่วยงานตรวจสอบ' },
        { title: 'ระบบตรวจสอบและประเมินผล', desc: 'เราจัดเนื้อหาและข้อมูลขั้นตอนตรวจสอบธุรกิจที่ทุจริตให้เข้าใจง่าย เรียงเป็นขั้นตอนที่ผู้อ่านตามได้โดยไม่ต้องมีพื้นฐานกฎหมาย' },
        { title: 'ตรวจสอบความน่าเชื่อถือ', desc: 'เราทดสอบและปรับเนื้อหา คำเรียก และหน้าตา ให้สื่อถึงความน่าเชื่อถือและความโปร่งใสของหน่วยงาน' },
      ],
      keyFeatures: [
        { title: 'อธิบายภารกิจของหน่วยงานชัดเจน', bullets: ['แสดงขั้นตอนประเมินความโปร่งใสอย่างเป็นระเบียบ', 'โครงสร้างข้อมูลที่ผู้ใช้ทุกกลุ่มเข้าใจง่าย', 'ดีไซน์ที่ดูน่าเชื่อถือ'] },
        { title: 'ออกแบบ UX/UI ก่อนพัฒนา', bullets: ['วางการใช้งานให้ชัดตั้งแต่ต้น', 'ลดความยุ่งยากตอนพัฒนาเว็บไซต์', 'ผลงานตรงกับสิ่งที่ต้องการสื่อ'] },
        { title: 'พร้อมรองรับการขยายระบบ', bullets: ['โครงสร้างเว็บไซต์ที่ต่อยอดได้ในอนาคต', 'เพิ่มข้อมูลและขั้นตอนตรวจสอบใหม่ได้', 'ทำงานเสถียรและปลอดภัย'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'ITAGC – Integrity and Transparency Assessment of Government Contractors',
      title: 'ITAGC Government Contractor Integrity & Transparency Website',
      desc: "We worked out the UX/UI first and then built the website for ITAGC, a body that assesses the integrity and transparency of government contractors. The site explains, clearly and credibly, how businesses with corrupt or non-transparent practices are flagged.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Assessment & Review System', 'Content & Credibility Direction'],
      heroImage: '/images/case-studies/itagc/cover.jpg',
      challenge: "ITAGC needed a website that conveys its mission of assessing government contractor transparency credibly and clearly, and that is easy for both staff and partner agencies to use. The subject is sensitive: if the content is vague or the site looks untrustworthy, people stop trusting the whole system.",
      solution: "We started with UX/UI design to settle the information structure and the way the site is used, so every stakeholder could agree on it while it was still a design, and then built the website to match the look of a government oversight body.",
      overview: "The project gave ITAGC a credible digital tool for explaining how it assesses the integrity and transparency of government contractors. We kept design and development as distinct phases, which cuts rework mid-build and lets the content be right before it goes live.",
      approach: [
        { title: 'UX/UI Design', desc: "We structured the information and designed the user experience before development began, so the organisation's mission could be explained clearly and stakeholders could review the design and respond quickly." },
        { title: 'Web Development', desc: 'We built the website on the agreed design, stable and in keeping with the look of a government oversight body.' },
        { title: 'Assessment & Review System', desc: 'We organised content about the business integrity review process so it is easy to understand, laid out as steps a reader can follow without legal background.' },
        { title: 'Credibility Review', desc: "We tested and refined the wording, terminology and appearance so they convey the organisation's credibility and transparency." },
      ],
      keyFeatures: [
        { title: 'Clear Mission Communication', bullets: ['Presents the transparency assessment process systematically', 'Easy-to-understand structure for every user group', 'Design that conveys institutional credibility'] },
        { title: 'UX/UI-First Design Process', bullets: ['User experience structured from the start', 'Reduced complexity during later development', 'Results aligned with communication goals'] },
        { title: 'Built to Scale', bullets: ['Website structure ready to extend in the future', 'Supports adding new assessment processes and data', 'Stable performance and security'] },
      ],
    },
  },
  {
    slug: 'department-of-water-resources',
    industryTag: 'Government & Public Sector',
    result: 'แอปใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'กรมทรัพยากรน้ำ',
      title: 'แอปมือถือกรมทรัพยากรน้ำ ต่อยอดด้วย AI',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้กรมทรัพยากรน้ำ ต่อยอดจากแอปที่เราเคยทำให้เมื่อ 4 ปีก่อน โดยเน้นพัฒนาโมดูล AI ช่วยวิเคราะห์ คาดการณ์ และแจ้งเตือนสถานการณ์น้ำ เพื่อให้เจ้าหน้าที่บริหารจัดการและติดตามทรัพยากรน้ำของประเทศได้ง่ายขึ้น',
      duration: '5 เดือน',
      servicesProvided: ['พัฒนาแอปมือถือ', 'พัฒนาโมดูล AI', 'วิเคราะห์ข้อมูลทรัพยากรน้ำ', 'ต่อยอดระบบเดิม'],
      heroImage: '/images/case-studies/department-of-water-resources/cover.jpg',
      challenge: 'กรมฯ มีแอปที่เราเคยทำให้เมื่อ 4 ปีก่อน และต้องการเพิ่มความสามารถด้าน AI เพื่อวิเคราะห์และคาดการณ์สถานการณ์น้ำให้แม่นยำขึ้น โดยยังใช้ข้อมูลและโครงสร้างเดิมที่สะสมมาได้ ไม่ต้องเริ่มระบบใหม่ทั้งหมด',
      solution: 'เราศึกษาระบบเดิม แล้วต่อยอดด้วยโมดูล AI สำหรับวิเคราะห์ข้อมูลทรัพยากรน้ำ ดูแนวโน้มจากข้อมูลย้อนหลัง และแจ้งเตือนเมื่อเกิดความผิดปกติ พร้อมปรับแอปให้ทันสมัยขึ้น',
      overview: 'โปรเจกต์นี้เพิ่มความสามารถด้าน AI ให้เครื่องมือดิจิทัลของกรมทรัพยากรน้ำ ไว้ใช้บริหารจัดการทรัพยากรน้ำของประเทศ เรารู้จักระบบเดิมดีเพราะเป็นคนทำเอง จึงวางแผนต่อยอดให้เจ้าหน้าที่ย้ายมาใช้เวอร์ชันใหม่ได้ราบรื่น',
      approach: [
        { title: 'ศึกษาระบบเดิม', desc: 'เราทบทวนแอปที่เคยทำให้เมื่อ 4 ปีก่อน ดูข้อมูลที่สะสมไว้และจุดที่ควรปรับ เพื่อหาแนวทางต่อยอดที่เหมาะสม' },
        { title: 'พัฒนาโมดูล AI', desc: 'เราพัฒนา AI สำหรับวิเคราะห์และคาดการณ์ข้อมูลทรัพยากรน้ำ และตั้งเงื่อนไขแจ้งเตือนเมื่อค่าที่เข้ามาผิดจากปกติ' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราปรับแอปให้ทันสมัยและรองรับฟีเจอร์ AI ใหม่ โดยรักษาวิธีใช้งานที่เจ้าหน้าที่คุ้นเคยไว้เท่าที่ทำได้' },
        { title: 'ทดสอบและปรับปรุง', desc: 'เราทดสอบความแม่นยำของโมดูล AI และปรับปรุงการใช้งาน จากข้อสังเกตของผู้ใช้จริง' },
      ],
      keyFeatures: [
        { title: 'วิเคราะห์ข้อมูลด้วย AI', bullets: ['คาดการณ์สถานการณ์ทรัพยากรน้ำล่วงหน้า', 'วิเคราะห์แนวโน้มจากข้อมูลย้อนหลัง', 'แจ้งเตือนสถานการณ์ผิดปกติอัตโนมัติ'] },
        { title: 'ต่อยอดจากระบบเดิม', bullets: ['ใช้ฐานข้อมูลและโครงสร้างเดิมต่อได้', 'ปรับการใช้งานให้ทันสมัยขึ้น', 'เปลี่ยนมาใช้ระบบใหม่ได้ราบรื่น'] },
        { title: 'ช่วยตัดสินใจ', bullets: ['ข้อมูลวิเคราะห์สำหรับเจ้าหน้าที่และผู้บริหาร', 'รายงานสรุปที่เข้าใจง่าย', 'โครงสร้างระบบที่ต่อยอดได้ในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'Department of Water Resources',
      title: 'Department of Water Resources Mobile App, Rebuilt with AI',
      desc: "We designed and built a mobile app for Thailand's Department of Water Resources, extending an app we developed for them four years earlier. The new AI module analyses, forecasts and raises alerts about water conditions, so officers can manage and monitor the nation's water resources more easily.",
      duration: '5 months',
      servicesProvided: ['Mobile App Development', 'AI Module Development', 'Water Resource Data Analysis', 'Legacy System Extension'],
      heroImage: '/images/case-studies/department-of-water-resources/cover.jpg',
      challenge: "The department had an app we built four years earlier and wanted AI capabilities added, to analyse and forecast water conditions more accurately, while still using the data and structure it had accumulated, rather than starting a system from scratch.",
      solution: "We reviewed the existing system and extended it with an AI module that analyses water resource data, reads trends from historical records and flags abnormal conditions, alongside a modernised app.",
      overview: "The project added AI capability to the Department of Water Resources' digital tool, for managing the country's water resources. We know the earlier system well because we built it, so we planned the extension to let officers move to the new version without disruption.",
      approach: [
        { title: 'Reviewing the Earlier System', desc: 'We reviewed the app we built four years earlier, along with the data it has gathered and the points worth changing, to find the right way of extending it.' },
        { title: 'AI Module Development', desc: 'We built AI for analysing and forecasting water resource data, with alert rules that fire when incoming values depart from normal.' },
        { title: 'Mobile App Development', desc: 'We modernised the app to support the new AI features while keeping familiar ways of working wherever possible.' },
        { title: 'Testing & Refinement', desc: "We tested the AI module's accuracy and refined the user experience based on observations from real users." },
      ],
      keyFeatures: [
        { title: 'AI-Powered Analysis', bullets: ['Forecasts water resource conditions ahead of time', 'Analyses trends from historical data', 'Automatic alerts for abnormal conditions'] },
        { title: 'Built on the Legacy System', bullets: ['Reuses the existing database and structure', 'Modernised user experience', 'Smooth transition from the earlier system'] },
        { title: 'Decision Support', bullets: ['Insights for officers and management', 'Easy-to-understand summary reports', 'System structure built to extend in the future'] },
      ],
    },
  },
  {
    slug: 'immigration-bureau',
    industryTag: 'Government & Public Sector',
    result: 'แอปใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'สำนักงานตรวจคนเข้าเมือง (Royal Thai Police Immigration Bureau)',
      title: 'แอปตรวจคนเข้าเมืองที่ใช้ AI',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้สำนักงานตรวจคนเข้าเมือง ช่วยเจ้าหน้าที่ตรวจสอบและยืนยันตัวตนผู้เดินทางเข้า-ออกประเทศ โดยมีโมดูล AI ตรวจเอกสารและใบหน้า ให้ตรวจได้เร็วและแม่นยำขึ้นกว่าการใช้สายตาอย่างเดียว',
      duration: '6 เดือน',
      servicesProvided: ['พัฒนาแอปมือถือ', 'พัฒนาโมดูล AI ตรวจเอกสารและใบหน้า', 'ระบบยืนยันตัวตน', 'เชื่อมต่อฐานข้อมูลผู้เดินทาง'],
      heroImage: '/images/case-studies/immigration-bureau/cover.jpg',
      challenge: 'เจ้าหน้าที่ตรวจคนเข้าเมืองต้องตรวจเอกสารและยืนยันตัวตนผู้เดินทางจำนวนมากทุกวัน ขั้นตอนเดิมใช้เวลานานและต้องใช้สายตาตรวจเป็นหลัก ซึ่งเหนื่อยล้าได้ง่ายเมื่อมีคนต่อแถวรออยู่ และพลาดรายละเอียดเล็ก ๆ ได้',
      solution: 'เราพัฒนาแอปมือถือพร้อมโมดูล AI ตรวจเอกสารเดินทางและจดจำใบหน้า ช่วยให้เจ้าหน้าที่ยืนยันตัวตนผู้เดินทางได้เร็วและแม่นยำขึ้น เชื่อมกับฐานข้อมูลผู้เดินทาง และแจ้งเตือนทันทีเมื่อพบความผิดปกติ',
      overview: 'โปรเจกต์นี้ใช้ AI ช่วยให้การตรวจคนเข้าเมืองปลอดภัยและเร็วขึ้น โดยให้ AI ช่วยเจ้าหน้าที่ตรวจเอกสารและใบหน้า เราจึงออกแบบหน้าจอให้เห็นผลตรวจและสัญญาณแจ้งเตือนอย่างชัดเจน อ่านปุ๊บเข้าใจปุ๊บ',
      approach: [
        { title: 'ทำความเข้าใจขั้นตอนการตรวจสอบ', desc: 'เราศึกษาขั้นตอนตรวจเอกสารและยืนยันตัวตนของเจ้าหน้าที่ภาคสนาม ว่าแต่ละขั้นใช้เวลาเท่าไรและพลาดตรงไหนได้ง่าย' },
        { title: 'พัฒนาโมดูล AI', desc: 'เราพัฒนาโมดูล AI ตรวจเอกสารเดินทางและจดจำใบหน้าผู้เดินทาง แล้วทดสอบกับกรณีที่เจ้าหน้าที่พบจริง' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราพัฒนาแอปที่ใช้ง่ายและเร็ว สำหรับเจ้าหน้าที่หน้างาน เห็นผลตรวจในหน้าเดียว' },
        { title: 'เชื่อมต่อฐานข้อมูล', desc: 'เราเชื่อมฐานข้อมูลผู้เดินทางเพื่อตรวจประวัติและสถานะได้ทันที และบันทึกประวัติการตรวจให้อัตโนมัติ' },
      ],
      keyFeatures: [
        { title: 'ตรวจสอบด้วย AI', bullets: ['ตรวจสอบเอกสารเดินทางอัตโนมัติ', 'จดจำและยืนยันใบหน้าผู้เดินทาง', 'แจ้งเตือนทันทีเมื่อพบความผิดปกติ'] },
        { title: 'ยืนยันตัวตนรวดเร็ว', bullets: ['ลดระยะเวลาการตรวจสอบต่อคน', 'ลดความผิดพลาดจากการตรวจด้วยสายตา', 'บันทึกประวัติการตรวจสอบอัตโนมัติ'] },
        { title: 'รองรับการทำงานภาคสนาม', bullets: ['ใช้ได้ที่จุดตรวจคนเข้าเมืองทุกจุด', 'เชื่อมฐานข้อมูลกลางแบบเรียลไทม์', 'ระบบรายงานผลสำหรับผู้บริหาร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'Royal Thai Police Immigration Bureau',
      title: 'AI-Powered Immigration Inspection App',
      desc: "We designed and built a mobile app for the Royal Thai Police Immigration Bureau to help officers verify the identity of travellers entering and leaving the country. An AI module checks documents and faces, making verification faster and more accurate than eyesight alone.",
      duration: '6 months',
      servicesProvided: ['Mobile App Development', 'AI Document & Facial Verification Module', 'Identity Verification System', 'Traveler Database Integration'],
      heroImage: '/images/case-studies/immigration-bureau/cover.jpg',
      challenge: "Immigration officers check documents and verify the identity of a very large number of travellers every day, and the existing process was slow and depended mainly on the human eye. That becomes tiring with a queue waiting, and small details can be missed.",
      solution: "We built a mobile app with an AI module for travel-document checks and facial recognition. It helps officers confirm identity faster and more accurately, links to the traveller database and raises an immediate alert when something looks wrong.",
      overview: "The project used AI to make immigration inspection safer and quicker, with AI helping the officer check documents and faces. For that reason the screens show the result and any alert signal plainly, so it can be read at a glance.",
      approach: [
        { title: 'Process Immersion', desc: "We studied officers' document-checking and identity-verification steps in the field, including how long each takes and where mistakes are easiest to make." },
        { title: 'AI Module Development', desc: 'We built an AI module for travel document verification and traveller face recognition, and tested it against the kinds of cases officers encounter.' },
        { title: 'Mobile App Development', desc: 'We built a fast, easy-to-use app for officers on the ground, showing the verification result on a single screen.' },
        { title: 'Database Integration', desc: 'We connected the traveller database for instant history and status checks, and log each inspection automatically.' },
      ],
      keyFeatures: [
        { title: 'AI-Powered Verification', bullets: ['Automatic travel document verification', 'Facial recognition and verification for travellers', 'Immediate alerts for anomalies'] },
        { title: 'Fast Identity Checks', bullets: ['Reduced verification time per traveller', 'Fewer errors from manual visual checks', 'Automatic logging of inspection history'] },
        { title: 'Built for Fieldwork', bullets: ['Usable at every immigration checkpoint', 'Real-time connection to the central database', 'Reporting system for management'] },
      ],
    },
  },
  {
    slug: 'ministry-of-culture',
    industryTag: 'Government & Public Sector',
    result: 'แอปใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Government & Public Sector',
      client: 'กระทรวงวัฒนธรรม',
      title: 'แอปมือถืองานด้านวัฒนธรรม กระทรวงวัฒนธรรม',
      desc: 'เราออกแบบและพัฒนาแอปมือถือให้กระทรวงวัฒนธรรม โดยใช้ผลงานและเนื้อหาบนเว็บไซต์เดิมของกระทรวงเป็นฐาน แล้วจัดใหม่ให้เปิดดูง่ายบนมือถือ คนทั่วไปจึงเข้าถึงข้อมูลศิลปวัฒนธรรมไทยและกิจกรรมต่าง ๆ ได้สะดวกขึ้น',
      duration: '4 เดือน',
      servicesProvided: ['พัฒนาแอปมือถือ', 'ออกแบบ UX/UI', 'รวบรวมและจัดเนื้อหาด้านวัฒนธรรม', 'เชื่อมฐานข้อมูลจากเว็บไซต์เดิม'],
      heroImage: '/images/case-studies/ministry-of-culture/cover.jpg',
      challenge: 'กระทรวงมีเนื้อหาด้านศิลปวัฒนธรรมจำนวนมากบนเว็บไซต์ แต่ประชาชนยังไม่มีแอปมือถือที่เปิดดูได้ง่าย เนื้อหาดี ๆ จึงอยู่ในที่ที่คนต้องตั้งใจเข้าไปหา ทั้งที่คนส่วนใหญ่อยากเปิดดูจากมือถือระหว่างวัน',
      solution: 'เราศึกษาเนื้อหาและผลงานบนเว็บไซต์ของกระทรวง แล้วออกแบบแอปมือถือที่นำข้อมูลเดิมมาแสดงให้เปิดดูง่ายและทันสมัยขึ้น จัดหมวดหมู่ให้ค้นหาตามความสนใจได้ และเชื่อมกับเว็บไซต์เดิมให้ข้อมูลอัปเดตตรงกัน',
      overview: 'โปรเจกต์นี้ช่วยให้กระทรวงวัฒนธรรมไปถึงประชาชนได้มากขึ้นผ่านแอปมือถือ โดยต่อยอดจากเนื้อหาที่มีอยู่แล้ว เจ้าหน้าที่ไม่ต้องเขียนเนื้อหาใหม่สองที่ เพราะข้อมูลในแอปดึงมาจากเว็บไซต์ที่ใช้อยู่เดิม',
      approach: [
        { title: 'ศึกษาเนื้อหาเดิม', desc: 'เราทบทวนผลงานและเนื้อหาด้านวัฒนธรรมบนเว็บไซต์ของกระทรวง ดูว่ามีประเภทเนื้อหาอะไรบ้าง และคนสนใจเรื่องไหนมากที่สุด' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบแอปให้เปิดดูเนื้อหาวัฒนธรรมได้ง่ายและน่าสนใจ ใช้ภาพเป็นตัวนำ และมีหมวดหมู่ที่ตรงกับสิ่งที่คนอยากอ่าน' },
        { title: 'พัฒนาแอปมือถือ', desc: 'เราพัฒนาแอปที่นำเนื้อหาเดิมมาแสดงในรูปแบบใหม่ ให้อ่านสบายบนจอมือถือ' },
        { title: 'เชื่อมต่อฐานข้อมูล', desc: 'เราเชื่อมข้อมูลจากเว็บไซต์เดิมให้อัปเดตอัตโนมัติ เนื้อหาใหม่บนเว็บจึงขึ้นในแอปโดยไม่ต้องทำซ้ำ' },
      ],
      keyFeatures: [
        { title: 'เนื้อหาวัฒนธรรมครบถ้วน', bullets: ['รวบรวมผลงานและกิจกรรมจากเว็บไซต์เดิม', 'จัดหมวดหมู่ให้ค้นหาง่าย', 'อัปเดตเนื้อหาใหม่อัตโนมัติ'] },
        { title: 'เข้าถึงง่ายสำหรับทุกคน', bullets: ['ดีไซน์ทันสมัยใช้งานง่าย', 'รองรับการค้นหาตามความสนใจ', 'แจ้งเตือนกิจกรรมวัฒนธรรมใหม่'] },
        { title: 'เชื่อมต่อกับเว็บไซต์เดิม', bullets: ['ข้อมูลสอดคล้องกันระหว่างเว็บและแอป', 'ไม่ต้องจัดการเนื้อหาซ้ำสองที่', 'โครงสร้างพร้อมต่อยอดในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Government & Public Sector',
      client: 'Ministry of Culture',
      title: "Ministry of Culture's Culture & Heritage Mobile App",
      desc: "We designed and built a mobile app for Thailand's Ministry of Culture, using the content and work already published on the ministry's website as its base and reorganising it for easy browsing on a phone. People can reach Thai arts, heritage information and activities far more conveniently.",
      duration: '4 months',
      servicesProvided: ['Mobile App Development', 'UX/UI Design', 'Cultural Content Curation', 'Legacy Website Data Integration'],
      heroImage: '/images/case-studies/ministry-of-culture/cover.jpg',
      challenge: "The ministry holds a large body of arts and culture content on its website, but the public had no easy mobile app to open it with. Good material sat somewhere people had to make a point of visiting, even though most would rather browse on a phone during the day.",
      solution: "We reviewed the content and work on the ministry's website, then designed a mobile app that presents the same information in a clearer, more modern way, sorted into categories that can be searched by interest, and linked to the existing site so both stay in step.",
      overview: "The project helped the Ministry of Culture reach more people through a mobile app, building on content it already has. Staff do not have to write content twice, because what appears in the app is pulled from the website already in use.",
      approach: [
        { title: 'Reviewing Existing Content', desc: "We reviewed the cultural content and work already on the ministry's website, noting the types of content it contains and which subjects draw the most interest." },
        { title: 'UX/UI Design', desc: 'We designed an app structure that makes cultural content easy and engaging to explore, led by imagery and with categories that match what people want to read.' },
        { title: 'Mobile App Development', desc: 'We built an app that presents the existing content in a fresh format that reads comfortably on a phone screen.' },
        { title: 'Data Integration', desc: 'We connected data from the existing website so it updates automatically, and new web content appears in the app without repeated work.' },
      ],
      keyFeatures: [
        { title: 'Complete Cultural Content', bullets: ['Brings together work and activities from the existing website', 'Organised into categories for easy browsing', 'Automatically updates with new content'] },
        { title: 'Accessible to Everyone', bullets: ['Modern, easy-to-use design', 'Search by interest', 'Notifications for new cultural activities'] },
        { title: 'Connected to the Existing Website', bullets: ['Consistent data between web and app', 'Reduces duplicate content management', 'Structure built to extend in the future'] },
      ],
    },
  },
  {
    slug: 'bbk-menu',
    industryTag: 'F&B',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'F&B',
      client: 'BBK Menu',
      title: 'เว็บไซต์แนะนำร้านอาหาร BBK Menu',
      desc: 'เราออกแบบ UX/UI ก่อน แล้วพัฒนาเว็บไซต์ให้ BBK Menu แพลตฟอร์มแนะนำร้านอาหารและเมนูเด็ดในกรุงเทพฯ ให้ผู้ใช้ค้นหาร้านตามสไตล์อาหารและโอกาสพิเศษได้ง่าย พร้อมภาพที่สื่อบรรยากาศหรูหราและไลฟ์สไตล์การกินดื่มของแต่ละร้าน',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'ระบบแนะนำร้านอาหาร', 'ดูแลภาพถ่ายและคอนเทนต์'],
      heroImage: '/images/case-studies/bbk-menu/cover.jpg',
      challenge: 'BBK Menu ต้องการเว็บไซต์ที่สื่อถึงไลฟ์สไตล์การกินดื่มระดับพรีเมียมในกรุงเทพฯ และชวนให้ผู้ใช้อยากลองร้านอาหารใหม่ ๆ ไม่ใช่แค่เป็นรายชื่อร้าน คนที่เข้ามามักยังไม่รู้ว่าจะกินอะไรที่ไหน เว็บจึงต้องช่วยให้พบทางเลือกที่ใช่ได้เร็ว',
      solution: 'เราเริ่มจากออกแบบ UX/UI เพื่อวางการเล่าเรื่องและการใช้งาน แล้วจึงพัฒนาเว็บไซต์ที่ถ่ายทอดความหรูหราของแต่ละร้าน ค้นหาตามสไตล์อาหารและโอกาสพิเศษได้ พร้อมไฮไลต์เมนูเด็ดของร้านนั้น ๆ',
      overview: 'โปรเจกต์นี้ให้ BBK Menu มีเว็บไซต์ที่เล่าไลฟ์สไตล์การกินดื่มในกรุงเทพฯ ได้น่าสนใจ ทั้งภาพ ข้อความ และวิธีเลือกร้าน ออกแบบให้ใช้ได้ลื่นทั้งตอนนั่งเลือกร้านที่บ้านและตอนเปิดจากมือถือระหว่างทาง',
      approach: [
        { title: 'ออกแบบ UX/UI', desc: 'เราวางการเล่าเรื่องและการใช้งานก่อนเริ่มพัฒนา ตั้งแต่หน้าแรกไปจนถึงหน้ารายละเอียดร้าน ให้ผู้ใช้เห็นภาพรวมก่อนลงมือสร้างจริง' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ตามดีไซน์ที่วางไว้ ให้เห็นบรรยากาศพรีเมียมของแต่ละร้าน และโหลดเร็วแม้ภาพจะมาก' },
        { title: 'ระบบแนะนำร้านอาหาร', desc: 'เราทำระบบค้นหาและแนะนำร้านอาหารตามสไตล์และโอกาสพิเศษ เช่น มื้อฉลองหรือนัดคนสำคัญ' },
        { title: 'ดูแลภาพถ่ายและคอนเทนต์', desc: 'เราวางแนวทางภาพถ่ายและคอนเทนต์ให้สื่อไลฟ์สไตล์ได้สม่ำเสมอ ทุกร้านจึงดูเป็นสไตล์เดียวกัน' },
      ],
      keyFeatures: [
        { title: 'หาร้านอาหารใหม่ได้ง่ายขึ้น', bullets: ['ค้นหาตามสไตล์อาหารและโอกาสพิเศษ', 'ภาพถ่ายคุณภาพสูงที่สื่อบรรยากาศร้าน', 'แนะนำเมนูเด็ดของแต่ละร้าน'] },
        { title: 'ออกแบบ UX/UI ก่อนพัฒนา', bullets: ['วางการใช้งานให้ชัดตั้งแต่ต้น', 'เว็บไซต์ที่สื่อความพรีเมียมได้ตรงจุด', 'ใช้ง่ายทั้งบนมือถือและเดสก์ท็อป'] },
        { title: 'พร้อมต่อยอดในอนาคต', bullets: ['เพิ่มร้านอาหารใหม่ได้', 'ทำคอนเทนต์ต่อเนื่องได้', 'เว็บไซต์ทำงานเร็วและเสถียร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'F&B',
      client: 'BBK Menu',
      title: 'BBK Menu Restaurant Discovery Website',
      desc: "We did the UX/UI design first and then built the website for BBK Menu, a platform for discovering Bangkok's best restaurants and must-try dishes. Visitors can search by cuisine style and occasion, and each venue is shown with photography that captures its atmosphere and dining lifestyle.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Web Development', 'Restaurant Discovery System', 'Photography & Content Direction'],
      heroImage: '/images/case-studies/bbk-menu/cover.jpg',
      challenge: "BBK Menu needed a website that expresses Bangkok's premium dining lifestyle and tempts people to try new places, rather than just listing restaurants. Visitors often arrive without knowing what to eat or where, so the site has to help them reach a good option quickly.",
      solution: "We began with UX/UI design to set the storytelling and the way the site is used, then built a website that conveys the premium feel of each venue, with search by cuisine style and occasion and a highlight of each restaurant's signature dishes.",
      overview: "The project gave BBK Menu a website that tells the story of Bangkok's dining lifestyle in an engaging way, through imagery, copy and the way restaurants are chosen. It is designed to work smoothly both when someone is picking a place at home and when they open it on a phone along the way.",
      approach: [
        { title: 'UX/UI Design', desc: 'We worked out the storytelling and the user experience before development, from the home page to each restaurant page, so users could see the overall picture before anything was built.' },
        { title: 'Web Development', desc: "We built the website on the finished design to convey each restaurant's premium feel, and kept it quick to load despite the heavy use of photography." },
        { title: 'Restaurant Discovery System', desc: 'We built search and discovery by cuisine style and occasion, such as a celebration dinner or a meal with someone important.' },
        { title: 'Photography & Content Direction', desc: 'We set a photography and content direction for consistent lifestyle storytelling, so every venue looks like part of one publication.' },
      ],
      keyFeatures: [
        { title: 'Easier Restaurant Discovery', bullets: ['Search by cuisine style and occasion', 'High-quality photography that conveys atmosphere', "Highlights each restaurant's must-try dishes"] },
        { title: 'UX/UI-First Design Process', bullets: ['User experience structured from the start', 'Website communicates a premium feel on target', 'Easy to use on both mobile and desktop'] },
        { title: 'Built to Scale', bullets: ['Structure supports adding new restaurants', 'Supports ongoing content production', 'Reliable, high-performance website'] },
      ],
    },
  },
  {
    slug: 'sena-development',
    industryTag: 'Real Estate',
    result: 'ระบบ CRM + AI',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Real Estate',
      client: 'Sena Development',
      title: 'ระบบ CRM และ AI สำหรับผู้พัฒนาอสังหาริมทรัพย์',
      desc: 'เราพัฒนาระบบ CRM และ AI ให้ Sena Development ผู้พัฒนาอสังหาริมทรัพย์ เพื่อรวมข้อมูลลูกค้าและข้อมูลการขายไว้ในที่เดียว ให้ทีมขายและผู้บริหารเห็นข้อมูลชุดเดียวกัน และใช้ AI ช่วยวิเคราะห์เพื่อทำงานได้คล่องขึ้น',
      duration: '4 เดือน',
      servicesProvided: ['พัฒนาระบบ CRM', 'พัฒนา AI', 'เชื่อมต่อระบบและข้อมูล', 'ออกแบบ UX/UI'],
      heroImage: '/images/case-studies/sena-development/cover.jpg',
      challenge: 'Sena Development ต้องการระบบที่ให้ทีมขายและผู้บริหารติดตามลูกค้าและข้อมูลโครงการได้ในที่เดียว และใช้ AI ช่วยวิเคราะห์ข้อมูลเหล่านั้น ก่อนหน้านี้ข้อมูลกระจายอยู่หลายแหล่ง ทำให้ต้องเสียเวลารวบรวมก่อนจะเห็นภาพรวม',
      solution: 'เราพัฒนาระบบ CRM ตามขั้นตอนการทำงานจริงของทีม แล้วเพิ่ม AI ช่วยวิเคราะห์ข้อมูลลูกค้าและการขาย ให้ทีมทำงานได้เร็วและแม่นยำขึ้น ลดงานซ้ำที่ต้องทำมือทุกวัน',
      overview: 'โปรเจกต์นี้ให้ Sena Development มีระบบ CRM และ AI ที่รวมการจัดการลูกค้าและข้อมูลการขายไว้ในแพลตฟอร์มเดียว เราให้น้ำหนักกับการทำให้ทีมใช้ได้จริงทุกวัน ไม่ใช่แค่มีฟีเจอร์ครบ จึงออกแบบหน้าจอตามลำดับงานที่ทีมทำอยู่แล้ว',
      approach: [
        { title: 'พัฒนาระบบ CRM', desc: 'เราพัฒนาระบบจัดการลูกค้าตามขั้นตอนทำงานจริงของทีมขายและผู้บริหาร โดยเริ่มจากการนั่งดูว่าทีมใช้ข้อมูลกันอย่างไรในแต่ละวัน' },
        { title: 'พัฒนา AI', desc: 'เราเพิ่ม AI ช่วยวิเคราะห์ข้อมูลและช่วยงานทีม เช่น ช่วยสรุปและชี้ว่าลูกค้ารายไหนควรติดตามก่อน' },
        { title: 'เชื่อมต่อระบบและข้อมูล', desc: 'เรานำข้อมูลจากแหล่งต่าง ๆ เข้าระบบ ให้ข้อมูลตรงกัน ไม่ต้องกรอกซ้ำหลายที่' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบหน้าจอให้ทีมเรียนรู้และใช้งานได้ง่ายในแต่ละวัน ไม่ต้องผ่านการอบรมยาวก่อนเริ่มใช้' },
      ],
      keyFeatures: [
        { title: 'ดูแลลูกค้าได้ในที่เดียว', bullets: ['รวมข้อมูลลูกค้าและประวัติการติดต่อไว้ในระบบเดียว', 'ติดตามสถานะลูกค้าตามขั้นตอนการขาย', 'ทีมหาข้อมูลที่ต้องการได้ง่าย'] },
        { title: 'ใช้ AI ช่วย', bullets: ['ช่วยวิเคราะห์ข้อมูลลูกค้าและการขาย', 'ลดงานซ้ำซ้อนของทีมงาน', 'ใช้ข้อมูลช่วยตัดสินใจ'] },
        { title: 'พร้อมต่อยอดในอนาคต', bullets: ['เชื่อมกับระบบอื่นได้', 'เพิ่มฟังก์ชันใหม่ได้ตามต้องการ', 'ระบบทำงานเร็วและเสถียร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Real Estate',
      client: 'Sena Development',
      title: 'CRM and AI System for a Real-Estate Developer',
      desc: "We developed a CRM and AI system for Sena Development, a real-estate developer, that brings customer records and sales data into one place. Sales teams and management see the same information, and AI helps analyse it so the team can work with less friction.",
      duration: '4 months',
      servicesProvided: ['CRM System Development', 'AI Development', 'Data & Integration', 'UX/UI Design'],
      heroImage: '/images/case-studies/sena-development/cover.jpg',
      challenge: "Sena Development needed a system in which sales and management can follow customers and project information in one place, and use AI to make sense of that data. Information had been spread across several sources, so time was lost pulling it together before anyone could see the overall picture.",
      solution: "We built a CRM around the real workflow of the team and then added AI that analyses customer and sales data, so the team works faster and more accurately and spends less time on repetitive manual tasks.",
      overview: "The project gave Sena Development a CRM and AI system that brings customer management and sales data together on one platform. We put weight on the team being able to use it every day, not just on a long feature list, so screens follow the order of the work they already do.",
      approach: [
        { title: 'CRM System Development', desc: 'We built a customer management system around the real workflow of the sales and management teams, starting by watching how the team uses data over an ordinary day.' },
        { title: 'AI Development', desc: 'We added AI that analyses data and supports the team, for instance by summarising and pointing out which customers deserve a follow-up first.' },
        { title: 'Data & Integration', desc: 'We brought data from different sources into the system so that records agree and nobody has to type the same thing in several places.' },
        { title: 'UX/UI Design', desc: 'We designed screens the team can learn and use easily every day, without a long training course before getting started.' },
      ],
      keyFeatures: [
        { title: 'Customer Management in One Place', bullets: ['Customer data and contact history in a single system', 'Track customer status through the sales process', 'Easy access to the information teams need'] },
        { title: 'Powered by AI', bullets: ['Helps analyse customer and sales data', 'Reduces repetitive work for the team', 'Supports data-informed decisions'] },
        { title: 'Built to Scale', bullets: ['Structure supports connecting other systems', 'New functions can be added as needs grow', 'Reliable, high-performance system'] },
      ],
    },
  },
  {
    slug: 'panpuri',
    industryTag: 'E-Commerce',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'E-Commerce',
      client: 'PAÑPURI',
      title: 'เว็บไซต์อีคอมเมิร์ซแบรนด์ PAÑPURI บน WooCommerce',
      desc: 'เราออกแบบ UX/UI ก่อน แล้วพัฒนาเว็บไซต์อีคอมเมิร์ซบน WooCommerce ให้ PAÑPURI แบรนด์เวลเนสและสกินแคร์ไทย ภาพลักษณ์พรีเมียมของแบรนด์ถูกถ่ายทอดผ่านหน้าร้าน และทีมงานดูแลสินค้าและคำสั่งซื้อเองได้สะดวก',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์อีคอมเมิร์ซบน WooCommerce', 'ระบบสั่งซื้อและชำระเงิน', 'จัดสินค้าและคอนเทนต์'],
      heroImage: '/images/case-studies/panpuri/cover.jpg',
      challenge: 'PAÑPURI ต้องการเว็บไซต์อีคอมเมิร์ซที่สื่อถึงภาพลักษณ์แบรนด์เวลเนสและสกินแคร์ระดับพรีเมียม และซื้อสินค้าได้สะดวก สินค้ากลุ่มนี้ลูกค้ามักอ่านรายละเอียดนานก่อนซื้อ หน้าร้านจึงต้องทั้งสวยและให้ข้อมูลชัด',
      solution: 'เราเริ่มจากออกแบบ UX/UI เพื่อวางขั้นตอนการเลือกซื้อและภาพลักษณ์แบรนด์ แล้วจึงพัฒนาเว็บไซต์บน WooCommerce ตามดีไซน์ที่วางไว้ จัดหมวดสินค้า ตะกร้า และการชำระเงินให้ชัดเจน',
      overview: 'โปรเจกต์นี้ให้ PAÑPURI มีเว็บไซต์อีคอมเมิร์ซบน WooCommerce ที่สื่อความพรีเมียมของแบรนด์ และจัดการร้านค้าได้สะดวก การเลือก WooCommerce ทำให้ทีมงานเพิ่มสินค้า แก้ราคา และดูออเดอร์ได้เองโดยไม่ต้องรอนักพัฒนา',
      approach: [
        { title: 'ออกแบบ UX/UI', desc: 'เราวางขั้นตอนการเลือกซื้อและภาพลักษณ์แบรนด์ก่อนเริ่มพัฒนา ให้ทีมเห็นหน้าตาร้านและตกลงกันได้ตั้งแต่ยังเป็นแบบ' },
        { title: 'พัฒนาเว็บไซต์อีคอมเมิร์ซบน WooCommerce', desc: 'เราพัฒนาร้านค้าออนไลน์บน WooCommerce ต่อจากดีไซน์ที่วางไว้ ให้หน้าตาตรงกับแบบและใช้งานได้ดีบนมือถือ' },
        { title: 'ระบบสั่งซื้อและชำระเงิน', desc: 'เราตั้งค่าตะกร้าสินค้าและขั้นตอนชำระเงินให้ใช้ง่าย ลดจุดที่ทำให้ลูกค้าลังเลระหว่างจ่ายเงิน' },
        { title: 'จัดสินค้าและคอนเทนต์', desc: 'เราจัดหมวดหมู่สินค้าและคอนเทนต์ให้สื่อแบรนด์ได้สม่ำเสมอ ทั้งรูป ข้อความ และลำดับการแสดงสินค้า' },
      ],
      keyFeatures: [
        { title: 'ซื้อสินค้าได้สะดวก', bullets: ['เลือกดูสินค้าตามหมวดหมู่ได้ง่าย', 'ตะกร้าสินค้าและขั้นตอนชำระเงินที่ชัดเจน', 'ใช้สะดวกทั้งบนมือถือและเดสก์ท็อป'] },
        { title: 'ออกแบบ UX/UI ก่อนพัฒนา', bullets: ['วางการใช้งานให้ชัดตั้งแต่ต้น', 'ภาพลักษณ์พรีเมียมที่เข้ากับแบรนด์', 'ดีไซน์กับเว็บไซต์ไปในทิศทางเดียวกัน'] },
        { title: 'บริหารร้านค้าบน WooCommerce', bullets: ['จัดการสินค้าและคำสั่งซื้อได้สะดวก', 'เพิ่มสินค้าและคอนเทนต์ใหม่ได้ง่าย', 'พร้อมต่อยอดในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'E-Commerce',
      client: 'PAÑPURI',
      title: 'PAÑPURI E-Commerce Website on WooCommerce',
      desc: "We designed the UX/UI first and then built an e-commerce website on WooCommerce for PAÑPURI, a Thai wellness and skincare brand. The storefront carries the brand's premium image, and the team can manage products and orders on their own with little effort.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'WooCommerce E-Commerce Development', 'Ordering & Checkout', 'Product & Content Setup'],
      heroImage: '/images/case-studies/panpuri/cover.jpg',
      challenge: "PAÑPURI needed an e-commerce website that conveys its premium wellness and skincare image and makes buying easy. Shoppers in this category tend to read product details at length before purchasing, so the storefront has to be both beautiful and clearly informative.",
      solution: "We started with UX/UI design to shape the shopping journey and the brand image, then built the site on WooCommerce from the finished design, with product categories, cart and payment laid out clearly.",
      overview: "The project gave PAÑPURI a WooCommerce e-commerce website that reflects the brand's premium feel and is easy to run. Choosing WooCommerce means the team can add products, change prices and check orders without waiting for a developer.",
      approach: [
        { title: 'UX/UI Design', desc: 'We worked out the shopping journey and brand image before development began, so the team could see the storefront and agree on it while it was still a design.' },
        { title: 'WooCommerce E-Commerce Development', desc: 'We built the online store on WooCommerce from the finished design, matching the layouts closely and making sure it works well on mobile.' },
        { title: 'Ordering & Checkout', desc: 'We set up the cart and checkout to be simple to use and removed the points where shoppers tend to hesitate while paying.' },
        { title: 'Product & Content Setup', desc: 'We organised product categories and content so the brand comes across consistently, in images, wording and the order products appear.' },
      ],
      keyFeatures: [
        { title: 'Smooth Shopping Experience', bullets: ['Easy browsing of products by category', 'Clear cart and checkout flow', 'Easy to use on both mobile and desktop'] },
        { title: 'UX/UI-First Design Process', bullets: ['User experience structured from the start', 'Premium look consistent with the brand', 'Design and website aligned end to end'] },
        { title: 'Store Management on WooCommerce', bullets: ['Manage products and orders with ease', 'Add new products and content easily', 'Ready to extend in the future'] },
      ],
    },
  },
  {
    slug: 'shanghai-mansion-bangkok',
    industryTag: 'Hospitality & Travel',
    result: 'เว็บไซต์ + ระบบจองห้องพัก',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Hospitality & Travel',
      client: 'Shanghai Mansion Bangkok',
      title: 'เว็บไซต์โรงแรมพร้อมระบบจองห้องพักออนไลน์',
      desc: 'เราพัฒนาเว็บไซต์พร้อมระบบจองห้องพักออนไลน์ให้ Shanghai Mansion Bangkok โรงแรมบูติก ผู้เข้าพักดูห้องพักและบรรยากาศของโรงแรมได้เต็มตา แล้วเลือกห้องและส่งคำขอจองเองได้ โดยไม่ต้องรอโทรหรือแชตถามก่อน',
      duration: '3 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์โรงแรม', 'ระบบจองห้องพักออนไลน์', 'จัดภาพถ่ายและคอนเทนต์'],
      heroImage: '/images/case-studies/shanghai-mansion-bangkok/cover.jpg',
      challenge: 'Shanghai Mansion Bangkok ต้องการเว็บไซต์ที่แสดงเอกลักษณ์ของโรงแรมบูติก และให้ผู้เข้าพักดูห้องพักและจองได้เอง โรงแรมขนาดนี้ขายด้วยบรรยากาศเป็นหลัก ภาพและข้อมูลห้องจึงต้องชัดพอที่ผู้เข้าพักจะตัดสินใจได้ก่อนติดต่อ',
      solution: 'เราออกแบบและพัฒนาเว็บไซต์ที่สื่อบรรยากาศของโรงแรม พร้อมระบบจองห้องพักออนไลน์ที่ใช้ง่าย ขั้นตอนการจองสั้นและชัดเจน ใช้ได้ทั้งบนมือถือและคอมพิวเตอร์',
      overview: 'โปรเจกต์นี้ให้ Shanghai Mansion Bangkok มีเว็บไซต์และระบบจองห้องพักออนไลน์ ที่ผู้เข้าพักจองตรงได้ ช่วยให้โรงแรมมีช่องทางหลักของตัวเองสำหรับรับจอง และเล่าเอกลักษณ์ของโรงแรมด้วยน้ำเสียงของโรงแรมเอง',
      approach: [
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บและขั้นตอนการจองให้ผู้เข้าพักใช้สะดวก ตั้งแต่เลือกห้องจนถึงส่งคำขอ' },
        { title: 'พัฒนาเว็บไซต์โรงแรม', desc: 'เราพัฒนาเว็บไซต์ที่แสดงห้องพักและบรรยากาศของโรงแรม ให้โหลดเร็วและภาพคมชัด' },
        { title: 'ระบบจองห้องพักออนไลน์', desc: 'เราพัฒนาระบบให้ผู้เข้าพักเลือกห้องและส่งคำขอจองผ่านเว็บไซต์ และให้ทีมโรงแรมเห็นคำขอที่เข้ามา' },
        { title: 'จัดภาพถ่ายและคอนเทนต์', desc: 'เราจัดภาพถ่ายและคอนเทนต์ให้สื่อเอกลักษณ์ของโรงแรม เรียงตามลำดับที่ช่วยให้ผู้เข้าพักเห็นภาพการเข้าพักจริง' },
      ],
      keyFeatures: [
        { title: 'จองห้องพักออนไลน์ได้สะดวก', bullets: ['เลือกห้องพักและส่งคำขอจองผ่านเว็บไซต์', 'ขั้นตอนการจองชัดเจน', 'ใช้สะดวกทั้งบนมือถือและเดสก์ท็อป'] },
        { title: 'แสดงห้องพักและบรรยากาศ', bullets: ['ภาพถ่ายที่สื่อเอกลักษณ์ของโรงแรม', 'รายละเอียดห้องพักเข้าใจง่าย', 'ดีไซน์เข้ากับภาพลักษณ์โรงแรมบูติก'] },
        { title: 'พร้อมต่อยอดในอนาคต', bullets: ['เพิ่มห้องพักและคอนเทนต์ได้', 'จัดการข้อมูลห้องพักได้สะดวก', 'เว็บไซต์ทำงานเร็วและเสถียร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Hospitality & Travel',
      client: 'Shanghai Mansion Bangkok',
      title: 'Hotel Website with Online Room Booking',
      desc: "We built a website with an online room-booking system for Shanghai Mansion Bangkok, a boutique hotel. Guests can take in the rooms and atmosphere, then choose a room and send a booking request themselves, without waiting on a phone call or chat reply first.",
      duration: '3 months',
      servicesProvided: ['UX/UI Design', 'Hotel Website Development', 'Online Room Booking System', 'Photography & Content Layout'],
      heroImage: '/images/case-studies/shanghai-mansion-bangkok/cover.jpg',
      challenge: "Shanghai Mansion Bangkok needed a website that presents the identity of a boutique hotel and lets guests look at rooms and book on their own. A hotel of this size sells mostly on atmosphere, so imagery and room information have to be clear enough for guests to decide before they make contact.",
      solution: "We designed and built a website that communicates the hotel's atmosphere, with an easy online room-booking system. The booking steps are short and clear and work on mobile and desktop alike.",
      overview: "The project gave Shanghai Mansion Bangkok a website and online booking system that supports direct reservations. It gives the hotel a main channel of its own for taking bookings and tells its story in the hotel's own voice.",
      approach: [
        { title: 'UX/UI Design', desc: 'We arranged the pages and the booking flow so guests can use them comfortably, from choosing a room to sending the request.' },
        { title: 'Hotel Website Development', desc: "We built a website presenting the hotel's rooms and atmosphere, quick to load with sharp photography." },
        { title: 'Online Room Booking System', desc: 'We built a system for guests to choose a room and submit a booking request through the website, with incoming requests visible to the hotel team.' },
        { title: 'Photography & Content Layout', desc: "We arranged photography and content to communicate the hotel's identity, in an order that helps guests picture an actual stay." },
      ],
      keyFeatures: [
        { title: 'Easy Online Room Booking', bullets: ['Choose a room and submit a booking request on the website', 'Clear booking flow', 'Easy to use on both mobile and desktop'] },
        { title: 'Showcasing Rooms and Atmosphere', bullets: ["Photography that conveys the hotel's identity", 'Room details that are easy to understand', 'Design consistent with a boutique hotel image'] },
        { title: 'Built to Scale', bullets: ['Structure supports adding rooms and content', 'Room information is easy to manage', 'Reliable, high-performance website'] },
      ],
    },
  },
  {
    slug: 'jampha-shopping-mall',
    industryTag: 'Retail & Shopping Mall',
    result: 'เว็บไซต์อีคอมเมิร์ซ + AI',
    year: '2025',
    th: {
      ...hTH,
      badge: 'Retail & Shopping Mall',
      client: 'Jampha Shopping Mall',
      title: 'เว็บไซต์อีคอมเมิร์ซและระบบ AI ช่วยงานหลังบ้าน',
      desc: 'เราพัฒนาเว็บไซต์อีคอมเมิร์ซและระบบ AI ช่วยงานหลังบ้านและดูแลลูกค้าให้ Jampha Shopping Mall ศูนย์การค้าชุมชน เพื่อขยายช่องทางขายออนไลน์ให้ร้านค้าและสินค้าในศูนย์ ขณะที่ทีมงานมีเวลาให้งานที่สำคัญมากขึ้น',
      duration: '4 เดือน',
      servicesProvided: ['พัฒนาเว็บไซต์อีคอมเมิร์ซ', 'พัฒนาระบบ AI', 'ระบบสั่งซื้อและชำระเงิน', 'ออกแบบ UX/UI'],
      heroImage: '/images/case-studies/jampha-shopping-mall/cover.jpg',
      challenge: 'Jampha Shopping Mall ต้องการช่องทางขายออนไลน์สำหรับร้านค้าและสินค้า พร้อมเครื่องมือที่ช่วยลดงานหลังบ้านและดูแลลูกค้า ศูนย์การค้าชุมชนมีทีมงานไม่มาก ถ้าต้องตอบคำถามและจัดการออเดอร์ด้วยมือทั้งหมด งานจะล้นก่อนที่ยอดขายออนไลน์จะโต',
      solution: 'เราพัฒนาเว็บไซต์อีคอมเมิร์ซที่ใช้ง่าย แสดงสินค้าตามหมวดหมู่ มีตะกร้าและชำระเงินที่ชัดเจน และเพิ่มระบบ AI ที่ช่วยทีมงานและตอบคำถามลูกค้าในงานประจำวัน',
      overview: 'โปรเจกต์นี้ให้ Jampha Shopping Mall มีเว็บไซต์อีคอมเมิร์ซและระบบ AI ที่ช่วยทั้งงานขายและงานหลังบ้าน ฝั่งลูกค้าเลือกซื้อได้สะดวก ฝั่งทีมงานมีผู้ช่วยรับงานซ้ำ ๆ แทน',
      approach: [
        { title: 'ออกแบบ UX/UI', desc: 'เราจัดหน้าเว็บและขั้นตอนการเลือกซื้อให้ใช้สะดวก ให้ลูกค้าหาสินค้าและร้านที่สนใจพบได้เร็ว' },
        { title: 'พัฒนาเว็บไซต์อีคอมเมิร์ซ', desc: 'เราพัฒนาเว็บไซต์ร้านค้าออนไลน์สำหรับแสดงและขายสินค้า ที่ต่อยอดเพิ่มสินค้าและร้านค้าใหม่ได้' },
        { title: 'พัฒนาระบบ AI', desc: 'เราพัฒนาระบบ AI ช่วยงานหลังบ้านและการดูแลลูกค้า เช่น ช่วยตอบคำถามที่ถูกถามซ้ำ ๆ' },
        { title: 'ระบบสั่งซื้อและชำระเงิน', desc: 'เราจัดตะกร้าสินค้าและขั้นตอนชำระเงินให้ใช้ง่าย ทั้งบนมือถือและคอมพิวเตอร์' },
      ],
      keyFeatures: [
        { title: 'ช่องทางขายออนไลน์', bullets: ['แสดงสินค้าตามหมวดหมู่ให้ค้นหาง่าย', 'ตะกร้าสินค้าและขั้นตอนชำระเงินที่ชัดเจน', 'ใช้สะดวกทั้งบนมือถือและเดสก์ท็อป'] },
        { title: 'ระบบ AI ช่วยงาน', bullets: ['ช่วยงานประจำของทีม', 'ช่วยดูแลและตอบคำถามลูกค้า', 'ลดงานซ้ำซ้อนในแต่ละวัน'] },
        { title: 'พร้อมต่อยอดในอนาคต', bullets: ['เพิ่มสินค้าและร้านค้าได้', 'เพิ่มความสามารถ AI ได้ในอนาคต', 'ระบบทำงานเร็วและเสถียร'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Retail & Shopping Mall',
      client: 'Jampha Shopping Mall',
      title: 'E-Commerce Website and AI for Operations',
      desc: "We built an e-commerce website and an AI system for operations and customer care at Jampha Shopping Mall, a community shopping mall. It opens an online sales channel for the mall's shops and products while giving the team more time for the work that matters.",
      duration: '4 months',
      servicesProvided: ['E-Commerce Website Development', 'AI Development', 'Ordering & Checkout', 'UX/UI Design'],
      heroImage: '/images/case-studies/jampha-shopping-mall/cover.jpg',
      challenge: "Jampha Shopping Mall needed an online sales channel for its shops and products, together with tools that cut back-office workload and help look after customers. A community mall has a small team, and if every question and order is handled by hand, the work piles up before online sales have a chance to grow.",
      solution: "We built an easy-to-use e-commerce website with products organised by category and a clear cart and payment flow, then added an AI system that supports the team and answers customers in day-to-day operations.",
      overview: "The project gave Jampha Shopping Mall an e-commerce site and AI system that support both selling and back-office work. Customers can shop comfortably, and the team gets an assistant to take on the repetitive tasks.",
      approach: [
        { title: 'UX/UI Design', desc: 'We structured the pages and shopping journey to be easy to use, so customers find the products and shops they want quickly.' },
        { title: 'E-Commerce Website Development', desc: 'We built an online store to present and sell products, set up so new products and shops can be added over time.' },
        { title: 'AI Development', desc: 'We built an AI system to support operations and customer care, for example by answering questions that get asked again and again.' },
        { title: 'Ordering & Checkout', desc: 'We set up the cart and checkout flow to be simple, on mobile and on desktop.' },
      ],
      keyFeatures: [
        { title: 'Online Sales Channel', bullets: ['Products organised by category for easy discovery', 'Clear cart and checkout flow', 'Easy to use on both mobile and desktop'] },
        { title: 'AI-Assisted Operations', bullets: ["Supports the team's daily operations", 'Helps look after and answer customers', 'Reduces repetitive daily work'] },
        { title: 'Built to Scale', bullets: ['Structure supports adding products and shops', 'AI capabilities can be extended over time', 'Reliable, high-performance system'] },
      ],
    },
  },
  {
    slug: 'prima-marine',
    industryTag: 'Logistics & Marine',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'ขนส่งและโลจิสติกส์ทางทะเล',
      client: 'Prima Marine',
      title: 'เว็บไซต์องค์กรสำหรับธุรกิจขนส่งทางทะเล',
      desc: 'เราออกแบบ UX/UI และพัฒนาเว็บไซต์องค์กรให้ Prima Marine บริษัทมหาชนด้านขนส่งทางทะเล โดยแสดงกองเรือ บริการ และการดำเนินงานอย่างเป็นระเบียบ ให้ลูกค้า พันธมิตร และนักลงทุนเห็นภาพความน่าเชื่อถือของบริษัท และให้ทีมงานอัปเดตเนื้อหาเองได้',
      duration: '3 เดือน',
      servicesProvided: ['พัฒนาเว็บไซต์', 'ออกแบบ UX/UI'],
      heroImage: '/images/case-studies/prima-marine/cover.jpg',
      challenge: 'Prima Marine เป็นบริษัทมหาชนด้านขนส่งทางทะเล ต้องการเว็บไซต์ที่แสดงขนาดธุรกิจ ความปลอดภัย และความน่าเชื่อถือต่อลูกค้า พันธมิตร และนักลงทุน ซึ่งแต่ละกลุ่มมองหาข้อมูลคนละแบบ เว็บจึงต้องตอบได้ทุกกลุ่มโดยไม่รก',
      solution: 'เราออกแบบและพัฒนาเว็บไซต์องค์กรที่ดูมืออาชีพ แสดงบริการและการดำเนินงานอย่างเป็นระเบียบ ให้ลูกค้าติดต่อสอบถามได้ง่าย มีส่วนข้อมูลบริษัทสำหรับพันธมิตรและนักลงทุน และทีมงานดูแลต่อได้เอง',
      overview: 'โปรเจกต์ของ Prima Marine คือเว็บไซต์องค์กรที่แสดงกองเรือ บริการ และความน่าเชื่อถือของบริษัทมหาชนด้านขนส่งทางทะเล เราเน้นให้เนื้อหาเรียบง่ายและเป็นระเบียบ เพราะผู้อ่านส่วนใหญ่เป็นคนทำงานที่ต้องการข้อมูลตรงประเด็น',
      approach: [
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่เร็ว ใช้ได้ทุกอุปกรณ์ และให้ทีมงานอัปเดตเนื้อหา เช่น ข่าวสารและบริการใหม่ ได้เองโดยไม่ต้องพึ่งนักพัฒนา' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบ Wireframe และหน้าตาเว็บไซต์ให้ชัดเจน ใช้ง่ายทุกหน้า ตั้งแต่ภาพรวมบริการจนถึงช่องทางติดต่อ' },
        { title: 'ศึกษาธุรกิจและกลุ่มเป้าหมาย', desc: 'เราทำความเข้าใจธุรกิจ กลุ่มลูกค้า และเป้าหมาย เพื่อกำหนดขอบเขตงานและวิธีวัดผลร่วมกับทีม' },
        { title: 'ทดสอบและเปิดใช้งาน', desc: 'เราทดสอบบนหลายอุปกรณ์และเบราว์เซอร์ ก่อนเปิดใช้งานและส่งมอบให้ทีมงาน พร้อมแนะนำวิธีอัปเดตเนื้อหา' },
      ],
      keyFeatures: [
        { title: 'การแสดงบริการ', bullets: ['ภาพรวมบริการขนส่งทางทะเลที่ชัดเจน', 'แสดงกองเรือและการดำเนินงานด้วยภาพที่ทรงพลัง', 'ช่องทางสอบถามและติดต่อทีมงานที่หาง่าย'] },
        { title: 'ความน่าเชื่อถือขององค์กร', bullets: ['เลย์เอาต์มืออาชีพ เหมาะกับบริษัทมหาชน', 'จัดข้อมูลบริษัทสำหรับพันธมิตรและนักลงทุน', 'งานภาพที่เป็นแนวเดียวกันและน่าเชื่อถือ'] },
        { title: 'พร้อมดูแลต่อเนื่อง', bullets: ['ทีมงานอัปเดตเนื้อหาได้เอง', 'รวดเร็วและรองรับทุกอุปกรณ์', 'เพิ่มบริการและข่าวสารใหม่ได้'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Logistics & Marine',
      client: 'Prima Marine',
      title: 'Corporate Website for a Marine Logistics Company',
      desc: "We designed the UX/UI and built the corporate website for Prima Marine, a publicly listed marine logistics company. The fleet, services and operations are laid out in an orderly way so customers, partners and investors can see how dependable the company is, and the team can update content itself.",
      duration: '3 months',
      servicesProvided: ['Website Development', 'UX/UI Design'],
      heroImage: '/images/case-studies/prima-marine/cover.jpg',
      challenge: "As a publicly listed marine logistics company, Prima Marine needed a website that conveys scale, safety and reliability to customers, partners and investors. Each group looks for different information, so the site has to answer all of them without feeling cluttered.",
      solution: "We designed and built a professional corporate website that presents services and operations in an orderly way, makes enquiries easy for customers, includes company information for partners and investors, and can be maintained by the team.",
      overview: "Prima Marine's project is a corporate website presenting the fleet, services and credibility of a publicly listed marine logistics company. We kept the content simple and well ordered because most readers are working people who want information to the point.",
      approach: [
        { title: 'Website Development', desc: 'We built a fast, responsive website that the team can update, with news and new services, without relying on a developer.' },
        { title: 'UX/UI Design', desc: 'We designed the structure, wireframes and visual interface so every page is clear and easy to use, from the services overview to the contact route.' },
        { title: 'Discovery & Research', desc: 'We studied the business, its audiences and its goals to define the scope and the success criteria together with the team.' },
        { title: 'Testing & Launch', desc: 'We tested across devices and browsers before launch and handed over to the team, showing them how to update content.' },
      ],
      keyFeatures: [
        { title: 'Service Presentation', bullets: ['Clear overview of marine logistics services', 'Fleet and operations presented with strong imagery', 'Easy paths to enquire or contact the team'] },
        { title: 'Corporate Credibility', bullets: ['Professional layout suited to a listed company', 'Company information organised for partners and investors', 'Consistent, trustworthy visual language'] },
        { title: 'Built to Maintain', bullets: ['Content the team can update independently', 'Fast, responsive on every device', 'Structure ready for new services and news'] },
      ],
    },
  },
  {
    slug: 'baan-khanitha',
    industryTag: 'F&B',
    result: 'เว็บไซต์ใหม่',
    year: '2025',
    th: {
      ...hTH,
      badge: 'ร้านอาหารและเครื่องดื่ม',
      client: 'Baan Khanitha Thai Cuisine',
      title: 'เว็บไซต์ร้านอาหารไทยชื่อดัง',
      desc: 'เราออกแบบ UX/UI และพัฒนาเว็บไซต์ให้ Baan Khanitha Thai Cuisine ร้านอาหารไทยชั้นนำ ให้สื่อถึงความอบอุ่นและเอกลักษณ์ของร้าน ลูกค้าดูเมนู ดูสาขาและเวลาเปิด และจองโต๊ะได้ง่าย พร้อมตั้งค่า SEO พื้นฐานเพื่อให้คนในพื้นที่ค้นพบ',
      duration: '2 เดือน',
      servicesProvided: ['พัฒนาเว็บไซต์', 'ออกแบบ UX/UI'],
      heroImage: '/images/case-studies/baan-khanitha/cover.jpg',
      challenge: 'Baan Khanitha เป็นร้านอาหารไทยชื่อดังที่ชื่อเสียงมาจากบรรยากาศและอาหาร เว็บไซต์ต้องสะท้อนประสบการณ์นั้น และให้คนดูเมนูและหาทางไปร้านได้ง่าย เพราะคนที่เปิดเว็บส่วนใหญ่กำลังตัดสินใจว่าจะไปทานที่ไหน และมักเปิดจากมือถือ',
      solution: 'เราออกแบบตามเอกลักษณ์ของร้าน แล้วพัฒนาเว็บไซต์ที่สวยงามเรียบง่าย สำหรับดูเมนู สาขา และการจอง ใช้ตัวอักษรและโทนสีอบอุ่นเล่าเรื่องอาหารและวัฒนธรรมไทย และทำให้ทีมงานอัปเดตเนื้อหาได้เอง',
      overview: 'โปรเจกต์นี้คือการออกแบบ UX/UI และพัฒนาเว็บไซต์ที่สื่อถึงความอบอุ่นและเอกลักษณ์ของร้านอาหารไทยชั้นนำ เราตั้งใจให้เว็บให้ความรู้สึกเหมือนได้รับการต้อนรับ ไม่ใช่แค่หน้าข้อมูลร้าน',
      approach: [
        { title: 'ศึกษาธุรกิจและกลุ่มเป้าหมาย', desc: 'เราคุยกับทีมร้านเพื่อรู้ว่าลูกค้ามาด้วยโอกาสแบบไหน และอยากให้เว็บช่วยตอบอะไรเป็นอย่างแรก แล้วกำหนดขอบเขตงานและวิธีวัดผล' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบ Wireframe และหน้าตาเว็บไซต์ ให้เมนู สาขา และการจองอยู่ในที่ที่หาพบทันที โดยยังคงบรรยากาศอบอุ่นของร้าน' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่เร็วบนมือถือ ใช้ได้ทุกอุปกรณ์ และให้ทีมงานแก้เมนูหรือข้อมูลสาขาได้เอง' },
        { title: 'ทดสอบและเปิดใช้งาน', desc: 'เราทดสอบบนหลายอุปกรณ์และเบราว์เซอร์ ก่อนเปิดใช้งานและส่งมอบ พร้อมตรวจ SEO พื้นฐานสำหรับการค้นหาในพื้นที่' },
      ],
      keyFeatures: [
        { title: 'บรรยากาศแบรนด์', bullets: ['ภาพและเลย์เอาต์ที่สะท้อนประสบการณ์การทานอาหาร', 'ตัวอักษรประณีตและโทนสีอบอุ่น', 'เล่าเรื่องราวของอาหารและวัฒนธรรม'] },
        { title: 'เมนูและการมาเยือน', bullets: ['เมนูที่ดูชัดเจน', 'ดูสาขา เวลา และช่องทางติดต่อได้ทันที', 'จองโต๊ะได้ง่าย'] },
        { title: 'พร้อมต้อนรับลูกค้า', bullets: ['เร็วบนมือถือที่ลูกค้าส่วนใหญ่ใช้', 'ทีมงานอัปเดตเนื้อหาได้', 'ตั้งค่า SEO พื้นฐานสำหรับการค้นหาในพื้นที่'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'F&B',
      client: 'Baan Khanitha Thai Cuisine',
      title: 'Website for a Renowned Thai Restaurant',
      desc: "We designed the UX/UI and built the website for Baan Khanitha Thai Cuisine, a well-known Thai restaurant, so that it carries the warmth and heritage of the place. Guests can read the menu, check locations and opening hours, and book a table easily, and basic SEO helps people nearby to find it.",
      duration: '2 months',
      servicesProvided: ['Website Development', 'UX/UI Design'],
      heroImage: '/images/case-studies/baan-khanitha/cover.jpg',
      challenge: "Baan Khanitha is a well-known Thai restaurant whose atmosphere and cooking are the heart of its reputation. The website needed to reflect that experience and make it easy to see the menu and find the way there, since most visitors are deciding where to eat and many are on a phone.",
      solution: "We designed around the restaurant's own character and built an elegant, easy-to-browse site for menus, locations and reservations, using refined typography and a warm palette to tell the story of the food and Thai culture, with content the team can update themselves.",
      overview: "This project covers UX/UI design and a website that carries the warmth and heritage of a leading Thai restaurant. We wanted the site to feel like being welcomed, rather than a page of facts about the restaurant.",
      approach: [
        { title: 'Discovery & Research', desc: 'We talked with the restaurant team about the occasions guests visit for and what the site should answer first, then set the scope and the way success will be judged.' },
        { title: 'UX/UI Design', desc: 'We designed wireframes and the visual interface so the menu, locations and booking are found at once, while keeping the warm feeling of the restaurant.' },
        { title: 'Website Development', desc: 'We built a website that is quick on mobile, works on every device and lets the team change menus or branch details on their own.' },
        { title: 'Testing & Launch', desc: 'We tested across devices and browsers before launch and handover, and checked the SEO basics for local search.' },
      ],
      keyFeatures: [
        { title: 'Brand Atmosphere', bullets: ['Imagery and layout that echo the dining experience', 'Refined typography and a warm palette', 'Storytelling about the cuisine and heritage'] },
        { title: 'Menu & Visit', bullets: ['Clear menu presentation', 'Location, hours and contact details at a glance', 'Easy path to book a table'] },
        { title: 'Ready for Guests', bullets: ['Fast on mobile, where most guests browse', 'Content the team can update', 'SEO foundations for local search'] },
      ],
    },
  },
  {
    slug: 'dsk',
    industryTag: 'Beauty & Aesthetics',
    result: 'เว็บไซต์ + CRM',
    year: '2025',
    th: {
      ...hTH,
      badge: 'ความงามและศัลยกรรม',
      client: 'DSK',
      title: 'เว็บไซต์ UX/UI และ AI CRM สำหรับคลินิกศัลยกรรมความงาม',
      desc: 'เราให้คำปรึกษาธุรกิจ ออกแบบเว็บไซต์และ UX/UI พร้อม CRM ที่มี AI ช่วย ให้ DSK ธุรกิจศัลยกรรมความงาม เว็บไซต์สร้างความไว้ใจให้คนที่กำลังตัดสินใจ ส่วน CRM รวมคำถามของลูกค้าไว้ที่เดียวและช่วยจัดลำดับการติดตาม',
      duration: '4 เดือน',
      servicesProvided: ['ให้คำปรึกษาธุรกิจ', 'ออกแบบเว็บไซต์', 'ออกแบบ UX/UI', 'CRM ที่มี AI ช่วย'],
      heroImage: '/images/case-studies/dsk/cover.jpg',
      challenge: 'DSK ธุรกิจศัลยกรรมความงาม ต้องการภาพลักษณ์ออนไลน์ที่ประณีตและน่าไว้ใจ พร้อมวิธีจัดการและติดตามลูกค้าที่สนใจให้ดีขึ้น การศัลยกรรมเป็นเรื่องที่คนคิดนาน ถ้าตอบช้าหรือลืมติดตาม ลูกค้าก็ไปหาที่อื่นได้ง่าย',
      solution: 'เราเริ่มจากให้คำปรึกษาธุรกิจ ว่าเว็บไซต์ควรช่วยเป้าหมายตรงไหน แล้วออกแบบเว็บไซต์และ UX/UI ที่ดูสง่างาม พร้อมเพิ่ม CRM ที่มี AI ช่วยจัดการและติดตามลูกค้า',
      overview: 'โปรเจกต์ของ DSK ประกอบด้วยการให้คำปรึกษาธุรกิจ ออกแบบเว็บไซต์และ UX/UI พร้อม CRM ที่มี AI ช่วย สำหรับธุรกิจศัลยกรรมความงาม เราเริ่มจากคุยเรื่องเป้าหมายและเส้นทางของลูกค้าก่อน แล้วค่อยลงมือออกแบบ',
      approach: [
        { title: 'ให้คำปรึกษาธุรกิจ', desc: 'เราให้คำปรึกษาเรื่องแผนดิจิทัล และบทบาทของเว็บไซต์ต่อเป้าหมายธุรกิจ รวมถึงจุดที่ลูกค้าอาจหลุดระหว่างทาง' },
        { title: 'ศึกษาธุรกิจและกลุ่มเป้าหมาย', desc: 'เราทำความเข้าใจบริการ กลุ่มลูกค้า และคำถามที่ลูกค้าถามบ่อย เพื่อกำหนดขอบเขตงานและวิธีวัดผล' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบ Wireframe และหน้าตาเว็บไซต์ ให้ดูสง่างามและอ่านง่าย พร้อมวางช่องทางสอบถามไว้ในจุดที่ลูกค้ากดได้ทันที' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่เร็ว ใช้ได้ทุกอุปกรณ์ และให้ทีมงานอัปเดตเนื้อหาบริการได้เอง' },
      ],
      keyFeatures: [
        { title: 'เว็บไซต์ที่สร้างความไว้ใจ', bullets: ['อัตลักษณ์ภาพที่สง่างาม เหมาะกับธุรกิจความงาม', 'แสดงบริการและข้อมูลอย่างชัดเจน', 'ช่องทางสอบถามและปรึกษาที่ใช้ง่าย'] },
        { title: 'CRM ที่มี AI ช่วย', bullets: ['รวมลูกค้าที่สนใจไว้ในที่เดียว', 'AI ช่วยคัดแยกและจัดลำดับการติดตาม', 'ติดต่อลูกค้าอย่างสม่ำเสมอ'] },
        { title: 'คำปรึกษาธุรกิจ', bullets: ['แผนดิจิทัลที่ตรงกับเป้าหมายธุรกิจ', 'คำแนะนำเรื่อง Customer Journey', 'แผนพัฒนาต่อยอดในอนาคต'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Beauty & Aesthetics',
      client: 'DSK',
      title: 'Website, UX/UI and AI-Assisted CRM for an Aesthetic Clinic',
      desc: "We provided business consulting, website design and UX/UI, plus an AI-assisted CRM, for DSK, an aesthetic surgery business. The website builds trust with people who are still deciding, while the CRM gathers every enquiry in one place and helps rank who to follow up first.",
      duration: '4 months',
      servicesProvided: ['Business Consulting', 'Website Design', 'UX/UI Design', 'AI-Assisted CRM'],
      heroImage: '/images/case-studies/dsk/cover.jpg',
      challenge: "DSK, an aesthetic surgery business, wanted a polished online presence that people can trust, along with a better way to manage and follow up interested customers. Cosmetic surgery is a decision people think about for a long time, and a slow reply or a forgotten follow-up sends them elsewhere.",
      solution: "We began with business consulting on what the website should achieve, then designed an elegant website and UX/UI and added an AI-assisted CRM that organises enquiries and supports follow-up.",
      overview: "DSK's project combined business consulting, website and UX/UI design, and an AI-assisted CRM for an aesthetic surgery business. We started by talking through goals and the customer's path, and only then began designing.",
      approach: [
        { title: 'Business Consulting', desc: 'We advised on digital strategy and what the website should do for business goals, including the points where prospective customers tend to drop away.' },
        { title: 'Discovery & Research', desc: 'We looked at the services, the audience and the questions customers ask most often, in order to set the scope and the success measures.' },
        { title: 'UX/UI Design', desc: 'We designed wireframes and the visual interface to look elegant and read easily, with the enquiry route within one tap of wherever a visitor is.' },
        { title: 'Website Development', desc: 'We built a fast, responsive website, with service content that the team can update on its own.' },
      ],
      keyFeatures: [
        { title: 'Trust-Building Website', bullets: ['Elegant visual identity suited to aesthetics', 'Clear presentation of services and information', 'Simple path to enquire or consult'] },
        { title: 'AI-Assisted CRM', bullets: ['Captures enquiries in one place', 'AI helps sort and prioritise follow-ups', 'Consistent customer communication'] },
        { title: 'Business Guidance', bullets: ['Digital strategy aligned with business goals', 'Recommendations on the customer journey', 'Roadmap for future improvements'] },
      ],
    },
  },
  {
    slug: 'admire',
    industryTag: 'Construction & Real Estate',
    result: 'เว็บไซต์ + CRM',
    year: '2025',
    th: {
      ...hTH,
      badge: 'ก่อสร้างและอสังหาริมทรัพย์',
      client: 'Admire',
      title: 'เว็บไซต์ UX/UI และ AI CRM สำหรับธุรกิจรับสร้างบ้าน',
      desc: 'เราออกแบบ UX/UI และพัฒนาเว็บไซต์ใหม่ให้ Admire ธุรกิจรับสร้างบ้าน โดยโชว์แบบบ้านและผลงานจริงด้วยภาพใหญ่ พร้อม CRM ที่มี AI ช่วยเก็บและติดตามทุกคำถามจากลูกค้า ให้ทีมขายรู้ว่าใครควรโทรกลับก่อน',
      duration: '4 เดือน',
      servicesProvided: ['ออกแบบ UX/UI', 'พัฒนาเว็บไซต์', 'CRM ที่มี AI ช่วย'],
      heroImage: '/images/case-studies/admire/cover.jpg',
      challenge: 'Admire รับสร้างบ้าน ซึ่งผู้ซื้อต้องใช้เวลาดูแบบบ้านและเปรียบเทียบผู้รับเหมาอยู่นาน ธุรกิจต้องการเว็บไซต์ที่โชว์ผลงาน และระบบที่ไม่ปล่อยให้ลูกค้าที่สนใจหลุดมือ เพราะระหว่างที่ลูกค้ากำลังเทียบหลายเจ้า เจ้าไหนตามต่ออย่างสม่ำเสมอ เจ้านั้นก็ได้เปรียบ',
      solution: 'เราออกแบบ UX/UI ที่เน้นแบบบ้านและผลงานจริง พัฒนาเว็บไซต์ให้เลือกดูตามสไตล์และโครงการได้ง่าย และเพิ่ม CRM ที่มี AI ช่วยเก็บและติดตามทุกคำถามจากลูกค้า ตั้งแต่เริ่มสนใจจนถึงเซ็นสัญญา',
      overview: 'โปรเจกต์ของ Admire ประกอบด้วยการออกแบบ UX/UI และพัฒนาเว็บไซต์ใหม่สำหรับธุรกิจรับสร้างบ้าน พร้อม CRM ที่มี AI ช่วยจัดการลูกค้าที่สนใจ เราให้เว็บไซต์ทำหน้าที่โชว์ฝีมือ และให้ CRM ทำหน้าที่ดูแลต่อหลังลูกค้าติดต่อเข้ามา',
      approach: [
        { title: 'ศึกษาธุรกิจและกลุ่มเป้าหมาย', desc: 'เราคุยกับทีมเรื่องแบบบ้านที่ขายดี คำถามที่ลูกค้าถามก่อนตัดสินใจ และวิธีที่ทีมขายตามลูกค้าอยู่ แล้วกำหนดขอบเขตงานและวิธีวัดผล' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบ Wireframe และหน้าตาเว็บไซต์ ให้ภาพแบบบ้านเป็นพระเอก และมีปุ่มขอคำปรึกษาในทุกหน้าสำคัญ' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่เร็ว ใช้ได้ทุกอุปกรณ์ และให้ทีมงานเพิ่มแบบบ้านหรือโครงการใหม่ได้เอง' },
        { title: 'เชื่อมระบบ AI และ CRM', desc: 'เราเพิ่ม CRM ที่มี AI ช่วยเก็บ จัดการ และติดตามลูกค้าที่สนใจอย่างสม่ำเสมอ พร้อมเตือนเมื่อถึงเวลาตามต่อ' },
      ],
      keyFeatures: [
        { title: 'โชว์แบบบ้านและผลงาน', bullets: ['ภาพใหญ่ของแบบบ้านและผลงานจริง', 'เลือกดูตามสไตล์และโครงการได้ง่าย', 'ช่องทางขอคำปรึกษาที่ชัดเจน'] },
        { title: 'CRM ที่มี AI ช่วย', bullets: ['ทุกคำถามจากลูกค้ารวมอยู่ในที่เดียว', 'AI ช่วยจัดลำดับความสำคัญและเตือนให้ติดตาม', 'เห็นสถานะตั้งแต่เริ่มสนใจจนถึงเซ็นสัญญา'] },
        { title: 'พร้อมเติบโต', bullets: ['เพิ่มแบบบ้านและโครงการใหม่ได้ง่าย', 'รวดเร็วและรองรับทุกอุปกรณ์', 'ตั้งค่า SEO พื้นฐานสำหรับการค้นหาบริการรับสร้างบ้าน'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Construction & Real Estate',
      client: 'Admire',
      title: 'Website, UX/UI and AI-Assisted CRM for a Home Builder',
      desc: "We designed the UX/UI and built a new website for Admire, a custom home builder, with large imagery of its house designs and finished projects. An AI-assisted CRM captures and follows up every enquiry, so the sales team knows who to call back first.",
      duration: '4 months',
      servicesProvided: ['UX/UI Design', 'Website Development', 'AI-Assisted CRM'],
      heroImage: '/images/case-studies/admire/cover.jpg',
      challenge: "Admire builds custom homes, and buyers spend a long time studying designs and comparing builders. The business needed a website that shows off its work and a system that does not let promising leads slip away, because while a customer is weighing several builders, the one that keeps following up steadily has the advantage.",
      solution: "We designed a UX/UI centred on the home designs and finished projects, built the website so people can browse by style and project, and added an AI-assisted CRM that captures and follows up every enquiry from first interest through to a signed contract.",
      overview: "Admire's project covers UX/UI design and a new website for a custom home builder, with an AI-assisted CRM to manage interested customers. The website's job is to show the craft, and the CRM's job is to look after people once they get in touch.",
      approach: [
        { title: 'Discovery & Research', desc: 'We talked with the team about the designs that sell best, the questions customers ask before deciding and how the sales team currently follows up, then set the scope and success measures.' },
        { title: 'UX/UI Design', desc: 'We designed wireframes and the visual interface so house photography takes the lead and a consultation button sits on every important page.' },
        { title: 'Website Development', desc: 'We built a fast, responsive website, with new designs and projects that the team can add on its own.' },
        { title: 'AI & CRM Integration', desc: 'We added a CRM with AI assistance that captures, organises and follows up enquiries consistently, and reminds the team when a follow-up is due.' },
      ],
      keyFeatures: [
        { title: 'Home Showcase', bullets: ['Large imagery for designs and finished homes', 'Easy browsing by style and project', 'Clear way to request a consultation'] },
        { title: 'AI-Assisted CRM', bullets: ['Every enquiry captured in one place', 'AI helps prioritise and remind follow-ups', 'Visibility from lead to contract'] },
        { title: 'Built to Grow', bullets: ['Add new designs and projects easily', 'Fast and responsive on every device', 'SEO foundations for home-building searches'] },
      ],
    },
  },
  {
    slug: 'meko-international-hospital',
    industryTag: 'Beauty & Aesthetics',
    result: 'แบรนด์ + เว็บไซต์',
    year: '2025',
    th: {
      ...hTH,
      badge: 'ความงามและศัลยกรรม',
      client: 'MEKO International Hospital',
      title: 'แบรนด์ เว็บไซต์ และกราฟิกสำหรับโรงพยาบาลศัลยกรรมความงาม',
      desc: 'เราออกแบบเว็บไซต์ UX/UI กราฟิก และ Brand CI ให้ MEKO International Hospital โรงพยาบาลศัลยกรรมความงามชื่อดัง ให้ทุกจุดที่คนไข้เห็นแบรนด์ ทั้งเว็บไซต์ สื่อโซเชียล และสื่อพิมพ์ มีหน้าตาไปทางเดียวกันและประณีตเท่ากับการบริการ',
      duration: '5 เดือน',
      servicesProvided: ['ออกแบบเว็บไซต์', 'ออกแบบ UX/UI', 'ออกแบบกราฟิก', 'Brand & CI'],
      heroImage: '/images/case-studies/meko-international-hospital/cover.jpg',
      challenge: 'MEKO International Hospital เป็นชื่อที่รู้จักในวงการศัลยกรรมความงาม ภาพลักษณ์ดิจิทัลและสื่อแบรนด์จึงต้องประณีตและน่าเชื่อถือเท่ากับบริการ ถ้าหน้าตาของเว็บ โซเชียล และสื่อพิมพ์ไม่ไปทางเดียวกัน คนไข้จะรู้สึกว่ามาตรฐานไม่คงที่',
      solution: 'เราทำอัตลักษณ์แบรนด์และกราฟิกควบคู่กับเว็บไซต์และ UX/UI เพื่อให้ผู้ใช้บริการพบประสบการณ์ที่เป็นแนวเดียวกันและประณีตในทุกช่องทาง พร้อมเทมเพลตที่ทีมงานนำไปใช้ต่อได้เอง',
      overview: 'โปรเจกต์ของ MEKO International Hospital ประกอบด้วยการออกแบบเว็บไซต์ UX/UI กราฟิก และ Brand CI สำหรับโรงพยาบาลศัลยกรรมความงามชื่อดัง เราเริ่มจากวางแบรนด์ให้ชัดก่อน แล้วค่อยขยายไปสู่เว็บไซต์และสื่อต่าง ๆ เพื่อให้ทุกอย่างอ้างอิงจากกติกาชุดเดียวกัน',
      approach: [
        { title: 'ศึกษาธุรกิจและกลุ่มเป้าหมาย', desc: 'เราทำความเข้าใจบริการ กลุ่มคนไข้ และสื่อที่โรงพยาบาลใช้อยู่ เพื่อกำหนดขอบเขตงานและวิธีวัดผล' },
        { title: 'พัฒนาแบรนด์และ CI', desc: 'เราทำอัตลักษณ์แบรนด์และแนวทางการใช้งาน ทั้งโลโก้ สี และตัวอักษร เพื่อให้ทุกจุดที่คนไข้พบเห็นเป็นแนวเดียวกัน' },
        { title: 'ออกแบบ UX/UI', desc: 'เราออกแบบ Wireframe และหน้าตาเว็บไซต์ ให้แสดงบริการและการรักษาอย่างชัดเจน และมีช่องทางนัดปรึกษาที่หาพบง่าย' },
        { title: 'พัฒนาเว็บไซต์', desc: 'เราพัฒนาเว็บไซต์ที่เร็ว ใช้ได้ทุกอุปกรณ์ และให้ทีมงานอัปเดตเนื้อหาได้เอง ส่วนงานกราฟิกทำเป็นเทมเพลตให้ใช้ซ้ำ' },
      ],
      keyFeatures: [
        { title: 'อัตลักษณ์แบรนด์ (CI)', bullets: ['แนวทางแบรนด์ทั้งโลโก้ สี และตัวอักษร', 'หน้าตาเป็นแนวเดียวกันทั้งดิจิทัลและสื่อพิมพ์', 'โทนภาพที่ประณีตและน่าเชื่อถือ'] },
        { title: 'เว็บไซต์และ UX/UI', bullets: ['แสดงบริการและการรักษาอย่างชัดเจน', 'ช่องทางสอบถามและนัดปรึกษาที่ใช้ง่าย', 'รวดเร็วและรองรับทุกอุปกรณ์'] },
        { title: 'งานกราฟิก', bullets: ['กราฟิกแคมเปญและโซเชียลมีเดีย', 'สื่อที่เข้ากับแนวทางแบรนด์', 'เทมเพลตที่ทีมงานนำไปใช้ซ้ำได้'] },
      ],
    },
    en: {
      ...hEN,
      badge: 'Beauty & Aesthetics',
      client: 'MEKO International Hospital',
      title: 'Brand, Website and Graphics for an Aesthetic Hospital',
      desc: "We designed the website and UX/UI, the graphics and the brand CI for MEKO International Hospital, a renowned aesthetic surgery hospital. Wherever patients meet the brand, on the website, social media or print, it looks like one identity and is as polished as the care itself.",
      duration: '5 months',
      servicesProvided: ['Website Design', 'UX/UI Design', 'Graphic Design', 'Brand & CI'],
      heroImage: '/images/case-studies/meko-international-hospital/cover.jpg',
      challenge: "MEKO International Hospital is a well-known name in aesthetic surgery, so its digital presence and brand materials had to feel as refined and trustworthy as the care it provides. If the website, social channels and print do not look alike, patients sense that the standard is uneven.",
      solution: "We developed the brand identity and graphics together with the website and UX/UI, so patients meet one consistent, polished experience across every channel, and supplied templates the team can keep using on its own.",
      overview: "MEKO International Hospital's project covers website design, UX/UI, graphic design and brand CI for a renowned aesthetic surgery hospital. We started by fixing the brand, then extended it into the website and other media, so everything refers back to a single set of rules.",
      approach: [
        { title: 'Discovery & Research', desc: 'We studied the services, the patient audience and the materials the hospital already uses, to set the scope and the success measures.' },
        { title: 'Brand & CI', desc: 'We developed the brand identity and its usage guidelines, covering logo, colour and typography, so every touchpoint a patient sees is consistent.' },
        { title: 'UX/UI Design', desc: 'We designed wireframes and the visual interface to present treatments and services clearly, with an easy-to-find route to book a consultation.' },
        { title: 'Website Development', desc: 'We built a fast, responsive website that the team can update, and turned the graphics work into reusable templates.' },
      ],
      keyFeatures: [
        { title: 'Brand Identity (CI)', bullets: ['Brand guidelines for logo, colour and typography', 'Consistent look across digital and print', 'Refined, trustworthy visual tone'] },
        { title: 'Website & UX/UI', bullets: ['Clear presentation of treatments and services', 'Simple paths to enquire and book a consultation', 'Responsive, fast on every device'] },
        { title: 'Graphic Design', bullets: ['Campaign and social graphics', 'Materials aligned with brand guidelines', 'Reusable templates for the team'] },
      ],
    },
  },
  {
    "slug": "dede",
    "industryTag": "Government & Energy",
    "result": "แอปมือถือและเว็บไซต์",
    "year": "2025",
    "th": {
      "badge": "พลังงานและภาครัฐ",
      "client": "DEDE",
      "title": "แอป DEDE สำหรับเช็กอินตรวจสอบ และเว็บไซต์",
      "desc": "แอปพลิเคชันที่ให้ผู้ตรวจสอบและรับรองการจัดการพลังงานถ่ายภาพและเช็กอินระบุเวลาขณะเข้าตรวจ พร้อมเว็บไซต์ของโครงการ ทำในฐานะพันธมิตรด้านการพัฒนาของ riddec",
      "duration": "ตามขอบเขตงาน",
      "servicesProvided": [
        "พัฒนาแอปมือถือ",
        "พัฒนาเว็บไซต์",
        "ออกแบบ UX/UI"
      ],
      "heroImage": "/images/case-studies/dede/cover.jpg",
      "challengeHeading": "โจทย์ของโปรเจกต์",
      "challenge": "ผู้ตรวจสอบและรับรองการจัดการพลังงานต้องเข้าตรวจรายงานการจัดการพลังงานที่โรงงานควบคุมและอาคารควบคุม จึงต้องมีวิธีที่เชื่อถือได้ว่าไปตรวจจริง และเห็นอะไรบ้าง โดยไม่ต้องเพิ่มงานเอกสารหน้างาน",
      "solutionHeading": "แนวทางที่เราทำ",
      "solution": "ในฐานะพันธมิตรด้านการออกแบบและพัฒนาของ riddec เราออกแบบและพัฒนาแอป “ดีดี” (DD App) สำหรับโครงการของ DEDE ให้ผู้ตรวจสอบถ่ายภาพและเช็กอินระบุเวลาขณะเข้าตรวจได้ในไม่กี่ขั้นตอน และทำเว็บไซต์ที่อธิบายโครงการและเป็นที่ให้ผู้ใช้ทำความเข้าใจได้ชัดเจน",
      "overviewHeading": "ภาพรวมโปรเจกต์",
      "overview": "โปรเจกต์นี้ของ DEDE ครอบคลุม: แอปพลิเคชันที่ให้ผู้ตรวจสอบและรับรองการจัดการพลังงานถ่ายภาพและเช็กอินระบุเวลาขณะเข้าตรวจ พร้อมเว็บไซต์ของโครงการ",
      "approachHeading": "แนวทางที่เราทำ",
      "approach": [
        {
          "title": "ศึกษาหน้างานจริง",
          "desc": "ทำความเข้าใจขั้นตอนการเข้าตรวจของผู้ตรวจสอบ เพื่อกำหนดขอบเขตและสิ่งที่ต้องบันทึก"
        },
        {
          "title": "ออกแบบ UX/UI",
          "desc": "ออกแบบหน้าจอที่ใช้ง่ายหน้างาน ขั้นตอนน้อย ปุ่มใหญ่และชัดเจน"
        },
        {
          "title": "พัฒนาแอปมือถือ",
          "desc": "พัฒนาแอปมือถือสำหรับผู้ตรวจสอบภาคสนาม ถ่ายภาพและเช็กอินระบุเวลาได้ในแอปเดียว"
        },
        {
          "title": "พัฒนาเว็บไซต์",
          "desc": "พัฒนาเว็บไซต์ที่ชัดเจน รองรับทุกอุปกรณ์ และทีมงานอัปเดตเนื้อหาได้ง่าย"
        }
      ],
      "keyFeaturesHeading": "ฟีเจอร์เด่น",
      "keyFeatures": [
        {
          "title": "ถ่ายภาพหน้างาน",
          "bullets": [
            "ถ่ายภาพในแอปขณะเข้าตรวจ",
            "ภาพผูกกับรายการตรวจนั้นโดยตรง",
            "ใช้ง่ายแม้ถือมือเดียว"
          ]
        },
        {
          "title": "เช็กอินระบุเวลา",
          "bullets": [
            "เช็กอินเมื่อเริ่มตรวจที่โรงงานควบคุมหรืออาคารควบคุม",
            "บันทึกเวลาเข้าตรวจพร้อมการเช็กอิน",
            "แสดงผลยืนยันชัดเจนว่าบันทึกสำเร็จ"
          ]
        },
        {
          "title": "เว็บไซต์ของโครงการ",
          "bullets": [
            "อธิบายว่าแอปมีไว้ทำอะไรและใครใช้",
            "หน้าเว็บชัดเจน รองรับทุกอุปกรณ์",
            "ทีมงานอัปเดตเนื้อหาได้ต่อเนื่อง"
          ]
        }
      ],
      "backLabel": "กลับไปหน้า Case Studies",
      "servicesLabel": "บริการที่ให้"
    },
    "en": {
      "badge": "Energy & Government",
      "client": "DEDE",
      "title": "DEDE Inspection Check-in App and Website",
      "desc": "A mobile app that lets energy management auditors and certifiers photograph and check in with a time stamp during on-site inspections, plus a website for the program. Delivered as design and development partner to riddec.",
      "duration": "Project-based",
      "servicesProvided": [
        "Mobile App Development",
        "Website Development",
        "UX/UI Design"
      ],
      "heroImage": "/images/case-studies/dede/cover.jpg",
      "challengeHeading": "The Challenge",
      "challenge": "Auditors and certifiers of energy management visit controlled factories and controlled buildings to inspect energy management reports. They need a dependable way to show that a visit happened and what was seen, without extra paperwork on site.",
      "solutionHeading": "Our Solution",
      "solution": "As design and development partner to riddec, we designed and built the DEDE (DD) app for a DEDE project so an inspector can take photos and check in with a recorded time while inspecting, in a few simple steps. We also built a website that explains the program and gives users a clear place to learn about it.",
      "overviewHeading": "Project Overview",
      "overview": "This project gave DEDE: A mobile app that lets energy management auditors and certifiers photograph and check in with a time stamp during on-site inspections, plus a website for the program.",
      "approachHeading": "Our Approach",
      "approach": [
        {
          "title": "Discovery & Research",
          "desc": "Studied how inspectors work on site to define the scope and what must be recorded."
        },
        {
          "title": "UX/UI Design",
          "desc": "Designed simple screens for use on site, with few steps and large, clear controls."
        },
        {
          "title": "Mobile App Development",
          "desc": "Built a mobile app for field inspectors with camera capture and time-stamped check-in."
        },
        {
          "title": "Website Development",
          "desc": "Built a clear, responsive website that explains the program and is easy for the team to update."
        }
      ],
      "keyFeaturesHeading": "Key Features",
      "keyFeatures": [
        {
          "title": "Photo Capture on Site",
          "bullets": [
            "Take photos inside the app during an inspection",
            "Photos stay attached to the inspection record",
            "Simple flow that works with one hand"
          ]
        },
        {
          "title": "Time-Stamped Check-in",
          "bullets": [
            "Check in when starting an inspection at a controlled factory or building",
            "The time of the visit is recorded with the check-in",
            "Clear confirmation so the inspector knows it worked"
          ]
        },
        {
          "title": "Program Website",
          "bullets": [
            "Explains what the app is for and who uses it",
            "Clear, responsive pages for any device",
            "Content the team can keep up to date"
          ]
        }
      ],
      "backLabel": "Back to Case Studies",
      "servicesLabel": "Services Provided"
    }
  },
  {
    slug: 'suda',
    industryTag: 'F&B',
    result: "แบรนด์ + เว็บไซต์",
    year: '2026',
    th: {
      ...hTH,
      badge: "F&B",
      client: "SUDA",
      title: "SUDA: แบรนด์และเว็บไซต์ร้านอาหารไทยที่ Bellevue รัฐวอชิงตัน",
      desc: "อัตลักษณ์แบรนด์และเว็บไซต์เปิดตัวของ SUDA ร้านอาหารไทยร่วมสมัยและค็อกเทลบาร์ที่ Bellevue รัฐวอชิงตัน ที่ตีความอาหารไทยใหม่บนรากเดิม",
      duration: "ช่วงก่อนเปิดร้าน",
      servicesProvided: [
        "อัตลักษณ์แบรนด์",
        "ออกแบบโลโก้",
        "ออกแบบเว็บไซต์",
        "พัฒนาเว็บไซต์"
      ],
      heroImage: "/images/case-studies/suda/cover.jpg",
      challenge: "SUDA เป็นร้านอาหารไทยเปิดใหม่ในเมืองที่มีร้านอาหารไทยอยู่แล้วหลายร้าน และเป็นส่วนหนึ่งของกลุ่มร้านอาหารไทยในพื้นที่ แบรนด์ต้องบอกให้ได้ว่าอาหารมาจากสูตรและรสชาติไทยดั้งเดิม แล้วเติมไอเดียใหม่ วัตถุดิบที่ไม่คาดคิด และกลิ่นอายแบบ Pacific Northwest โดยไม่ดูเหมือนเปลี่ยนเพียงเพื่อให้แตกต่าง และต้องมีหน้าเว็บให้คนพบก่อนวันเปิดร้าน เพื่อให้ลูกค้าหาที่อยู่พบและเริ่มติดตามร้านได้",
      solution: "เราวางอัตลักษณ์ไว้รอบประโยค \"Thai-rooted. Reimagined.\" โลโก้ตัวอักษรสีทองที่ออกแบบเฉพาะวางบนพื้นเขียวเข้ม มีลายเส้นพฤกษศาสตร์จางๆ อยู่ด้านหลังที่ชวนนึกถึงสมุนไพรและผลไม้ไทย ตัวอักษรเป็นเซอริฟเรียบหรูแบบ small caps เว็บไซต์ใช้หน้าตาเดียวกันตั้งแต่หน้าแรก คือภาพเต็มจอภาพเดียวของพริกแห้งในชามทำมือ ข้อความ \"Coming to Bellevue this fall\" ที่อ่านแล้วเข้าใจทันที และส่วนท้ายที่มีที่อยู่ อีเมลติดต่อ Instagram พร้อมลิงก์ไปร้านในเครือ",
      overview: "โปรเจกต์นี้ครอบคลุมอัตลักษณ์แบรนด์ โลโก้ และเว็บไซต์เปิดตัวของร้านที่ยังไม่เปิดให้บริการ โจทย์คือแนะนำมุมมองของ SUDA ด้วยข้อความไม่กี่บรรทัดและภาพที่แข็งแรงหนึ่งภาพ และเผื่อที่ไว้ให้ขยายเป็นเว็บที่มีเมนูและการจองเมื่อร้านเปิดแล้ว",
      approach: [
        {
          "title": "ทำความเข้าใจคอนเซปต์",
          "desc": "เราเริ่มจากวิธีที่ SUDA เล่าถึงตัวเอง คือสูตรและรสชาติดั้งเดิม ไอเดียใหม่ และไม่เปลี่ยนอะไรเพียงเพื่อให้ต่าง แล้วใช้เป็นเกณฑ์ตัดสินทุกการออกแบบ"
        },
        {
          "title": "ออกแบบอัตลักษณ์",
          "desc": "เราวาดโลโก้ เลือกชุดสีทองกับเขียวเข้ม ลายพฤกษศาสตร์ และกำหนดตัวอักษร ให้แบรนด์ดูอบอุ่นและประณีต ไม่ซ้ำกับหน้าตาร้านอาหารไทยทั่วไป"
        },
        {
          "title": "พัฒนาเว็บไซต์เปิดตัว",
          "desc": "เราแปลงอัตลักษณ์เป็นหน้าเว็บที่รองรับทุกหน้าจอ มีภาพถ่ายที่แข็งแรงหนึ่งภาพ ข้อความที่ชัดเจน และข้อมูลที่ลูกค้ามองหาเป็นอย่างแรก"
        }
      ],
      keyFeatures: [
        {
          "title": "แบรนด์ที่มีจุดยืน",
          "bullets": [
            "โลโก้ตัวอักษรสีทองที่ออกแบบเฉพาะ บนพื้นเขียวเข้ม",
            "ลายเส้นพฤกษศาสตร์เป็นพื้นหลังแบบเบาๆ",
            "ตัวอักษรเซอริฟแบบ small caps ทั้งเว็บไซต์"
          ]
        },
        {
          "title": "หน้าเปิดตัวที่ทำหน้าที่ครบ",
          "bullets": [
            "ภาพเต็มจอและข้อความบอกวันเปิดที่ชัดเจน",
            "ที่อยู่ อีเมลติดต่อ และลิงก์ Instagram",
            "ลิงก์ไปร้านอาหารไทยในเครือเดียวกัน",
            "รองรับตั้งแต่มือถือถึงเดสก์ท็อป"
          ]
        }
      ],
    },
    en: {
      ...hEN,
      badge: "F&B",
      client: "SUDA",
      title: "SUDA: Brand Identity and Website for a Thai Restaurant in Bellevue, WA",
      desc: "Brand identity and a launch website for SUDA, a contemporary Thai restaurant and cocktail bar in Bellevue, Washington, built around the idea of Thai food, reimagined.",
      duration: "Pre-opening phase",
      servicesProvided: [
        "Brand identity",
        "Logo design",
        "Website design",
        "Website development"
      ],
      heroImage: "/images/case-studies/suda/cover.jpg",
      challenge: "SUDA is a new Thai restaurant in a US city where Thai food is already well represented, and it belongs to a wider family of Thai restaurants in the area. The brand had to say that its cooking comes from traditional Thai recipes and flavours while adding new ideas, unexpected ingredients and Pacific Northwest influence, without sounding like it changes things just to be different. It also needed a web presence before opening day, so that guests could find the address and start following the restaurant.",
      solution: "We built the identity around the line \"Thai-rooted. Reimagined.\" A custom wordmark in gold sits on deep green, with a faint botanical line-art pattern behind it that nods to Thai herbs and fruit. Type is a refined serif in small caps. The website carries the same look from the first screen: one full-bleed photograph of dried chilli in a handmade bowl, a clear \"Coming to Bellevue this fall\" message, and a footer with the address, contact email and Instagram, plus links to the group's sister restaurants.",
      overview: "The project covered the brand identity, logo and a launch website for a restaurant that had not yet opened. The brief was to introduce SUDA's point of view in a few lines and one strong image, and to leave room to grow the site into a full menu and booking experience once the restaurant is open.",
      approach: [
        {
          "title": "Understand the concept",
          "desc": "We started from how SUDA describes itself: traditional recipes and flavours, new ideas, nothing changed just to be different. That became the test every design choice had to pass."
        },
        {
          "title": "Design the identity",
          "desc": "We drew the wordmark, chose a gold and deep-green palette and a botanical pattern, and set the type, so the brand feels warm and refined rather than like a generic Thai restaurant look."
        },
        {
          "title": "Build the launch website",
          "desc": "We turned the identity into a responsive page with one strong photograph, a clear message and the practical details guests look for first."
        }
      ],
      keyFeatures: [
        {
          "title": "A brand with a point of view",
          "bullets": [
            "Custom gold wordmark on deep green",
            "Botanical line-art pattern used as a quiet background",
            "Serif small-caps typography across the site"
          ]
        },
        {
          "title": "A launch page that does its job",
          "bullets": [
            "Full-bleed photograph and a clear opening message",
            "Address and contact email, with a link to Instagram",
            "Links to the group's sister Thai restaurants",
            "Responsive from phone to desktop"
          ]
        }
      ],
    },
  },
  {
    slug: 'folium',
    industryTag: 'E-Commerce',
    result: "เว็บไซต์ร้านค้าออนไลน์",
    year: '2026',
    th: {
      ...hTH,
      "badge": "E-Commerce",
      "client": "Folium Fine Jewelry",
      "title": "Folium: เว็บไซต์และร้านค้าออนไลน์ของแบรนด์จิวเวลรี่แฮนด์เมดจากแคลิฟอร์เนีย",
      "desc": "เว็บไซต์ร้านค้าออนไลน์บน Shopify ของ Folium แบรนด์เครื่องประดับชั้นสูงที่ Myles Ryan ช่างทองและนักออกแบบรางวัลชนะเลิศ แกะสลักด้วยมือทุกชิ้นในแคลิฟอร์เนียตอนเหนือ เล่าเรื่องแต่ละคอลเลกชันผ่านภาพและธรรมชาติ",
      "duration": "ออกแบบและพัฒนาครบทั้งเว็บไซต์",
      "servicesProvided": [
        "ออกแบบเว็บไซต์ (UX/UI)",
        "พัฒนาร้านค้าออนไลน์บน Shopify",
        "วางโครงสร้างคอลเลกชันและสินค้า",
        "หน้าสั่งทำพิเศษ (Bespoke)",
        "รองรับทุกหน้าจอ"
      ],
      "heroImage": "/images/case-studies/folium/cover.jpg",
      "challenge": "Folium เป็นแบรนด์เครื่องประดับชั้นสูงที่ทุกชิ้นเริ่มจากการสังเกตธรรมชาติ ทั้งใบไม้สี่แฉก เถาวัลย์ และดอกไม้ในหนังสือพฤกษศาสตร์โบราณ แล้วแกะสลักด้วยมือ เว็บไซต์ต้องขายของได้จริงเหมือนร้านค้าออนไลน์ทั่วไป แต่ต้องไม่ดูเหมือนแคตตาล็อกสินค้า คนที่เข้ามาควรรู้สึกถึงงานฝีมือ ความหมายของแต่ละคอลเลกชัน และตัวตนของช่างก่อนตัดสินใจซื้อ ทั้งยังต้องรองรับลูกค้าที่อยากสั่งทำชิ้นพิเศษ และร้านค้าที่เป็นตัวแทนจำหน่าย",
      "solution": "เราออกแบบเว็บไซต์ให้อ่านเหมือนนิตยสารแฟชั่น ภาพใหญ่ พื้นที่ว่างเยอะ และตัวอักษรเซอริฟเรียบหรู แต่ละคอลเลกชัน (Quadrafolium, Serpentis, Florilegia, Nectere) มีเรื่องเล่าของตัวเองบนหน้าแรก พาไปยังหน้าสินค้าได้ในคลิกเดียว เราพัฒนาร้านค้าบน Shopify ให้ตะกร้า การชำระเงิน และการจัดการสินค้าทำงานได้เต็มรูปแบบ เพิ่มหน้า Bespoke ที่อธิบายขั้นตอนสั่งทำ 5 ขั้น หน้าแนะนำช่าง หน้ากิจกรรมและงานแสดงสินค้า และหน้าสำหรับร้านตัวแทนจำหน่าย",
      "overview": "Folium มาจากคำละตินที่แปลว่า \"ใบไม้\" เป็นแบรนด์ของ Myles Ryan นักออกแบบรางวัลชนะเลิศ ช่างทองระดับมาสเตอร์ และ CEO ที่ทำงานจากแคลิฟอร์เนียตอนเหนือ งานของเขาผสานเทคนิคโบราณอย่างการแกะสลักด้วยมือเข้ากับความงามแบบร่วมสมัย เว็บไซต์จึงต้องเป็นทั้งร้านค้าและพื้นที่เล่าเรื่องของงานฝีมือไปพร้อมกัน",
      "approach": [
        {
          "title": "ทำความเข้าใจแบรนด์และงานฝีมือ",
          "desc": "เราศึกษาที่มาของแต่ละคอลเลกชันและสัญลักษณ์ที่ซ่อนอยู่ แล้วแปลงเป็นโทนภาพ น้ำเสียงข้อความ และลำดับการเล่าเรื่องบนหน้าแรก"
        },
        {
          "title": "ออกแบบ UX/UI แบบนิตยสาร",
          "desc": "เราจัดหน้าด้วยภาพใหญ่ ตัวอักษรเซอริฟ และพื้นที่ว่าง ให้เครื่องประดับเป็นพระเอกของทุกหน้า และออกแบบหน้ามือถือให้เลื่อนดูภาพได้ลื่นไม่แพ้เดสก์ท็อป"
        },
        {
          "title": "พัฒนาร้านค้าบน Shopify",
          "desc": "เราตั้งค่าคอลเลกชัน หมวดสินค้า (แหวน ต่างหู สร้อยคอ กำไล ชิ้นเดียวในโลก) ตะกร้า และการชำระเงิน ให้ทีม Folium เพิ่มและแก้สินค้าเองได้จากหลังบ้าน"
        },
        {
          "title": "เพิ่มหน้าที่ช่วยขาย",
          "desc": "เราทำหน้าสั่งทำพิเศษ หน้าแนะนำช่าง หน้ากิจกรรม และหน้าร้านตัวแทนจำหน่าย เพื่อพาลูกค้าที่ยังไม่พร้อมซื้อทันทีไปสู่การนัดคุยหรือไปดูของจริงที่หน้าร้าน"
        }
      ],
      "keyFeatures": [
        {
          "title": "เล่าเรื่องแต่ละคอลเลกชัน",
          "bullets": [
            "หน้าแรกพาชมทีละคอลเลกชันพร้อมเรื่องราวและที่มา",
            "ภาพเต็มจอและตัวอักษรเซอริฟแบบแบรนด์หรู",
            "คลิกจากเรื่องเล่าไปหน้าสินค้าได้ทันที"
          ]
        },
        {
          "title": "ร้านค้าออนไลน์ครบระบบ",
          "bullets": [
            "Shopify พร้อมตะกร้า การชำระเงิน และค้นหาสินค้า",
            "แยกหมวดแหวน ต่างหู สร้อยคอ กำไล และชิ้นเดียวในโลก",
            "ทีมแก้ไขสินค้าและคอลเลกชันเองได้"
          ]
        },
        {
          "title": "มากกว่าการขายหน้าเว็บ",
          "bullets": [
            "หน้า Bespoke อธิบายขั้นตอนสั่งทำ 5 ขั้น",
            "หน้ากิจกรรมและงานแสดงสินค้า",
            "หน้าร้านตัวแทนจำหน่ายและสมัครรับข่าวสาร"
          ]
        }
      ]
    
    },
    en: {
      ...hEN,
      "badge": "E-Commerce",
      "client": "Folium Fine Jewelry",
      "title": "Folium: Website and Online Store for a Handcrafted Fine Jewelry House in California",
      "desc": "A Shopify website and online store for Folium, the fine jewelry house of award-winning designer and master goldsmith Myles Ryan, whose hand-engraved jewels are made in Northern California and told through nature.",
      "duration": "Full website design and build",
      "servicesProvided": [
        "Website design (UX/UI)",
        "Shopify store development",
        "Collection and product structure",
        "Bespoke commission page",
        "Responsive on every screen"
      ],
      "heroImage": "/images/case-studies/folium/cover.jpg",
      "challenge": "Every Folium piece starts as an observation of nature, from a four-leaf form to a twisting vine or a bloom from a historic flower book, and is then engraved by hand. The website had to work as a real online store, but it could not feel like a product catalogue. Visitors needed to sense the craftsmanship, the meaning behind each collection and the artist himself before they buy. It also had to serve clients who want a custom piece, and the retailers who carry the line.",
      "solution": "We designed the site to read like a fashion editorial: large photography, generous white space and refined serif type. Each collection (Quadrafolium, Serpentis, Florilegia and Nectere) gets its own story on the home page and leads to its products in one click. We built the store on Shopify, with cart, checkout and product management fully working, and added a Bespoke page that explains the five-step commission process, an artist page, an events page for trunk shows and buying shows, and a page for retail partners.",
      "overview": "Folium takes its name from the Latin word for \"leaf\". It is the house of Myles Ryan, an award-winning designer, master goldsmith and CEO working from Northern California, who unites ancient techniques like hand engraving with a refined contemporary look. The website had to be a store and a place to tell the story of the craft at the same time.",
      "approach": [
        {
          "title": "Understand the brand and the craft",
          "desc": "We studied where each collection comes from and the symbols behind it, then turned that into the imagery, the tone of the copy and the order of the story on the home page."
        },
        {
          "title": "Editorial UX/UI",
          "desc": "We laid the pages out with large images, serif type and white space so the jewelry leads every screen, and designed the mobile layout to scroll through imagery as smoothly as desktop."
        },
        {
          "title": "Build the Shopify store",
          "desc": "We set up the collections, product types (rings, earrings, necklaces, bracelets and one-of-a-kind pieces), cart and checkout so the Folium team can add and edit products themselves."
        },
        {
          "title": "Add the pages that help sell",
          "desc": "We built the bespoke, artist, events and retail-partner pages, so clients who are not ready to buy online can book a conversation or see the pieces in person."
        }
      ],
      "keyFeatures": [
        {
          "title": "A story for every collection",
          "bullets": [
            "Home page walks through each collection and its origin",
            "Full-bleed imagery and luxury serif typography",
            "From story to product page in one click"
          ]
        },
        {
          "title": "A complete online store",
          "bullets": [
            "Shopify with cart, checkout and search",
            "Rings, earrings, necklaces, bracelets and one-of-a-kind pieces",
            "The team edits products and collections themselves"
          ]
        },
        {
          "title": "More than online sales",
          "bullets": [
            "Bespoke page explaining the five-step commission process",
            "Events page for trunk shows and buying shows",
            "Retail partners page and newsletter sign-up"
          ]
        }
      ]
    
    },
  },
  {
    slug: 'outsider-artist',
    industryTag: 'E-Commerce',
    result: "เว็บไซต์ร้านค้าออนไลน์",
    year: '2026',
    th: {
      ...hTH,
      "badge": "E-Commerce",
      "client": "Outsider Artist",
      "title": "Outsider Artist: ร้านค้าออนไลน์ของแบรนด์จิวเวลรี่เงินแท้ยูนิเซ็กซ์จากนิวยอร์ก",
      "desc": "ร้านค้าออนไลน์บน Shopify ของ Outsider Artist แบรนด์เครื่องประดับยูนิเซ็กซ์จากนิวยอร์ก ที่ทำเครื่องประดับเงินแท้ทรงประติมากรรมเหมือนเป็นส่วนต่อของอารมณ์และตัวตน",
      "duration": "ออกแบบและพัฒนาร้านค้าออนไลน์",
      "servicesProvided": [
        "ออกแบบเว็บไซต์ (UX/UI)",
        "พัฒนาร้านค้าออนไลน์บน Shopify",
        "ระบบโปรโมชันและป้ายส่วนลด",
        "ออกแบบประสบการณ์ช้อปบนมือถือ"
      ],
      "heroImage": "/images/case-studies/outsider-artist/cover.jpg",
      "challenge": "Outsider Artist ขายเครื่องประดับเงินแท้รีไซเคิลทรงเรขาคณิตที่ใส่ได้ทุกเพศ ภายใต้แนวคิด \"Jewelry as quiet armor\" ลูกค้าส่วนใหญ่ช้อปจากมือถือหลังเห็นแบรนด์บนโซเชียล ร้านจึงต้องดูเหมือนแบรนด์แฟชั่น ไม่ใช่ร้านค้าทั่วไป และในช่วงแคมเปญอย่าง Black Friday ต้องบอกส่วนลดหลายขั้นได้ชัด โดยไม่ทำให้หน้าเว็บรกจนเสียภาพลักษณ์",
      "solution": "เราออกแบบหน้าแรกให้เปิดด้วยภาพแฟชั่นเต็มจอ ตามด้วยสินค้าขายดี ป้ายส่วนลดบนการ์ดสินค้า และเส้นทางเข้าแต่ละหมวด (แหวน ต่างหู สร้อยคอ กำไล) บนมือถือมีแถบช้อปติดล่างจอ ให้ไปหน้าแรก หมวดสินค้า ตะกร้า และค้นหาได้ด้วยนิ้วเดียว ส่วนโปรโมชันตามยอดซื้อ (15%, 20%, 25%) แสดงทั้งในแถบประกาศ แบนเนอร์ และราคาบนการ์ดสินค้า",
      "overview": "Outsider Artist เป็นโปรเจกต์เครื่องประดับยูนิเซ็กซ์ในนิวยอร์ก ใช้เงินแท้ 925 รีไซเคิล มีประกันตลอดอายุการใช้งาน และออกแบบเองทุกชิ้นให้ใส่ได้หลายแบบ เว็บไซต์ต้องเล่าตัวตนของแบรนด์และขายของได้คล่องในเวลาเดียวกัน",
      "approach": [
        {
          "title": "ทำความเข้าใจแบรนด์",
          "desc": "เราเริ่มจากภาพลักษณ์แบบแฟชั่นและแนวคิด \"Life as art\" แล้วกำหนดโทนภาพ ตัวอักษร และสีขาวดำ ให้สินค้าเงินแท้ดูโดดเด่น"
        },
        {
          "title": "ออกแบบสำหรับมือถือก่อน",
          "desc": "เราออกแบบหน้ามือถือเป็นหลัก มีแถบช้อปติดล่างจอ การ์ดสินค้าที่เห็นราคาและส่วนลดชัด และปุ่มเลือกตัวเลือกสินค้าได้ทันที"
        },
        {
          "title": "พัฒนาร้านค้าบน Shopify",
          "desc": "เราตั้งค่าคอลเลกชัน ตัวเลือกวัสดุอย่างเงินและ Gold Vermeil ตะกร้า และการชำระเงิน ให้ทีมจัดการสินค้าเองได้"
        },
        {
          "title": "รองรับแคมเปญ",
          "desc": "เราทำแถบประกาศ แบนเนอร์ และป้ายส่วนลดที่ปรับตามแคมเปญได้ เช่น ส่วนลดตามยอดซื้อช่วง Black Friday"
        }
      ],
      "keyFeatures": [
        {
          "title": "ภาพลักษณ์แบบแบรนด์แฟชั่น",
          "bullets": [
            "ภาพแฟชั่นเต็มจอบนหน้าแรก",
            "โทนขาวดำที่ทำให้เครื่องประดับเงินเด่น",
            "ส่วน As Seen In และเรื่องราวของแบรนด์"
          ]
        },
        {
          "title": "ช้อปง่ายบนมือถือ",
          "bullets": [
            "แถบช้อปติดล่างจอ: หน้าแรก หมวด ตะกร้า ค้นหา",
            "การ์ดสินค้าแสดงราคาเดิม ราคาลด และตัวเลือกวัสดุ",
            "เลือกตัวเลือกและเพิ่มลงตะกร้าได้เร็ว"
          ]
        },
        {
          "title": "พร้อมสำหรับแคมเปญ",
          "bullets": [
            "ส่วนลดตามยอดซื้อหลายขั้น",
            "แถบประกาศจัดส่งฟรีและโปรโมชัน",
            "ฟอร์มสมัครรับข่าวสารและสิทธิพิเศษ"
          ]
        }
      ]
    
    },
    en: {
      ...hEN,
      "badge": "E-Commerce",
      "client": "Outsider Artist",
      "title": "Outsider Artist: Online Store for a Unisex Sterling Silver Jewelry Brand in New York",
      "desc": "A Shopify store for Outsider Artist, a unisex jewelry brand from New York that makes sculptural sterling silver pieces as extensions of emotion and identity.",
      "duration": "Online store design and build",
      "servicesProvided": [
        "Website design (UX/UI)",
        "Shopify store development",
        "Promotions and sale badges",
        "Mobile shopping experience"
      ],
      "heroImage": "/images/case-studies/outsider-artist/cover.jpg",
      "challenge": "Outsider Artist sells geometric, unisex jewelry in recycled sterling silver under the idea of \"jewelry as quiet armor\". Most customers shop on their phones after finding the brand on social media, so the store had to feel like a fashion label, not a generic shop. During campaigns like Black Friday it also had to show tiered discounts clearly without cluttering the brand.",
      "solution": "We designed a home page that opens on full-screen fashion imagery, followed by best sellers, sale badges on the product cards and clear paths into rings, earrings, necklaces and bracelets. On mobile a bar fixed to the bottom of the screen reaches home, categories, cart and search with one thumb. Tiered promotions (15%, 20%, 25%) show in the announcement bar, the banner and the prices on each card.",
      "overview": "Outsider Artist is a unisex jewelry project based in New York, working in recycled 925 sterling silver with a lifetime warranty and multi-wear designs made in-house. The website had to express the brand and sell smoothly at the same time.",
      "approach": [
        {
          "title": "Understand the brand",
          "desc": "We started from the fashion imagery and the idea of \"life as art\", then set the photography, type and black-and-white palette so the silver pieces stand out."
        },
        {
          "title": "Design mobile first",
          "desc": "We designed the phone layout first: a bottom shopping bar, product cards that show price and discount clearly, and option buttons right on the card."
        },
        {
          "title": "Build the Shopify store",
          "desc": "We set up collections, material options such as silver and gold vermeil, cart and checkout so the team can manage products themselves."
        },
        {
          "title": "Ready for campaigns",
          "desc": "We built the announcement bar, banners and sale badges so they can change with each campaign, such as spend-based discounts for Black Friday."
        }
      ],
      "keyFeatures": [
        {
          "title": "A fashion-label look",
          "bullets": [
            "Full-screen fashion imagery on the home page",
            "Black-and-white palette that lets the silver stand out",
            "As Seen In section and the brand story"
          ]
        },
        {
          "title": "Easy shopping on mobile",
          "bullets": [
            "Bottom bar: home, categories, cart, search",
            "Product cards with original price, sale price and material options",
            "Quick option selection and add to cart"
          ]
        },
        {
          "title": "Ready for campaigns",
          "bullets": [
            "Tiered, spend-based discounts",
            "Free-shipping and promotion announcement bar",
            "Newsletter sign-up for drops and offers"
          ]
        }
      ]
    
    },
  },
  {
    slug: 'tacori',
    industryTag: 'E-Commerce',
    result: "เว็บไซต์แบรนด์ + ร้านค้า",
    year: '2026',
    th: {
      ...hTH,
      "badge": "E-Commerce",
      "client": "Tacori",
      "title": "Tacori: เว็บไซต์แบรนด์แหวนหมั้นและจิวเวลรี่ระดับหรูจากลอสแอนเจลิส",
      "desc": "เว็บไซต์ของ Tacori แบรนด์แหวนหมั้น แหวนแต่งงาน และเครื่องประดับชั้นสูงที่ทำด้วยมือในลอสแอนเจลิสตั้งแต่ปี 1979 ออกแบบแบบนิตยสาร โหลดเร็ว และพาลูกค้าไปถึงร้านตัวแทนจำหน่าย",
      "duration": "ออกแบบและพัฒนาเว็บไซต์",
      "servicesProvided": [
        "ออกแบบเว็บไซต์ (UX/UI)",
        "พัฒนาเว็บไซต์ด้วย Next.js",
        "หน้าสินค้าและคู่มือของขวัญ",
        "ระบบนัดหมายและค้นหาบูทีค",
        "ปรับความเร็วและ SEO"
      ],
      "heroImage": "/images/case-studies/tacori/cover.jpg",
      "challenge": "Tacori เป็นแบรนด์แหวนหมั้นที่มีชื่อเสียงมายาวนาน สินค้าราคาสูงและลูกค้ามักใช้เวลาตัดสินใจนาน หลายคนดูออนไลน์แล้วไปลองของจริงที่ร้านตัวแทน เว็บไซต์จึงต้องทั้งสร้างแรงบันดาลใจด้วยภาพระดับแคมเปญ ให้ดูรายละเอียดสินค้าและราคาได้ครบ และพาลูกค้าไปนัดลองที่บูทีคได้ง่าย ทั้งหมดต้องโหลดเร็วแม้ภาพจะใหญ่และละเอียด",
      "solution": "เราออกแบบเว็บไซต์ให้เล่าเรื่องแบบนิตยสาร เปิดด้วยแคมเปญตามฤดูกาลอย่างคู่มือของขวัญช่วงเทศกาล แล้วพาไปสามหมวดหลัก: แหวนหมั้น แหวนแต่งงาน และเครื่องประดับ มีส่วนงานแกะสลักมือ แถบสินค้าแนะนำพร้อมราคาและตัวเลือกโลหะ และเรื่องราวงานฝีมือในลอสแอนเจลิส เราพัฒนาด้วย Next.js บน Vercel ให้ภาพใหญ่โหลดเร็ว และเพิ่มทางลัดไปบริการ Concierge ค้นหาบูทีค และนัดหมายจากแถบเมนูด้านบน",
      "overview": "Tacori ก่อตั้งในปี 1979 ทุกชิ้นทำด้วยมือโดยช่างฝีมือในลอสแอนเจลิส มีจุดเด่นที่รายละเอียดอย่างลายแกะมือและงานตกแต่งเฉพาะของแบรนด์ เว็บไซต์ต้องถ่ายทอดความประณีตนี้ และช่วยร้านตัวแทนจำหน่ายทั่วประเทศขายได้มากขึ้น",
      "approach": [
        {
          "title": "วางโครงเนื้อหา",
          "desc": "เราจัดเส้นทางหลักของลูกค้าเป็นสามหมวด คือแหวนหมั้น แหวนแต่งงาน และเครื่องประดับ แล้ววางแคมเปญตามฤดูกาลไว้ด้านบนให้เปลี่ยนได้ง่าย"
        },
        {
          "title": "ออกแบบแบบนิตยสาร",
          "desc": "เราใช้ภาพใหญ่ ตัวอักษรเซอริฟ และพื้นที่ว่าง ให้ความรู้สึกเหมือนเปิดนิตยสารแฟชั่น และออกแบบหน้ามือถือให้ภาพเต็มจอไม่แพ้เดสก์ท็อป"
        },
        {
          "title": "พัฒนาด้วย Next.js",
          "desc": "เราพัฒนาเว็บไซต์ด้วย Next.js บน Vercel ปรับภาพให้โหลดตามขนาดจอ และทำหน้าให้เร็วพอสำหรับลูกค้าที่เข้าจากโฆษณาและมือถือ"
        },
        {
          "title": "เชื่อมกับร้านค้าจริง",
          "desc": "เราเพิ่มบริการ Concierge ค้นหาบูทีค และนัดหมายลองสินค้า และเชื่อมการสมัครรับข่าวสารเข้ากับ Klaviyo"
        }
      ],
      "keyFeatures": [
        {
          "title": "เล่าเรื่องระดับแบรนด์หรู",
          "bullets": [
            "แคมเปญตามฤดูกาลเต็มจอบนหน้าแรก",
            "ส่วนงานแกะสลักมือและงานฝีมือในลอสแอนเจลิส",
            "ตัวอักษรเซอริฟและภาพระดับแคมเปญ"
          ]
        },
        {
          "title": "ดูสินค้าได้ครบ",
          "bullets": [
            "แหวนหมั้น แหวนแต่งงาน และเครื่องประดับ",
            "สินค้าแนะนำพร้อมราคาและตัวเลือกโลหะ",
            "คู่มือของขวัญสำหรับเธอ สำหรับเขา และวันครบรอบ"
          ]
        },
        {
          "title": "พาลูกค้าไปที่ร้าน",
          "bullets": [
            "บริการ Concierge",
            "ค้นหาบูทีคและร้านตัวแทน",
            "นัดหมายลองสินค้าและปรับแต่งแหวน"
          ]
        }
      ]
    
    },
    en: {
      ...hEN,
      "badge": "E-Commerce",
      "client": "Tacori",
      "title": "Tacori: Website for a Luxury Engagement Ring and Fine Jewelry House in Los Angeles",
      "desc": "The website for Tacori, a house of engagement rings, wedding bands and fine jewelry handcrafted in Los Angeles since 1979. Editorial, fast and built to bring clients to the boutiques.",
      "duration": "Website design and build",
      "servicesProvided": [
        "Website design (UX/UI)",
        "Next.js development",
        "Product pages and gift guide",
        "Appointments and boutique finder",
        "Performance and SEO"
      ],
      "heroImage": "/images/case-studies/tacori/cover.jpg",
      "challenge": "Tacori is a long-established engagement ring brand. Its pieces are high-value and clients take time to decide; many browse online and then try pieces on at a retailer. The website had to inspire with campaign-level imagery, show full product detail and pricing, and make it easy to book a boutique appointment, all while loading fast despite large, detailed images.",
      "solution": "We designed the site to tell its story like a magazine. It opens on a seasonal campaign such as the holiday gift guide, then leads into the three core categories: engagement rings, wedding bands and fine jewelry. It has a hand-engraving feature, a product rail with prices and metal options, and the story of the craftsmanship in Los Angeles. We built it with Next.js on Vercel so the large imagery loads quickly, and added shortcuts to Concierge, the boutique finder and appointments in the top bar.",
      "overview": "Tacori was founded in 1979, and every piece is handcrafted by artisans in Los Angeles, known for details like hand engraving and signature finishing. The website had to carry that craftsmanship and help retail partners across the country sell more.",
      "approach": [
        {
          "title": "Structure the content",
          "desc": "We organised the main journeys into three categories, engagement rings, wedding bands and fine jewelry, with a seasonal campaign at the top that is easy to swap."
        },
        {
          "title": "Editorial design",
          "desc": "We used large imagery, serif type and white space so the site feels like a fashion magazine, and made the mobile layout as image-led as desktop."
        },
        {
          "title": "Build with Next.js",
          "desc": "We built the site with Next.js on Vercel, served images sized to each screen, and kept pages fast for visitors arriving from ads and on phones."
        },
        {
          "title": "Connect to the real store",
          "desc": "We added Concierge, the boutique finder and try-on appointments, and connected the newsletter sign-up to Klaviyo."
        }
      ],
      "keyFeatures": [
        {
          "title": "Luxury-level storytelling",
          "bullets": [
            "Full-screen seasonal campaign on the home page",
            "Hand-engraving and Los Angeles craftsmanship stories",
            "Serif typography and campaign imagery"
          ]
        },
        {
          "title": "Complete product browsing",
          "bullets": [
            "Engagement rings, wedding bands and fine jewelry",
            "Featured products with prices and metal options",
            "Gift guide for her, for him and anniversaries"
          ]
        },
        {
          "title": "From website to boutique",
          "bullets": [
            "Concierge service",
            "Boutique and retailer finder",
            "Appointments to try on and customise a ring"
          ]
        }
      ]
    
    },
  },
]

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug)
}
