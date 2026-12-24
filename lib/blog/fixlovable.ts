import type { Article } from '@/lib/blog-types'

// Rewritten from a Soro draft (PR #60). Lovable facts checked against docs.lovable.dev on 2026-12-24.
export const fixLovableArticles: Article[] = [
  {
    slug: 'fix-lovable-app',
    cat: 'AI',
    date: '2026-12-24',
    readMin: 7,
    tags: ['Lovable', 'fix Lovable app', 'AI-built apps', 'Vibe Coding', 'small business app'],
    related: ['lovable-app-security-checklist', 'ai-for-small-shops', 'check-shop-stock-on-phone'],
    th: {
      title: 'แอปที่ทำด้วย Lovable ใช้จริงแล้วมีปัญหา แก้ยังไงดี',
      excerpt: 'ทำแอปเองด้วย Lovable แล้วพอร้านใช้จริงกลับมีปัญหา บทความนี้บอกว่าต้องเก็บอะไรไว้ก่อน สั่งแก้ยังไงไม่ให้พังเพิ่ม และตอนไหนควรหยุดแก้เอง',
      metaTitle: 'แก้แอป Lovable ที่ใช้จริงแล้วมีปัญหา เริ่มตรงไหนดี',
      metaDescription: 'แอปที่ทำด้วย Lovable ตอนลองก็ดี พอใช้จริงบันทึกไม่เข้า สต็อกไม่ตรง ดูวิธีจดปัญหา สั่งแก้ทีละเรื่อง ย้อนกลับเวอร์ชันเก่า และดูว่าเมื่อไรควรให้คนช่วย',
      intro: 'ตอนลองเองทุกอย่างก็ดูดี พอให้ลูกน้องใช้จริง กดบันทึกออเดอร์แล้วไม่เข้า สต็อกในมือถือไม่ตรงกับของบนชั้น สั่งแก้จุดหนึ่ง อีกจุดก็พัง ถ้าเจอแบบนี้ อย่าเพิ่งลบทิ้งแล้วเริ่มใหม่ ปัญหาหลายอย่างแก้เองได้ ถ้าแก้ให้ถูกลำดับ',
      sections: [
        {
          h: 'ก่อนแก้ เก็บของเดิมไว้ก่อน',
          p: [
            'Lovable จำเวอร์ชันเก่าของแอปไว้ให้ ถ้าแก้แล้วพังกว่าเดิม ก็กดย้อนกลับไปเวอร์ชันที่ยังใช้ได้ ก่อนเริ่มแก้ ให้จดไว้ว่าเวอร์ชันล่าสุดที่ใช้ได้ดีคืออันไหน อย่าปล่อยไว้นานเกินไป เพราะเวอร์ชันที่เก่ามากๆ จะเปิดดูได้อย่างเดียว กดย้อนกลับไม่ได้แล้ว',
            'การย้อนกลับไม่ได้แตะข้อมูลในแอป ออเดอร์หรือรายชื่อลูกค้าที่ถูกลบหรือแก้ไปแล้วจะไม่กลับมา ถ้าร้านใช้แอปนี้อยู่ทุกวัน ให้ดึงข้อมูลออกมาเก็บไว้อีกที่ก่อนเสมอ',
            'ใน Lovable เข้าไปที่ Database แล้วเลือก Export data ได้วันละครั้ง ไฟล์ที่ได้เปิดดูเองในมือถือไม่ได้ แต่คนทำแอปใช้กู้ข้อมูลคืนให้ได้ ส่วนรูปที่อัปโหลดไว้ในแอปไม่ได้ติดมาด้วย ต้องเก็บแยก',
          ],
          quote: 'ย้อนเวอร์ชันแล้วได้แอปคืน แต่ไม่ได้ข้อมูลคืน',
        },
        {
          h: 'จดปัญหาจากหน้าร้านจริง 3 วัน',
          p: [
            'บอกว่า "แอปพัง ช่วยแก้หน่อย" ไม่ว่าคนหรือ AI ก็ต้องเดา ให้คนที่ใช้แอปทุกวันช่วยจดแค่ 4 อย่าง และถ่ายรูปหน้าจอเก็บไว้ทุกครั้ง',
          ],
          list: [
            'กำลังทำอะไรอยู่ เช่น "กำลังรับออเดอร์ลูกค้าส่ง"',
            'กดอะไร แล้วเกิดอะไรขึ้น เช่น "เลือกของครบ กดบันทึก แล้วหน้าจอค้าง"',
            'ที่ถูกควรเป็นยังไง เช่น "ออเดอร์ต้องไปโผล่ในรายการของวันนี้"',
            'เป็นตอนไหน เครื่องใคร เช่น "เป็นเฉพาะตอนกดพร้อมกันสองเครื่อง"',
          ],
        },
        {
          h: 'เรื่องไหนแก้ก่อน',
          p: [
            'เอาที่จดมาแบ่งเป็น 3 กอง แล้วทำทีละกองตามลำดับนี้ กองสุดท้ายรอได้เสมอ ระหว่างที่ยังแก้กองแรกไม่จบ อย่าเพิ่งเพิ่มของใหม่เข้าไป',
          ],
          list: [
            'กองที่ 1 ร้านทำงานต่อไม่ได้ หรือข้อมูลไม่ปลอดภัย: รับเงินไม่ได้ ออเดอร์หาย ลูกค้าเห็นข้อมูลของคนอื่น',
            'กองที่ 2 ตัวเลขผิดหรือต้องทำงานซ้ำ: สต็อกไม่ตัด ยอดขายไม่รวม ต้องจดกระดาษซ้ำอีกรอบ',
            'กองที่ 3 อยากให้ดีขึ้น: เปลี่ยนสี ย้ายปุ่ม เพิ่มกราฟ',
          ],
        },
        {
          h: 'สั่ง Lovable แก้ยังไงไม่ให้พังเพิ่ม',
          p: [
            'สั่งทีละเรื่อง ถ้าสั่ง 5 เรื่องรวดเดียวแล้วมีอะไรพัง จะไม่รู้เลยว่าพังเพราะเรื่องไหน และบอกผลที่อยากได้ให้ชัดเหมือนตัวอย่างข้างล่าง แทนที่จะพิมพ์แค่ว่า "แก้สต็อกให้ถูก"',
            'ปุ่ม Try to fix กดลองได้ 1–2 ครั้ง ถ้ายังไม่หาย อย่ากดซ้ำไปเรื่อยๆ ให้เปลี่ยนไปใช้ Plan mode ซึ่งช่วยหาสาเหตุโดยยังไม่แตะตัวแอป แล้วถามว่า "ปัญหานี้เกิดจากอะไร อย่าเพิ่งแก้" พอเข้าใจสาเหตุแล้วค่อยสั่งแก้',
            'ปุ่มนี้กดฟรีได้จำนวนจำกัด เกินแล้วจะหักเครดิตเหมือนการสั่งงานปกติ ถ้าแก้จนงงแล้ว ให้ย้อนกลับไปเวอร์ชันที่จดไว้ แล้วเริ่มใหม่ทีละเรื่อง',
          ],
          quote: 'เมื่อกดบันทึกการขาย 2 ชิ้น จำนวนคงเหลือต้องลดลง 2 ถ้าของเหลือไม่พอ ห้ามบันทึก และขึ้นข้อความว่า "ของไม่พอ" ห้ามแก้หน้าอื่น',
        },
        {
          h: 'แก้แล้วต้องลองให้เหมือนวันที่ร้านยุ่ง',
          p: [
            'แอปที่ลองคนเดียวมักผ่าน แต่หน้าร้านจริงไม่ได้เป็นแบบนั้น ก่อนให้ร้านใช้ ลองให้ครบ 5 อย่างข้างล่างนี้',
            'ผ่านแล้วค่อยเปิดใช้ทีละส่วน เช่น ใช้กับสินค้าหมวดเดียวก่อน และจดสมุดคู่กันไปสักอาทิตย์ ถ้าตัวเลขตรงกันทุกวันค่อยเลิกจด',
          ],
          list: [
            'รับออเดอร์พร้อมกัน 2 เครื่อง',
            'ขายของชิ้นสุดท้าย แล้วลองขายซ้ำอีกครั้ง',
            'ใส่ราคาผิดแล้วแก้ หรือยกเลิกรายการ',
            'ปิดเน็ตกลางทาง แล้วดูว่าออเดอร์หายหรือซ้ำไหม',
            'เข้าด้วยชื่อพนักงาน แล้วดูว่าเห็นราคาทุนหรือเบอร์ลูกค้าที่ไม่ควรเห็นไหม',
          ],
        },
        {
          h: 'เมื่อไรควรหยุดแก้เอง',
          p: [
            'ถ้าเจอข้อใดข้อหนึ่งข้างล่างนี้ ควรให้คนทำแอปมาดู เพราะยิ่งแก้เองอาจยิ่งเสียหาย ถ้าแอปใกล้เปิดให้ลูกค้าใช้ ดูเช็กลิสต์ความปลอดภัยของแอป Lovable ในบทความที่เกี่ยวข้องก่อนด้วย',
          ],
          list: [
            'แอปรับเงินจากลูกค้า หรือเก็บเบอร์โทร ที่อยู่ ประวัติการรักษา',
            'ลูกค้าเห็นข้อมูลของคนอื่น แบบนี้ให้หยุดใช้ส่วนนั้นก่อนทันที',
            'แก้เรื่องเดิมเกิน 3 รอบแล้วยังกลับมาเป็นอีก',
            'แก้จุดหนึ่ง อีกจุดพังทุกครั้ง',
            'ตัวเลขเงินหรือสต็อกไม่ตรง และหาไม่เจอว่าผิดตรงไหน',
          ],
        },
        {
          h: 'ต้องทำใหม่ทั้งหมดไหม',
          p: [
            'ส่วนใหญ่ไม่ต้อง หน้าจอที่ทำไว้มักใช้ต่อได้ และซ่อมเฉพาะส่วนที่มีปัญหา แต่ถ้าวิธีเก็บข้อมูลข้างหลังผิดตั้งแต่ต้น การทำส่วนนั้นใหม่อาจถูกกว่าซ่อมไปเรื่อยๆ ใครที่บอกว่าต้องรื้อหมดโดยยังไม่ได้เปิดดูข้างใน ให้ขอเหตุผลก่อน',
            'ก่อนให้ใครมาช่วย เตรียมไว้ 3 อย่าง คือรายการปัญหาที่จดไว้ สิทธิ์ให้เขาเข้าไปดูแอป และรายชื่อบริการที่แอปต่ออยู่ เช่น ระบบรับเงิน ชื่อบัญชีเจ้าของแอปต้องเป็นของร้านเสมอ และไม่ต้องส่งรหัสผ่านของคุณให้ใคร',
            'ถ้าแก้เองแล้วยังติด Haliviq มีบริการช่วยแก้แอปที่ทำด้วย Lovable ต่อจากของเดิม เราดูข้างในก่อน แล้วบอกว่าอะไรต้องแก้ อะไรรอได้ และราคาเท่าไร ทักมาทาง LINE @haliviq หรือโทร 090-918-9009 ถ้าเรื่องไหนแก้เองได้ เราจะบอกตรงๆ',
          ],
        },
      ],
      takeaways: [
        'จดเวอร์ชันที่ใช้ได้ไว้ก่อนแก้ และเก็บข้อมูลแยกไว้ เพราะย้อนกลับแล้วไม่ได้ข้อมูลคืน',
        'จดปัญหาจากหน้าร้านจริง แก้เรื่องเงิน ออเดอร์ และข้อมูลลูกค้าก่อน',
        'สั่งทีละเรื่อง บอกผลที่อยากได้ ให้หาสาเหตุก่อนแก้',
        'ลองแบบวันที่ร้านยุ่ง ไม่ใช่ลองคนเดียว',
        'แก้เรื่องเดิมเกิน 3 รอบไม่หาย ให้คนมาช่วยดู',
      ],
      figCaption: 'แก้ทีละเรื่อง: เจอปัญหา หาสาเหตุ แก้แล้วลอง แล้วค่อยไปเรื่องถัดไป',
      faq: [
        {
          q: 'แก้แอป Lovable เองได้ไหม ถ้าเขียนโค้ดไม่เป็น',
          a: 'ได้ในหลายเรื่อง เช่น หน้าจอ ข้อความ ปุ่ม และขั้นตอนง่ายๆ แต่เรื่องรับเงินกับข้อมูลลูกค้า ควรให้คนที่ทำเป็นตรวจก่อน',
        },
        {
          q: 'กดย้อนกลับเวอร์ชันเก่าแล้วออเดอร์จะหายไหม',
          a: 'การย้อนกลับไม่ได้แตะข้อมูล ออเดอร์ที่บันทึกแล้วยังอยู่ แต่ข้อมูลที่ลบหรือแก้ผิดไปแล้วก็ไม่กลับมาเหมือนกัน และเวอร์ชันเก่าอาจใช้กับข้อมูลที่เปลี่ยนรูปแบบไปแล้วไม่ได้ จึงควรเก็บข้อมูลแยกไว้ก่อน',
        },
        {
          q: 'ให้ Haliviq ช่วยแก้ ใช้เวลานานไหม',
          a: 'ถ้ารู้ชัดว่าต้องแก้อะไร มักใช้ 2–3 อาทิตย์ตั้งแต่ตรวจจนพร้อมใช้ แอปใหญ่หรือมีปัญหาหนักอาจใช้ 4–6 อาทิตย์',
        },
        {
          q: 'เลิกใช้ Lovable แล้วเอาแอปไปทำต่อที่อื่นได้ไหม',
          a: 'ได้ Lovable ส่งโค้ดออกไปเก็บที่ GitHub ได้ คนทำแอปเอาไปทำต่อได้ แต่ข้อมูลในแอปไม่ได้ไปด้วย ต้องวางแผนย้ายแยกต่างหาก',
        },
      ],
    },
    en: {
      title: 'How to Fix a Lovable App That Breaks in Real Use',
      excerpt: 'Your Lovable app looked fine until your team started using it. What to save first, how to ask for fixes without breaking more, and when to stop.',
      metaTitle: 'How to Fix a Lovable App That Breaks in Real Use',
      metaDescription: 'Orders not saving? Stock counts wrong? How to fix a Lovable app step by step: save a working version, fix one thing at a time, and know when to get help.',
      intro: 'It worked when you tried it. Then your staff used it on a busy day: an order would not save, the stock count did not match the shelf, and every fix broke something else. Before you delete it and start over, work through the steps below. Many of these problems are fixable if you take them in the right order.',
      sections: [
        {
          h: 'Save what you have before you change anything',
          p: [
            'Lovable keeps older versions of your app, so if a fix makes things worse you can go back to one that worked. Before you start, write down which version was the last good one. Do not leave it too long: very old versions can be opened, but no longer restored.',
            'Going back does not touch your data. Orders or customer records that were deleted or changed by mistake will not come back. If your business uses the app every day, save a copy of the data first.',
            'In Lovable, open Database and choose Export data. You can do this once every 24 hours. The file is a database archive, so you will not be able to read it like a spreadsheet, but a developer can restore from it. Uploaded photos and files are not included, so save those separately.',
          ],
          quote: 'Reverting brings back the app. It does not bring back the data.',
        },
        {
          h: 'Write down real problems for three days',
          p: [
            '"The app is broken, please fix it" leaves both people and AI guessing. Ask whoever uses the app every day to note four things, with a screenshot each time.',
          ],
          list: [
            'What they were doing: "taking a phone order"',
            'What they tapped and what happened: "picked the items, tapped Save, screen froze"',
            'What should have happened: "the order shows up in today\'s list"',
            'When and on which device: "only when two of us save at the same time"',
          ],
        },
        {
          h: 'Decide what to fix first',
          p: [
            'Sort your notes into three groups and work through them in this order. The last group can always wait. Do not add new features while the first group is still open.',
          ],
          list: [
            'Group 1, work stops or data is exposed: payments fail, orders disappear, a customer can see someone else\'s details',
            'Group 2, wrong numbers or double work: stock does not go down, sales do not add up, staff still write everything on paper',
            'Group 3, nice to have: new colors, moved buttons, an extra chart',
          ],
        },
        {
          h: 'How to ask Lovable for a fix without breaking more',
          p: [
            'Ask for one thing at a time. If you send five requests together and something breaks, you will not know which one did it. Describe the result you want, like the example below, instead of "fix the stock".',
            'Use the Try to fix button once or twice. If the problem is still there, stop pressing it and switch to Plan mode, which investigates without changing your app. Ask: "What is causing this? Do not change anything yet." Ask for the fix once the cause makes sense.',
            'Try to fix has a limited free allowance. After that it uses credits like any other request. If the app has become a tangle, go back to the version you wrote down and start again, one problem at a time.',
          ],
          quote: 'When I save a sale of 2 items, the stock count must go down by 2. If there is not enough stock, do not save, and show "Not enough stock". Do not change any other page.',
        },
        {
          h: 'Test it like a busy day',
          p: [
            'An app tested by one person usually passes. Real days are messier. Before your team relies on it, try all five checks below.',
            'Then roll it out in parts. Start with one product category and keep your old method running next to it for a week. When the numbers match every day, drop the old one.',
          ],
          list: [
            'Take orders on two devices at the same time',
            'Sell the last item, then try to sell it again',
            'Enter a wrong price and correct it, or cancel the sale',
            'Turn off the internet halfway and check whether the order is lost or doubled',
            'Sign in as a staff member and check that cost prices and customer phone numbers are hidden if they should be',
          ],
        },
        {
          h: 'When to stop fixing it yourself',
          p: [
            'If any of these is true, have a developer look before you change more. If you are about to open the app to customers, read our Lovable security checklist in the related articles first.',
          ],
          list: [
            'The app takes payments, or stores phone numbers, addresses or health information',
            'A customer can see someone else\'s data. Stop using that part right away',
            'You have fixed the same problem three times and it keeps coming back',
            'Every fix breaks something else',
            'Money or stock numbers are wrong and you cannot find out why',
          ],
        },
        {
          h: 'Do you need to rebuild the whole thing?',
          p: [
            'Usually not. The screens you made can often stay, and only the broken parts need work. If the way the app stores its data was wrong from the start, rebuilding that part can cost less than patching it forever. If someone tells you to start over without looking inside, ask them why.',
            'Before you bring someone in, prepare three things: your list of problems, access so they can view the app, and the services it connects to, such as payments. Keep the owner account in your own name, and never send anyone your password.',
            'If you are stuck, Haliviq can take over a Lovable app and carry on from what you built. We look inside first, then tell you what needs fixing, what can wait and what it costs. Email info@haliviq.com or call +1 (206) 379-3643. If you can fix it yourself, we will say so.',
          ],
        },
      ],
      takeaways: [
        'Note your last good version and export your data first, because reverting does not restore data',
        'Collect real problems from daily use, then fix payments, orders and customer data first',
        'Ask for one fix at a time, describe the result, and find the cause before changing anything',
        'Test the way a busy day works, with more than one person',
        'If the same problem comes back three times, get help',
      ],
      figCaption: 'One problem at a time: spot it, find the cause, fix and test, then move to the next',
      faq: [
        {
          q: 'Can I fix a Lovable app if I cannot code?',
          a: 'Often, yes. Screens, text, buttons and simple steps are fine to fix yourself. For payments and customer data, have someone with experience check the work.',
        },
        {
          q: 'Will I lose orders if I go back to an older version?',
          a: 'Reverting does not touch your data, so saved orders stay. Records that were deleted or changed by mistake do not come back either. An older version may also not work with data whose structure has changed since, so export a copy first.',
        },
        {
          q: 'How long does it take Haliviq to fix one?',
          a: 'When the scope is clear, usually 2–3 weeks from review to ready to use. Larger apps or serious problems can take 4–6 weeks.',
        },
        {
          q: 'Can I leave Lovable and continue somewhere else?',
          a: 'Yes. Lovable can sync your code to GitHub, and a developer can continue from there. Your data does not move with the code, so plan that part separately.',
        },
      ],
    },
  },
]
