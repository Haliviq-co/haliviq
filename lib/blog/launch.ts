import type { Article } from '@/lib/blog-types'

// LINE facts checked 1 Jan 2027 against developers.line.biz, the LINE MINI App Policy
// and lineforbusiness.com/th/service/mini-app. US call rules: 18 U.S.C. 2511(2)(d), FCC 24-17.
export const launchArticles: Article[] = [
  {
    slug: 'line-mini-app-guide',
    cat: 'Technology',
    date: '2027-01-01',
    readMin: 6,
    tags: ['LINE MINI App', 'LIFF', 'LINE OA', 'Thailand'],
    related: ['shop-app-or-line-oa', 'clinic-booking-no-missed-appointments', 'thailand-pdpa-guide'],
    th: {
      title: `อยากทำ LINE MINI App ต้องเริ่มยังไง เอกสารอะไร ใครทำไม่ได้`,
      excerpt: `ตอนนี้ธุรกิจไทยสร้าง LINE MINI App ได้เองโดยไม่ต้องรอตรวจก่อน แต่ถ้าอยากได้ตรารับรองต้องยื่นเอกสารเพิ่ม สรุปขั้นตอนและข้อห้ามให้อ่านจบในที่เดียว`,
      metaTitle: `LINE MINI App เริ่มยังไง ใช้เอกสารอะไร ใครทำไม่ได้`,
      metaDescription: `ขั้นตอนทำ LINE MINI App สำหรับธุรกิจไทย แบบทั่วไปกับแบบได้ตรารับรองต่างกันตรงไหน ใช้เอกสารอะไร รอตรวจกี่วัน และธุรกิจแบบไหนที่ LINE ไม่ให้ทำ`,
      intro: `LINE MINI App คือหน้าร้านหรือระบบจองที่เปิดในแอป LINE ได้เลย ลูกค้าไม่ต้องโหลดอะไรเพิ่ม หลายคนยังเข้าใจว่าต้องขออนุญาต LINE ก่อนถึงจะทำได้ แต่กติกาเปลี่ยนไปแล้วตั้งแต่ 11 มีนาคม 2569 บทความนี้สรุปว่าตอนนี้ต้องทำอะไรบ้าง และเรื่องไหนที่ควรรู้ก่อนจ้างใครทำ`,
      sections: [
        {
          h: `มีสองแบบ: แบบทั่วไป กับแบบได้ตรารับรอง`,
          p: [
            `แบบทั่วไป (unverified) สร้างแล้วเปิดใช้ได้เลย ไม่ต้องรอ LINE ตรวจ ลูกค้าเข้าจากลิงก์ QR หรือปุ่มเมนูใน LINE OA ของร้าน`,
            `แบบได้ตรารับรอง (verified) ต้องยื่นให้ LINE ตรวจก่อน แล้วจะได้ความสามารถเพิ่ม เช่น ลูกค้าค้นเจอใน LINE และส่งข้อความยืนยันการจองให้ลูกค้าได้`,
          ],
          table: {
            head: [`เรื่อง`, `แบบทั่วไป`, `แบบได้ตรารับรอง`],
            rows: [
              [`ต้องรอตรวจก่อนเปิด`, `ไม่ต้อง`, `ต้อง`],
              [`เข้าจากลิงก์ QR และเมนู LINE OA`, `ได้`, `ได้`],
              [`ค้นเจอในช่องค้นหาของ LINE`, `ไม่ได้`, `ได้`],
              [`ส่งข้อความแจ้งเตือนงานบริการ เช่น ยืนยันจอง`, `ไม่ได้`, `ได้`],
              [`วางทางลัดไว้หน้าจอมือถือ`, `ไม่ได้`, `ได้`],
              [`ชื่อที่โชว์ด้านบน`, `ชื่อหน้ากับชื่อโดเมน`, `ชื่อแอปพร้อมตรารับรอง`],
            ],
          },
        },
        {
          h: `ร้านส่วนใหญ่ควรเริ่มแบบไหน`,
          p: [
            `ถ้าร้านมี LINE OA และมีลูกค้าเพิ่มเพื่อนไว้อยู่แล้ว เริ่มจากแบบทั่วไปได้เลย เพราะลูกค้ากดเข้าจากเมนูของร้าน ไม่ได้ค้นหาในช่องค้นหาของ LINE ใช้ไปสักพัก เห็นว่าลูกค้าใช้จริง ค่อยยื่นขอตรารับรอง`,
            `แต่ถ้างานหลักคือการจองคิว และอยากให้ระบบส่งข้อความยืนยันเข้า LINE ลูกค้าเองทุกครั้ง ให้เผื่อเวลาขอตรารับรองไว้ในแผนตั้งแต่แรก`,
          ],
        },
        {
          h: `ขอตรารับรองในไทย ต้องทำสองขั้น`,
          p: [
            `ขั้นแรก ยื่นขอเป็น Certified Provider คือให้ LINE ยืนยันว่าบริษัทเรามีตัวตนจริง LINE ระบุว่าใช้เวลาตรวจ 5 ถึง 7 วันทำการ`,
            `ขั้นที่สอง ผ่านขั้นแรกแล้วจึงยื่นตรวจตัวแอปได้ ใช้เวลาอีกราว 1 ถึง 2 สัปดาห์ สองขั้นนี้ยื่นพร้อมกันไม่ได้ และถ้าต้องแก้ไขก็จะนานกว่านี้ อย่าเพิ่งประกาศวันเปิดตัวจนกว่าจะผ่าน`,
          ],
          list: [
            `หนังสือรับรองบริษัทจากกรมพัฒนาธุรกิจการค้า`,
            `ใบสมัครที่ผู้มีอำนาจลงนามเซ็น`,
            `สำเนาบัตรประชาชนของผู้มีอำนาจลงนาม`,
            `ชื่อ provider ในระบบต้องตรงกับชื่อบริษัทที่จดทะเบียน`,
            `ลิงก์หน้านโยบายความเป็นส่วนตัว และชื่อบริษัทในนั้นต้องตรงกันด้วย`,
          ],
          quote: `อย่าเพิ่งประกาศวันเปิดตัว จนกว่าจะรู้ว่าแอปผ่านการตรวจแล้ว`,
        },
        {
          h: `ธุรกิจที่ LINE ไม่ให้ทำ MINI App`,
          p: [
            `เช็กข้อนี้ก่อนเสียเงินจ้างทำ นโยบายของ LINE ระบุธุรกิจที่ใช้ MINI App ไม่ได้ไว้ชัดเจน รายการเต็มยาวกว่านี้ ตัวอย่างที่เจอได้ในไทยคือ`,
          ],
          list: [
            `การพนัน`,
            `บุหรี่และบุหรี่ไฟฟ้า`,
            `สถานบันเทิงสำหรับผู้ใหญ่`,
            `ขายตรงหลายชั้น`,
            `ปล่อยเงินกู้ หาคู่ รับบริจาค และขายสัตว์ เว้นแต่ LINE อนุญาตเป็นกรณี`,
            `ที่ปรึกษาการลงทุน และสัมมนาพัฒนาตัวเอง`,
          ],
        },
        {
          h: `สามเรื่องที่พลาดแล้วต้องทำใหม่`,
          p: [
            `เรื่องแรก สร้างผิดช่อง ใน LINE มีระบบเก่าชื่อ LIFF ที่สร้างไว้ใต้ช่อง LINE Login ได้เหมือนกัน แต่ย้ายมาเป็น MINI App ไม่ได้ ต้องสร้างใหม่ในช่อง LINE MINI App ให้ถามคนทำตั้งแต่วันแรกว่าสร้างไว้ในช่องไหน`,
            `เรื่องที่สอง สร้างในบัญชีของคนรับจ้าง ช่องที่สร้างแล้วย้ายไป provider อื่นไม่ได้ จึงควรสร้างในชื่อบริษัทของเราเองตั้งแต่แรก แล้วค่อยเชิญคนทำเข้ามาช่วย`,
            `เรื่องที่สาม เชื่อข้อมูลที่ส่งมาจากมือถือลูกค้าโดยไม่ตรวจ ระบบหลังบ้านต้องตรวจกับ LINE ทุกครั้งว่าคนที่เข้ามาคือคนนั้นจริง ไม่อย่างนั้นอาจมีคนสวมชื่อคนอื่นมาดูแต้มหรือประวัติการจองได้`,
          ],
          cta: {
            text: `อยากรู้ว่าร้านคุณควรเริ่มจากแบบไหน เล่าให้เราฟังได้ว่าตอนนี้รับออเดอร์หรือจองคิวยังไง`,
            label: `ดูบริการทำ LINE Mini App`,
            path: `/services/line-mini-apps`,
          },
        },
      ],
      takeaways: [
        `ตั้งแต่ 11 มีนาคม 2569 ธุรกิจไทยสร้าง MINI App แบบทั่วไปได้เองโดยไม่ต้องรอตรวจ`,
        `แบบได้ตรารับรองต้องเป็น Certified Provider ก่อน แล้วค่อยยื่นตรวจแอป`,
        `เช็กรายชื่อธุรกิจต้องห้ามก่อนจ้างทำ`,
        `สร้างในชื่อบริษัทของเราเอง และสร้างในช่อง LINE MINI App ตั้งแต่แรก`,
      ],
      figCaption: `ลูกค้าเปิด LINE MINI App จากแชตหรือเมนูของร้าน โดยไม่ต้องโหลดแอปเพิ่ม`,
      faq: [
        { q: `มี LINE MINI App แล้วยังต้องมีเว็บไหม`, a: `ควรมี เพราะคนที่ยังไม่รู้จักร้านมักค้นใน Google ส่วน MINI App เหมาะกับลูกค้าที่รู้จักเราแล้วและกลับมาใช้ซ้ำ` },
        { q: `บุคคลธรรมดาที่ไม่มีบริษัททำได้ไหม`, a: `ทำแบบทั่วไปได้ นโยบายของ LINE อนุญาตบุคคลธรรมดาในไทย แต่แบบได้ตรารับรองต้องเป็นองค์กรที่มีเลขผู้เสียภาษี` },
        { q: `กติกาพวกนี้เปลี่ยนได้อีกไหม`, a: `ได้ ข้อมูลในบทความนี้ตรวจกับเอกสารของ LINE เมื่อ 1 มกราคม 2570 ก่อนยื่นจริงให้เปิดหน้าเอกสารของ LINE ดูอีกครั้ง` },
      ],
    },
    en: {
      title: `How to Launch a LINE MINI App in Thailand: Rules, Documents and Timing`,
      excerpt: `Businesses in Thailand can now publish a LINE MINI App without a review. Verified status still takes paperwork. Here are the steps, the limits and who is not allowed.`,
      metaTitle: `How to Launch a LINE MINI App in Thailand`,
      metaDescription: `Launch a LINE MINI App in Thailand: what you can publish without review, what verified status adds, the documents LINE asks for, timing and banned businesses.`,
      intro: `A LINE MINI App is a storefront or booking page that opens inside LINE, with nothing to install. Older guides say you need approval from LINE before you can build one in Thailand. That changed on 11 March 2026. This guide covers what you need now, and what to settle before you hire anyone to build it.`,
      sections: [
        {
          h: `Two types: unverified and verified`,
          p: [
            `An unverified MINI App can go live without a review by LINE. Customers open it from a link, a QR code or the menu in your LINE Official Account.`,
            `A verified MINI App goes through LINE's review first. In return it gets extras, such as showing up in LINE search and sending booking confirmations to customers.`,
          ],
          table: {
            head: [`What you get`, `Unverified`, `Verified`],
            rows: [
              [`Review before launch`, `No`, `Yes`],
              [`Opens from links, QR codes and your LINE OA menu`, `Yes`, `Yes`],
              [`Appears in LINE search`, `No`, `Yes`],
              [`Service messages, such as booking confirmations`, `No`, `Yes`],
              [`Shortcut on the phone's home screen`, `No`, `Yes`],
              [`Name shown at the top`, `Page title and domain`, `App name with a verified badge`],
            ],
          },
        },
        {
          h: `Which one to start with`,
          p: [
            `If you already have a LINE Official Account with followers, start unverified. Those customers will tap your menu, not search for you inside LINE. Apply for verification once you can see people using it.`,
            `If the main job is booking and you want LINE to send each customer a confirmation, put verification in the plan from day one.`,
          ],
        },
        {
          h: `Verification in Thailand has two steps`,
          p: [
            `First, apply to become a Certified Provider, which is how LINE confirms your company is real. LINE gives 5 to 7 business days for this.`,
            `Only then can you submit the app itself, which takes about another 1 to 2 weeks. You cannot do both at once, and corrections add time. Do not announce a launch date until the app has passed.`,
          ],
          list: [
            `Company registration certificate from Thailand's Department of Business Development`,
            `Application form signed by an authorised signatory`,
            `Copy of the signatory's ID card`,
            `A provider name that matches the registered company name`,
            `A privacy policy page that names the same company`,
          ],
          quote: `Do not announce a launch date until the app has passed review.`,
        },
        {
          h: `Businesses LINE does not allow`,
          p: [`Check this before you pay for development. LINE's policy lists the types of business that cannot use a MINI App. The full list is longer, but it includes:`],
          list: [
            `Gambling`,
            `Cigarettes and e-cigarettes`,
            `Adult bars and night clubs`,
            `Multi-level marketing`,
            `Lending, dating, fundraising and animal sales, unless LINE has recognised the business`,
            `Investment consulting and self-development seminars`,
          ],
        },
        {
          h: `Three mistakes that mean starting again`,
          p: [
            `Building in the wrong channel. An app made with LIFF, LINE's web app toolkit, under a LINE Login channel cannot be moved to a LINE MINI App channel. Ask your developer on day one which channel they are using.`,
            `Building in the developer's account. A channel cannot be moved to another provider later, so create it under your own company and invite the developer in.`,
            `Trusting data sent from the phone. Your server should check each customer's identity with LINE. Otherwise someone could pose as another customer and see their points or bookings.`,
          ],
          cta: {
            text: `Not sure which type fits? Tell us how you take orders or bookings today.`,
            label: `See our LINE Mini App service`,
            path: `/services/line-mini-apps`,
          },
        },
      ],
      takeaways: [
        `Since 11 March 2026, businesses in Thailand can publish an unverified MINI App without a review.`,
        `Verified status needs Certified Provider approval first, then a review of the app.`,
        `Check the list of banned businesses before paying for development.`,
        `Create the channel under your own company, as a LINE MINI App channel, from the start.`,
      ],
      figCaption: `Customers open a LINE MINI App from a chat or menu, with nothing to install.`,
      faq: [
        { q: `Do we still need a website?`, a: `Yes, in most cases. People who do not know you yet tend to search on Google. A MINI App suits customers who already know you and come back.` },
        { q: `Can an individual publish one without a company?`, a: `Yes, as an unverified MINI App. LINE's policy allows individuals in Thailand. Verified status is for organisations with a Thai tax ID.` },
        { q: `Could these rules change again?`, a: `Yes. We checked this article against LINE's own documents on 1 January 2027. Look at LINE's current pages again before you apply.` },
      ],
    },
  },
  {
    slug: 'vibe-coded-app-to-production',
    cat: 'Technology',
    date: '2027-01-01',
    readMin: 6,
    tags: ['Vibe coding', 'AI coding', 'Rebuild or repair', 'Production'],
    related: ['lovable-app-security-checklist', 'fix-lovable-app', 'before-hiring-web-developer-checklist'],
    th: {
      title: `แอปที่ให้ AI ทำ ใช้ต่อได้ไหม หรือต้องทำใหม่`,
      excerpt: `แอปที่ทำกับ AI เปิดดูแล้วสวย แต่จะให้ลูกค้าใช้จริงเลยได้ไหม ลองทดสอบเอง 5 ข้อ แล้วดูว่าควรซ่อมต่อ ทำใหม่บางส่วน หรือเริ่มใหม่ทั้งหมด`,
      metaTitle: `แอปที่ให้ AI ทำ ซ่อมต่อหรือทำใหม่ดี`,
      metaDescription: `ทำแอปเองด้วย AI แล้วอยากเปิดให้ลูกค้าใช้จริง ลองทดสอบเอง 5 ข้อโดยไม่ต้องเขียนโค้ดเป็น แล้วตัดสินใจว่าควรซ่อมต่อ ทำใหม่บางส่วน หรือเริ่มใหม่ทั้งหมด`,
      intro: `เดี๋ยวนี้ใครก็ทำแอปเองได้ด้วยการพิมพ์บอก AI ซึ่งดีมากสำหรับลองไอเดีย แต่แอปที่เราเปิดดูคนเดียว กับแอปที่เก็บชื่อ เบอร์ และเงินของลูกค้า เป็นคนละเรื่องกัน บทความนี้ช่วยตอบคำถามเดียว คือของที่ทำมาแล้ว ใช้ต่อได้ไหม หรือควรทำใหม่`,
      sections: [
        {
          h: `ทำไมตอนลองดี แต่พอใช้จริงมีปัญหา`,
          p: [
            `AI ทำหน้าจอได้เก่ง แต่เรื่องสำคัญหลายอย่างมองจากหน้าจอไม่เห็น เช่น ลูกค้าคนหนึ่งเปิดดูข้อมูลของอีกคนได้หรือเปล่า เน็ตหลุดตอนจ่ายเงินแล้วเกิดอะไรขึ้น หรือคนเข้าพร้อมกันเยอะๆ แล้วยังไหวไหม`,
            `อีกเรื่องคือเราสั่งทีละอย่าง AI ก็เติมโค้ดทีละก้อน นานไปเรื่องเดียวกันถูกเขียนไว้หลายที่ แก้ที่หนึ่งแล้วอีกที่ยังผิดอยู่`,
          ],
        },
        {
          h: `ทดสอบเอง 5 ข้อ ไม่ต้องเขียนโค้ดเป็น`,
          p: [`ใช้ข้อมูลปลอมในการทดสอบ แล้วจดไว้ว่าข้อไหนผ่าน ข้อไหนไม่ผ่าน`],
          list: [
            `สมัครสองบัญชี บัญชี A สร้างรายการไว้ แล้วคัดลอกลิงก์ไปเปิดในบัญชี B ต้องเปิดไม่ได้`,
            `ออกจากระบบ แล้วเปิดลิงก์เดิมอีกครั้ง ต้องเปิดไม่ได้เหมือนกัน`,
            `กดปุ่มสั่งซื้อหรือจองรัวๆ สองสามครั้ง ต้องได้รายการเดียว`,
            `ปิดเน็ตระหว่างบันทึก แล้วเปิดใหม่ ต้องรู้ว่าบันทึกสำเร็จหรือไม่`,
            `ลองกู้ข้อมูลสำรองกลับมาจริงๆ สักครั้ง ถ้าไม่รู้ว่าข้อมูลสำรองอยู่ไหน ถือว่าไม่ผ่าน`,
          ],
          quote: `ผ่านครบ 5 ข้อไม่ได้แปลว่าปลอดภัยทุกอย่าง แต่ถ้าไม่ผ่านข้อแรก อย่าเพิ่งเปิดให้ลูกค้าใช้`,
        },
        {
          h: `ซ่อมต่อ ทำใหม่บางส่วน หรือเริ่มใหม่`,
          p: [`ดูจากอาการที่เจอ ไม่ใช่ดูว่าโค้ดสวยหรือไม่สวย`],
          table: {
            head: [`สิ่งที่เจอ`, `ควรทำอะไร`],
            rows: [
              [`ปัญหาเป็นจุดๆ เช่น สิทธิ์เข้าดูข้อมูล หรือรหัสลับหลุด แต่ส่วนอื่นใช้ได้ดี`, `ซ่อมต่อ`],
              [`หน้าจอดี ลูกค้าชอบ แต่ระบบหลังบ้านหรือการจ่ายเงินมั่ว`, `เก็บหน้าจอไว้ ทำหลังบ้านใหม่`],
              [`แก้จุดหนึ่งแล้วพังอีกหลายจุด ซ้ำไปเรื่อยๆ`, `ให้คนมาดูก่อน มีโอกาสต้องทำใหม่`],
              [`ข้อมูลเก็บผิดแบบตั้งแต่ต้น เช่น แยกไม่ออกว่ารายการไหนของใคร`, `เริ่มใหม่ แล้วย้ายข้อมูลที่ใช้ได้มา`],
            ],
          },
        },
        {
          h: `ถ้าต้องทำใหม่ ของเดิมไม่เสียเปล่า`,
          p: [
            `แอปที่ทำไว้คือแบบที่ดีที่สุดที่จะส่งให้คนทำต่อ เพราะเห็นแล้วว่าอยากได้หน้าไหน ปุ่มไหน ขั้นตอนเป็นยังไง ไม่ต้องนั่งอธิบายกันจากศูนย์`,
            `ก่อนส่งต่อ ให้เตรียมสามอย่าง คือรายการว่าหน้าไหนใช้จริง หน้าไหนตัดทิ้งได้ ปัญหาที่เจอพร้อมวิธีทำให้เกิดซ้ำ และรายชื่อบริการที่แอปต่ออยู่ เช่น ระบบจ่ายเงินหรือฐานข้อมูล`,
          ],
        },
        {
          h: `สามเรื่องที่ต้องมี ก่อนลูกค้าคนแรกเข้ามา`,
          p: [
            `รหัสลับต้องไม่หลุด ถ้าเคยเผลอใส่รหัสของระบบจ่ายเงินหรือ AI ไว้ในหน้าเว็บ ให้ยกเลิกรหัสนั้นแล้วออกใหม่ก่อน แค่ลบออกจากโค้ดไม่พอ เพราะของเก่ายังค้างอยู่ในประวัติ`,
            `ตั้งเพดานค่าใช้จ่าย โดยเฉพาะแอปที่เรียก AI ทุกครั้งที่ลูกค้ากด ตั้งวงเงินและให้แจ้งเตือนไว้กับทุกบริการที่คิดเงินตามการใช้`,
            `ดูแลข้อมูลลูกค้าตาม PDPA เก็บเท่าที่ต้องใช้ บอกลูกค้าว่าเก็บไปทำอะไร และรู้ว่าถ้าข้อมูลรั่วจนอาจเกิดผลเสียกับลูกค้า ต้องแจ้งสำนักงานคุ้มครองข้อมูลส่วนบุคคลภายใน 72 ชั่วโมงหลังรู้เรื่อง`,
          ],
          cta: {
            text: `มีแอปที่ทำกับ AI ค้างอยู่ ส่งมาให้ดูได้ว่าควรซ่อมหรือทำใหม่`,
            label: `ดูบริการช่วยจบแอปที่ทำด้วย AI`,
            path: `/services/finish-your-vibe-coded-app`,
          },
        },
      ],
      takeaways: [
        `แอปที่ AI ทำเหมาะกับการลองไอเดีย แต่ต้องตรวจก่อนให้ลูกค้าใช้จริง`,
        `ทดสอบก่อนว่าลูกค้าคนหนึ่งเปิดดูข้อมูลของอีกคนไม่ได้`,
        `ปัญหาเป็นจุดๆ ให้ซ่อม ถ้าแก้แล้วพังวนไป ให้คนมาดูก่อนเสียเวลาเพิ่ม`,
        `ถ้าต้องทำใหม่ ของเดิมใช้เป็นแบบให้คนทำต่อได้`,
      ],
      figCaption: `จากแอปที่ลองทำเอง ผ่านด่านตรวจ แล้วจึงเปิดให้ลูกค้าใช้`,
      faq: [
        { q: `ให้ AI แก้เองทั้งหมดได้ไหม`, a: `AI ช่วยหาจุดเสี่ยงและเขียนชุดทดสอบได้ดี แต่ต้องมีคนตรวจผล เพราะ AI ไม่รู้ว่าข้อมูลไหนของเราเป็นความลับ หรือใครควรเห็นอะไร` },
        { q: `มีลูกค้าใช้อยู่แล้ว ต้องปิดก่อนไหม`, a: `ถ้าพบว่าลูกค้าเห็นข้อมูลของกันและกันได้ ให้ปิดส่วนนั้นก่อน ถ้าเป็นเรื่องอื่น ให้สำรองข้อมูลแล้วแก้ตามลำดับความเสี่ยง` },
      ],
    },
    en: {
      title: `Your AI-Built App Works in the Demo. Repair It or Rebuild It?`,
      excerpt: `Five tests you can run without reading code, and a simple way to decide whether an AI-built app should be repaired, partly rebuilt or started again before launch.`,
      metaTitle: `Vibe-Coded App to Production: Repair or Rebuild?`,
      metaDescription: `Taking a vibe-coded app to production? Run five tests that need no coding, then decide whether to repair it, rebuild the back end or start again before launch.`,
      intro: `You can now build a working app by describing it to an AI tool. That is a great way to test an idea. An app that holds customers' names, phone numbers and payments is a different job. This guide answers one question: can you keep what you have, or should you rebuild it?`,
      sections: [
        {
          h: `Why it works in the demo and fails with customers`,
          p: [
            `AI tools are good at screens. What matters most after launch is often invisible on screen: whether one customer can open another's records, what happens if the connection drops during payment, and whether the app copes with many people at once.`,
            `There is also the way these apps grow. Each prompt adds another piece of code, so the same rule can end up written in several places. You fix it in one and it is still wrong in the others.`,
          ],
        },
        {
          h: `Five tests you can run without reading code`,
          p: [`Use made-up data, and write down which tests pass and which fail.`],
          list: [
            `Create two accounts. Make a record in account A, copy its link and open it in account B. It should not open.`,
            `Sign out and open the same link. It should not open then either.`,
            `Tap the order or booking button several times quickly. You should get one record, not three.`,
            `Turn off the internet while saving, then reconnect. The app should make clear whether it saved.`,
            `Restore a backup for real, once. If you do not know where the backup is, count that as a fail.`,
          ],
          quote: `Passing all five does not prove an app is safe. Failing the first one means it is not ready for customers.`,
        },
        {
          h: `Repair, rebuild part of it, or start again`,
          p: [`Decide from the problems you can see, not from whether the code looks tidy.`],
          table: {
            head: [`What you see`, `What to do`],
            rows: [
              [`Separate faults, such as missing permission checks or an exposed key, and the rest works`, `Repair it`],
              [`People like the screens, but the data or payments behind them are unreliable`, `Keep the screens, rebuild the back end`],
              [`Every fix breaks something else, again and again`, `Get it reviewed first; a rebuild is likely`],
              [`Data was stored wrongly from the start, so you cannot tell whose record is whose`, `Start again and move over the data you can trust`],
            ],
          },
        },
        {
          h: `A rebuild does not waste what you made`,
          p: [
            `Your prototype is the best brief a developer could ask for. It shows the screens, the buttons and the order of steps, so nobody has to start from a blank page.`,
            `Before you hand it over, prepare three things: which screens people really use and which can go, the problems you found with steps to repeat them, and every outside service the app connects to, such as payments or a database.`,
          ],
        },
        {
          h: `Three things to have in place before the first customer`,
          p: [
            `No exposed keys. If a payment or AI key was ever in your web page or code repository, revoke it and issue a new one first. Deleting it from the code is not enough, because it stays in the history.`,
            `A spending limit. This matters most if the app calls an AI model each time someone taps a button. Set a cap and an alert with every service that bills by use.`,
            `A plan for customer data. Collect only what you need, tell people why, and know who you must notify if it leaks. The rules depend on where your customers live, so check them before launch.`,
          ],
          cta: {
            text: `Have an AI-built app that is almost there? Show it to us and we will tell you whether to repair or rebuild.`,
            label: `Finish your AI-built app`,
            path: `/services/finish-your-vibe-coded-app`,
          },
        },
      ],
      takeaways: [
        `AI-built apps are great for testing ideas, but need checking before customers use them.`,
        `First, make sure one customer cannot open another customer's records.`,
        `Repair separate faults. If every fix breaks something else, get a review before spending more time.`,
        `If you rebuild, the prototype becomes the brief.`,
      ],
      figCaption: `From a prototype, through the checks, to an app customers can use.`,
      faq: [
        { q: `Can AI fix all of this by itself?`, a: `It can help find risks and write tests. Someone still has to check the result, because the AI does not know which of your data is private or who should see what.` },
        { q: `Customers already use it. Should we take it offline?`, a: `If customers can see each other's data, take that part offline now. For anything else, back up first and fix things in order of risk.` },
      ],
    },
  },
  {
    slug: 'ai-receptionist-which-calls',
    cat: 'AI',
    date: '2027-01-01',
    readMin: 6,
    tags: ['AI receptionist', 'AI voice agent', 'Phone calls', 'Small business'],
    related: ['ai-for-small-shops', 'clinic-booking-no-missed-appointments', 'ai-agent-guardrails'],
    th: {
      title: `ให้ AI รับโทรศัพท์แทน สายไหนควรให้รับ สายไหนต้องเป็นคน`,
      excerpt: `AI รับสายช่วยได้มากตอนคนไม่ว่างหรือร้านปิดแล้ว แต่ไม่ใช่ทุกสาย ดูว่าสายแบบไหนเหมาะ แบบไหนต้องโอนให้คน และต้องลองอะไรก่อนเปิดใช้จริง`,
      metaTitle: `AI รับสายโทรศัพท์ สายไหนให้ AI รับ สายไหนต้องเป็นคน`,
      metaDescription: `คลินิก ร้านอาหาร และโรงแรมที่รับโทรศัพท์ไม่ทัน ใช้ AI รับสายแทนได้แค่ไหน สายแบบไหนควรโอนให้คน เรื่องที่ต้องระวังกับภาษาไทย และวิธีลองก่อนเปิดจริง`,
      intro: `ลูกค้าหลายคนยังชอบโทรมากกว่าพิมพ์ โดยเฉพาะตอนรีบหรืออยากจองคิว แต่ร้านมักรับไม่ทัน เพราะมือไม่ว่างหรือปิดร้านแล้ว AI ที่รับสายและคุยภาษาไทยได้ช่วยตรงนี้ได้ ถ้าเลือกงานให้ถูก บทความนี้ช่วยแยกว่าสายไหนให้ AI รับ สายไหนต้องเป็นคน`,
      sections: [
        {
          h: `สายไหนให้ AI รับ สายไหนให้คนรับ`,
          p: [`หลักง่ายๆ คือ ถ้าคำตอบมีอยู่ในระบบแล้ว AI รับได้ ถ้าต้องใช้ใจฟังหรือต้องตัดสินใจ ให้คนรับ`],
          table: {
            head: [`สายแบบนี้`, `ใครควรรับ`],
            rows: [
              [`จองคิว เลื่อนนัด`, `AI`],
              [`ถามเวลาเปิดปิด ที่จอดรถ ราคาที่ประกาศไว้`, `AI`],
              [`ถามว่าของส่งถึงไหน`, `AI`],
              [`โทรมาตอนร้านปิด`, `AI จดเรื่องไว้ ให้คนโทรกลับ`],
              [`ร้องเรียน โกรธ หรือเสียใจ`, `คน`],
              [`อาการป่วย ผลตรวจ เรื่องเงิน เรื่องกฎหมาย`, `คน`],
              [`ขอลดราคา ขอคืนเงินกรณีพิเศษ`, `คน`],
            ],
          },
          quote: `AI รับสายที่ดี ไม่ใช่ตัวที่รับได้ทุกสาย แต่เป็นตัวที่รู้ว่าเมื่อไรต้องโอนให้คน`,
        },
        {
          h: `ภาษาไทยทางโทรศัพท์ พลาดตรงไหนบ่อย`,
          p: [
            `ชื่อคน เบอร์โทร และเลขออเดอร์คือจุดที่ต้องระวังที่สุด ผิดตัวเดียวก็กลายเป็นคนละเรื่อง วิธีกันพลาดคือให้ AI ทวนทุกครั้ง เช่น "ขอทวนนะคะ วันเสาร์ บ่ายสองโมง คุณสมชาย ถูกต้องไหมคะ" แล้วส่งข้อความยืนยันตามไปอีกที`,
            `ตอนทดสอบ ให้ลองแบบที่ลูกค้าพูดจริง ทั้งพูดเร็ว พูดไทยปนอังกฤษ พูดสำเนียงใต้หรืออีสาน และโทรจากที่เสียงดังอย่างตลาดหรือริมถนน ถ้าลองแต่ในห้องเงียบ จะไม่เห็นปัญหา`,
          ],
        },
        {
          h: `โอนให้คนยังไงไม่ให้ลูกค้าหงุดหงิด`,
          p: [`ลูกค้าไม่ได้โกรธเพราะเจอ AI แต่โกรธเพราะเจอ AI ที่วนอยู่กับที่และขอคุยกับคนไม่ได้ ตกลงกติกาพวกนี้ไว้ก่อนเปิดใช้`],
          list: [
            `ลูกค้าพูดว่า "ขอคุยกับคน" เมื่อไร โอนทันที`,
            `AI ฟังไม่เข้าใจสองครั้งติดกัน ให้โอน ไม่ถามซ้ำรอบที่สาม`,
            `โอนพร้อมสรุปเรื่องที่คุยมา ลูกค้าจะได้ไม่ต้องเล่าใหม่`,
            `ถ้าไม่มีคนว่าง ให้จดเบอร์ไว้ และบอกตรงๆ ว่าจะโทรกลับเมื่อไร`,
          ],
        },
        {
          h: `บอกลูกค้าตรงๆ ว่าเป็น AI และอัดเสียงไหม`,
          p: [
            `ให้บอกตั้งแต่ประโยคแรกว่าเป็นระบบอัตโนมัติ และถ้าอัดเสียงก็บอกว่าอัดไว้ทำอะไร เสียงของลูกค้าเป็นข้อมูลส่วนบุคคลตาม PDPA จึงควรเก็บเท่าที่ต้องใช้ กำหนดว่าจะลบเมื่อไร และจำกัดว่าใครเปิดฟังได้`,
            `ถ้าเป็นคลินิกหรือโรงพยาบาล ต้องระวังกว่าปกติ ข้อมูลสุขภาพเป็นข้อมูลอ่อนไหว โดยทั่วไปต้องได้รับความยินยอมชัดแจ้งก่อนเก็บ ควรถามผู้รู้กฎหมายก่อนเปิดใช้`,
          ],
        },
        {
          h: `เริ่มจากงานเดียวก่อน แล้วดูตัวเลข`,
          p: [
            `งานแรกที่เหมาะคือสายนอกเวลาทำการ เพราะเดิมสายพวกนี้ไม่มีคนรับอยู่แล้ว ก่อนเริ่ม ให้จดไว้สักสองสัปดาห์ว่าพลาดกี่สาย จะได้มีตัวเลขไว้เทียบ`,
            `พอเปิดใช้แล้ว อย่าดูแค่ว่า AI รับได้กี่สาย ให้ดูสี่อย่างนี้`,
          ],
          list: [
            `กี่สายที่จบเรื่องโดยลูกค้าไม่ต้องโทรซ้ำ`,
            `จองได้กี่คิว และมาจริงกี่คน`,
            `โอนให้คนกี่สาย เพราะอะไร`,
            `สายที่ลูกค้าวางกลางคัน ให้ฟังย้อนหลังทุกอาทิตย์ เพราะเป็นจุดที่ต้องแก้ก่อน`,
          ],
          cta: {
            text: `อยากลองฟังว่า AI รับสายของร้านคุณจะคุยแบบไหน เล่าให้เราฟังได้ว่าลูกค้ามักโทรมาเรื่องอะไร`,
            label: `ดูบริการ AI รับสาย`,
            path: `/services/ai-voice-agents`,
          },
        },
      ],
      takeaways: [
        `ให้ AI รับสายจอง คำถามซ้ำๆ เช็กสถานะ และสายนอกเวลา`,
        `สายร้องเรียน สุขภาพ เงิน และกฎหมาย ให้คนรับ`,
        `ให้ AI ทวนชื่อ วันเวลา และตัวเลขทุกครั้ง`,
        `บอกลูกค้าแต่แรกว่าเป็น AI และขอคุยกับคนได้ตลอด`,
        `เริ่มจากงานเดียว แล้วดูว่าจบเรื่องได้จริงกี่สาย`,
      ],
      figCaption: `สายที่ตอบได้จากระบบให้ AI รับ ส่วนสายที่ต้องตัดสินใจโอนให้คน`,
      faq: [
        { q: `ลูกค้าจะไม่พอใจไหมที่เจอ AI`, a: `ขึ้นกับว่าได้เรื่องเร็วไหมและขอคุยกับคนได้ง่ายไหม บอกตรงๆ ตั้งแต่ต้น ตอบให้ไว และโอนทันทีเมื่อลูกค้าขอ` },
        { q: `ใช้เบอร์ร้านเดิมได้ไหม`, a: `ส่วนใหญ่ได้ ขึ้นกับผู้ให้บริการโทรศัพท์หรือตู้สาขาที่ใช้อยู่ ให้เช็กก่อนเริ่มงาน` },
        { q: `ต้องอัดเสียงทุกสายไหม`, a: `ไม่จำเป็น ถ้าแค่ต้องการรายการจอง เก็บเฉพาะข้อมูลการจองก็พอ ถ้าอัดเสียง ให้บอกลูกค้าและกำหนดวันลบ` },
      ],
    },
    en: {
      title: `AI Receptionist: Which Calls Should It Answer, and Which Need a Person?`,
      excerpt: `An AI receptionist helps when staff are busy or you are closed, but not with every call. See which calls suit it, when to hand over, and what to test first.`,
      metaTitle: `AI Receptionist: Which Calls Should It Answer?`,
      metaDescription: `Which calls an AI receptionist should answer, which need a person, how to hand over without annoying callers, US call recording rules, and what to test first.`,
      intro: `Plenty of customers would still rather call than type, above all when they are in a hurry or want to book. Small teams miss those calls because their hands are full or they have closed for the day. An AI receptionist can help if you give it the right calls. This guide shows you how to split them.`,
      sections: [
        {
          h: `Which calls go to AI and which go to a person`,
          p: [`A simple rule: if the answer is already in your system, AI can take the call. If it needs sympathy or judgment, a person should.`],
          table: {
            head: [`Type of call`, `Who should answer`],
            rows: [
              [`Booking or moving an appointment`, `AI`],
              [`Opening hours, parking, published prices`, `AI`],
              [`Where is my order?`, `AI`],
              [`Calls after closing time`, `AI takes the details, a person calls back`],
              [`Complaints, or an upset caller`, `A person`],
              [`Symptoms, test results, money or legal problems`, `A person`],
              [`Discounts and special refunds`, `A person`],
            ],
          },
          quote: `A good AI receptionist does not take every call. It knows when to pass one on.`,
        },
        {
          h: `Where phone calls go wrong`,
          p: [
            `Names, phone numbers and order numbers need the most care, because one wrong digit changes everything. Have the AI read them back each time: "Just to confirm, Saturday at 2 pm, for Sam Lee. Is that right?" Then send a text to confirm.`,
            `Test it the way customers really call: fast talkers, different accents, switching between languages, a busy street or a car on speakerphone. If you only test in a quiet room, you will not find the problems.`,
          ],
        },
        {
          h: `How to hand over without annoying callers`,
          p: [`What makes callers angry is an AI that goes in circles and will not let them reach a person. Agree on these rules before you switch it on.`],
          list: [
            `When a caller asks for a person, transfer right away.`,
            `If the AI fails to understand twice in a row, transfer. Do not ask a third time.`,
            `Pass on a summary, so the caller does not have to start over.`,
            `If nobody is free, take a number and say honestly when someone will call back.`,
          ],
        },
        {
          h: `Say it is AI, and know the US rules on recording and calling`,
          p: [
            `Tell callers in the first sentence that they are talking to an automated assistant. If you record, say so and say why.`,
            `Recording: US federal law allows it when one person on the call agrees, but some states are stricter. In California, everyone on a confidential call must agree. Telling every caller at the start is the safer habit when customers call from different states.`,
            `Calling out is different from answering. The FCC ruled in 2024 that AI voices count as artificial voices under federal robocall law, so you generally need a person's consent before an AI calls them, and written consent for marketing calls. This is general information, not legal advice. Health care and other regulated businesses should check with a lawyer first.`,
          ],
        },
        {
          h: `Start with one job and watch the numbers`,
          p: [
            `After-hours calls are a good first job, because nobody was answering them anyway. Before you start, count missed calls for two weeks so you have something to compare with.`,
            `Once it is live, do not stop at how many calls it answered. Look at these:`,
          ],
          list: [
            `How many calls were settled without the customer calling again`,
            `How many bookings were made, and how many people showed up`,
            `How many calls went to a person, and why`,
            `Calls where the customer hung up partway. Review these every week and fix them first.`,
          ],
          cta: {
            text: `Want to know how an AI receptionist would handle your calls? Tell us what people usually ring about.`,
            label: `See our AI receptionist service`,
            path: `/services/ai-voice-agents`,
          },
        },
      ],
      takeaways: [
        `Give AI the bookings, repeat questions, order status and after-hours calls.`,
        `Keep complaints, health, money and legal matters with a person.`,
        `Have it read back names, dates and numbers every time.`,
        `Say it is AI from the start, and let callers reach a person at any point.`,
        `Start with one job and measure how many calls are really settled.`,
      ],
      figCaption: `Calls your system can answer go to AI. Calls that need judgment go to a person.`,
      faq: [
        { q: `Will customers mind talking to AI?`, a: `It depends on whether they get help quickly and can reach a person easily. Be upfront, answer fast, and transfer as soon as they ask.` },
        { q: `Can we keep our current phone number?`, a: `Usually, yes. It depends on your phone provider or office phone system, so check that before work starts.` },
        { q: `Do we have to record every call?`, a: `No. If you only need the booking, keep the booking details and skip the audio. If you do record, tell callers and decide when recordings are deleted.` },
      ],
    },
  },
]
