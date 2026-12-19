import type { Article } from '@/lib/blog-types'

// Articles first drafted in Soro, then reviewed and edited by hand before publishing.
export const soroArticles: Article[] = [
  {
    slug: 'choose-custom-web-app-development-company',
    cat: 'Business',
    date: '2026-12-17',
    readMin: 7,
    tags: ['Custom Web App Development', 'Software Development Company', 'Discovery', 'UX', 'Engineering Quality', 'AI'],
    related: ['before-hiring-web-developer-checklist', 'build-vs-buy', 'legacy-modernization'],
    th: {
      title: `วิธีเลือกบริษัทรับทำเว็บแอปแบบสั่งทำ ให้ได้ระบบที่ใช้งานได้จริง`,
      excerpt: `เว็บแอปที่ดีไม่ได้เริ่มจากรายการฟีเจอร์ แต่เริ่มจากปัญหาในงานจริง นี่คือสิ่งที่ควรดูก่อนเลือกทีมมาทำ ตั้งแต่การวางแผน ดีไซน์ งานโค้ด ไปจนถึงการดูแลหลังเปิดใช้`,
      metaTitle: `วิธีเลือกบริษัทรับทำเว็บแอปแบบสั่งทำ`,
      metaDescription: `ก่อนจ้างทีมทำเว็บแอป ควรดูอะไรบ้าง: เริ่มจากปัญหาในงานจริง ทีมรับผิดชอบครบทุกขั้นไหม คุณภาพโค้ด การใช้ AI และการส่งมอบหลังเปิดใช้`,
      intro: `ธุรกิจส่วนใหญ่มองหาบริษัทรับทำเว็บแอป ตอนที่ไฟล์ Excel โปรแกรมหลายตัวที่ไม่คุยกัน และงานส่งต่อด้วยมือเริ่มเอาไม่อยู่ เรื่องยากจริงๆ ไม่ใช่การเขียนโปรแกรม แต่คือการหาให้เจอว่างานขั้นไหนควรปรับ ข้อมูลไหนต้องเชื่อมกัน และทำระบบที่คนใช้จริงได้ในวันที่งานยุ่ง บทความนี้สรุปสิ่งที่ควรดูก่อนเลือกทีมมาทำ`,
      sections: [
        {
          h: `เริ่มจากขั้นตอนการทำงาน ไม่ใช่รายการฟีเจอร์`,
          p: [
            `หลายโปรเจกต์เริ่มจากรายการยาวๆ เช่น ระบบสมาชิก แดชบอร์ด รายงาน การแจ้งเตือน และแชท AI ซึ่งอาจจำเป็นทั้งหมด แต่รายการนี้ไม่ได้บอกว่าระบบต้องแก้ปัญหาอะไร และจะวัดผลยังไง`,
            `จุดเริ่มที่ดีกว่าคือดูว่างานช้าตรงไหน การตัดสินใจไหนใช้ข้อมูลไม่ครบ ข้อมูลไหนต้องกรอกซ้ำหลายที่ และการส่งงานต่อตรงไหนทำให้ผิดพลาด ทีมที่เก่งจะแปลงสิ่งที่เจอเป็นเวอร์ชันแรกที่ชัดเจน รู้ว่าใครใช้ ใช้ทำอะไร และหลังเปิดใช้จะวัดอะไร`,
          ],
        },
        {
          h: `ทีมเดียวควรรับผิดชอบตั้งแต่วางแผนจนเปิดใช้`,
          p: [
            `เว็บแอปไม่ใช่แค่ไฟล์ดีไซน์ที่ส่งต่อให้โปรแกรมเมอร์ การวางแผนกำหนดขอบเขต ดีไซน์กำหนดว่าคนจะใช้ไหม งานโค้ดกำหนดความเสถียรและความปลอดภัย ส่วนคุณภาพข้อมูลกำหนดว่ารายงานและ AI เชื่อถือได้แค่ไหน`,
            `ถ้าแต่ละส่วนจ้างคนละเจ้า เจ้าของงานมักต้องเป็นคนประสานเอง ความต้องการเปลี่ยนกลางทาง ดีไซน์ไม่ได้ทดสอบกับผู้ใช้ และข้อจำกัดทางเทคนิคมารู้ตอนท้าย ควรเลือกทีมที่ดูแลต่อเนื่องได้ตั้งแต่ศึกษาปัญหา ทำ เปิดใช้ จนถึงปรับปรุงหลังเปิด`,
          ],
          list: [
            `ช่วงศึกษาปัญหาควรได้ข้อสรุปที่ตัดสินใจได้ ไม่ใช่แค่สไลด์สวย`,
            `ดีไซน์ควรคิดถึงสิทธิ์การใช้งาน กรณีข้อมูลหาย และการใช้บนมือถือ`,
            `ต้นแบบควรทดสอบกับสถานการณ์จริง ไม่ใช่แค่ให้ผู้บริหารดูหน้าตา`,
          ],
        },
        {
          h: `คุณภาพงานโค้ดต้องมองเห็นได้`,
          p: [
            `เจ้าของงานไม่จำเป็นต้องเลือกเทคโนโลยีเอง แต่ควรถามได้ว่าทีมดูแลเรื่องโครงสร้างระบบ การล็อกอินและสิทธิ์ การออกแบบ API การทดสอบ การปล่อยเวอร์ชัน และการเฝ้าระบบหลังเปิดอย่างไร`,
            `ทีมที่ทำงานเป็นระบบจะมีการทดสอบอัตโนมัติในจุดสำคัญ มีขั้นตอนปล่อยเวอร์ชันที่ทำซ้ำได้ แยกเครื่องทดสอบกับเครื่องใช้งานจริง และเฝ้าดูระบบหลังเปิด เพราะวันเปิดใช้ไม่ใช่เส้นชัย`,
          ],
        },
        {
          h: `ถ้ามีการเสนอ AI ให้ดูจากงานจริง`,
          p: [
            `AI ช่วยได้เมื่องานชัดและตรวจผลได้ เช่น ช่วยพนักงานหาคำตอบจากเอกสารบริษัท สรุปข้อมูล คัดแยกคำขอ หรือร่างคำตอบที่ซ้ำๆ แต่จะช่วยได้น้อยถ้าเอาไปแปะบนขั้นตอนที่ยังไม่ชัดและข้อมูลที่กระจัดกระจาย`,
            `ถ้าทีมเสนอฟีเจอร์ AI ให้ถามว่าใช้ข้อมูลอะไร อัปเดตยังไง ตรวจความถูกต้องยังไง และงานไหนต้องมีคนตรวจก่อนเสมอ`,
          ],
          quote: `AI ที่ใช้ได้จริงคือ AI ที่ฝังอยู่ในขั้นตอนงานที่ขอบเขตชัด`,
        },
        {
          h: `เทียบทีมจากวิธีทำงาน ไม่ใช่แค่ผลงานสวย`,
          p: [
            `ผลงานในพอร์ตบอกได้ว่าดีไซน์สวยแค่ไหน แต่ไม่บอกว่าทีมรับมือกับความไม่ชัดเจน การขอแก้ หรือข้อมูลที่ยังไม่พร้อมอย่างไร ให้ขอให้ทีมเล่าโปรเจกต์ที่ใกล้เคียงว่าปัญหาคืออะไร เจออะไรตอนศึกษา และหลังเปิดใช้ดูแลยังไง`,
            `สังเกตคำถามที่ทีมถามกลับ ทีมที่รับทุกฟีเจอร์ทันทีอาจกำลังเน้นปิดการขาย ส่วนทีมที่ถามเรื่องผู้ใช้ ข้อมูล ระบบที่ต้องเชื่อม และวิธีวัดผล มักเห็นความเสี่ยงก่อนจะกลายเป็นค่าใช้จ่าย`,
          ],
        },
        {
          h: `วางแผนการส่งมอบและดูแลหลังเปิดใช้`,
          p: [
            `ระบบที่ดีต้องปรับได้ เพราะกฎธุรกิจเปลี่ยน ผู้ใช้มีความเห็นใหม่ และระบบที่เชื่อมต่อต้องดูแล โปรเจกต์จึงควรมีแผนส่งมอบที่ชัด ทั้งเอกสารโค้ด สิทธิ์เข้าถึงเซิร์ฟเวอร์ วิธีปล่อยเวอร์ชัน และไฟล์ดีไซน์`,
            `Haliviq ทำงานเป็นทีมเดียวที่ครบทั้งวางแผน ดีไซน์ งานโค้ด ข้อมูล และ AI เพื่อให้สิ่งที่ตกลงกันตอนเริ่ม ต่อเนื่องไปถึงสิ่งที่ทำจริง ทดสอบ และปรับปรุงหลังเปิดใช้`,
          ],
        },
      ],
      takeaways: [
        `เริ่มจากปัญหาในขั้นตอนงาน แล้วค่อยกำหนดฟีเจอร์`,
        `เลือกทีมที่รับผิดชอบต่อเนื่องตั้งแต่วางแผนจนหลังเปิดใช้`,
        `ถามเรื่องการทดสอบ การปล่อยเวอร์ชัน และการเฝ้าระบบ`,
        `ฟีเจอร์ AI ต้องมีขอบเขตชัดและมีคนตรวจในงานสำคัญ`,
        `ขอแผนส่งมอบที่ทำให้ทีมคุณดูแลระบบต่อได้`,
      ],
      figCaption: `ทีมเดียวดูแลครบ ตั้งแต่ศึกษาปัญหา ดีไซน์ งานโค้ด จนถึงหลังเปิดใช้`,
      faq: [
        { q: `ควรเริ่มคุยกับบริษัทรับทำเว็บแอปยังไง`, a: `เล่าปัญหาในงานจริงก่อน เช่น งานช้าตรงไหน ข้อมูลกรอกซ้ำที่ไหน แล้วให้ทีมช่วยแปลงเป็นเวอร์ชันแรกที่ชัด แทนการส่งรายการฟีเจอร์ยาวๆ` },
        { q: `ต้องรู้เรื่องเทคนิคเองไหม`, a: `ไม่จำเป็น แต่ควรถามได้ว่าทีมทดสอบ ปล่อยเวอร์ชัน และดูแลระบบหลังเปิดใช้อย่างไร` },
        { q: `หลังเปิดใช้แล้วใครดูแลต่อ`, a: `แล้วแต่ทีมภายในของคุณ จะรับไปดูแลเองก็ได้ถ้ามีเอกสารและสิทธิ์ครบ หรือจ้างทีมเดิมดูแลต่อก็ได้` },
      ],
    },
    en: {
      title: `How to Choose a Custom Web App Development Company`,
      excerpt: `A good web app starts with the business process, not a feature list. What to look for in a development partner, from discovery and UX to engineering quality and life after launch.`,
      metaTitle: `How to Choose a Custom Web App Development Company`,
      metaDescription: `Choose a custom web app development company that connects strategy, UX, engineering and launch, with clear quality practices and a plan for life after release.`,
      intro: `A custom web app development company is often brought in after a business has outgrown spreadsheets, disconnected tools and manual handoffs. The real challenge is not simply building software. It is defining the workflow worth improving, connecting the right data, and delivering a system people will use under normal operating pressure.`,
      sections: [
        {
          h: `Start with the business process, not the feature list`,
          p: [
            `Many projects begin with a long list of requested features: user accounts, dashboards, reports, notifications and an AI chat interface. Those requests may be reasonable, but they do not establish what the product must accomplish or how success will be measured.`,
            `A better starting point is the process. Where does work slow down? Which decisions depend on incomplete information? What data is re-entered across systems? A capable team turns those findings into a focused first release, with clear primary users, the highest-value actions, and what will be measured after launch.`,
          ],
        },
        {
          h: `One team should own the path from discovery to launch`,
          p: [
            `A web application is not a design file handed to engineers. Strategy affects scope, UX affects adoption, engineering affects reliability and security, and data practices affect whether reporting and AI outputs can be trusted.`,
            `When research, design and engineering sit with disconnected vendors, the client ends up coordinating work the partner should coordinate. Look for a company that can own the path from discovery through post-launch improvement, with a clear decision process and documented trade-offs.`,
          ],
          list: [
            `Discovery should produce decisions, not just a polished presentation`,
            `UX should cover permissions, edge cases, missing data and mobile use`,
            `Prototypes should be tested with realistic scenarios, not only approved visually`,
          ],
        },
        {
          h: `Engineering quality must be visible in the delivery model`,
          p: [
            `You do not need to pick frameworks yourself, but you should understand how a partner protects quality. Ask how they approach architecture, authentication and permissions, API design, environments, testing, deployments, monitoring and documentation.`,
            `A mature delivery model includes automated tests for critical flows, repeatable CI/CD releases, separate development, testing and production environments, and monitoring after launch. A release is not the finish line.`,
          ],
        },
        {
          h: `Evaluate AI claims through the workflow`,
          p: [
            `AI is useful when the task is defined and the output can be checked: finding policy answers, summarizing approved records, classifying requests or drafting routine replies. It is far less useful as a generic layer on top of unclear processes and fragmented data.`,
            `If a company proposes an AI feature, ask what information it uses, how that information stays current, how outputs are evaluated, and when a person must review a result before it is acted on.`,
          ],
          quote: `The most practical AI is embedded in a workflow with clear boundaries.`,
        },
        {
          h: `Compare partners beyond portfolio screens`,
          p: [
            `A portfolio shows visual capability, but rarely how a team handles ambiguity, change requests or data dependencies. Ask partners to walk through a relevant project: what problem existed, what discovery revealed, how they prioritized the first release and how they supported it after launch.`,
            `Notice the questions they ask. A partner that promises every feature at once may be optimizing for the sale. One that asks about users, data, integrations, ownership and success measures is more likely to catch risks early. Confirm who leads day-to-day decisions and how scope changes are handled.`,
          ],
        },
        {
          h: `Plan for ownership after launch`,
          p: [
            `Good custom applications are designed for change. Business rules evolve, feedback exposes gaps and integrations need maintenance. A project should include a practical handover plan: code documentation, infrastructure access, deployment guidance and design assets.`,
            `Haliviq works as one multidisciplinary team across strategy, design, engineering, data and AI, so decisions made in discovery stay connected to what is built, tested and improved after launch.`,
          ],
        },
      ],
      takeaways: [
        `Start from the workflow problem, then define features`,
        `Choose one team that stays accountable from discovery to post-launch`,
        `Ask how they test, release and monitor`,
        `AI features need clear boundaries and human review for high-impact decisions`,
        `Insist on a handover plan your team can actually use`,
      ],
      figCaption: `One accountable team, from discovery and design to engineering and post-launch improvement`,
      faq: [
        { q: `How should I start talking to a web app development company?`, a: `Describe the operational problem first: where work slows down and which data is entered twice. Let the team shape a focused first release instead of sending a long feature list.` },
        { q: `Do I need technical knowledge to hire a development partner?`, a: `No, but you should be able to ask how they test, deploy and monitor the system, and get clear answers.` },
        { q: `Who maintains the app after launch?`, a: `It depends on your internal team. With complete documentation and access you can take it over, or keep the same partner for enhancements and maintenance.` },
      ],
    },
  },
  {
    slug: 'shop-website-that-brings-customers',
    cat: 'Business',
    date: '2026-12-18',
    readMin: 6,
    tags: ['Small Business Website', 'Local SEO', 'LINE OA', 'Mobile UX', 'Website Planning'],
    related: ['before-hiring-web-developer-checklist', 'shop-app-or-line-oa', 'nextjs-perf'],
    th: {
      title: `เว็บร้านที่ลูกค้าทักมาจริง ต้องมีอะไรบ้าง`,
      excerpt: `มีเว็บแล้วแต่ไม่มีใครทัก ส่วนมากไม่ใช่เพราะเว็บไม่สวย แต่เพราะลูกค้าหาข้อมูลที่อยากรู้ไม่เจอ นี่คือสิ่งที่เว็บร้านควรมี ก่อนจะคิดเรื่องหน้าตา`,
      metaTitle: `เว็บร้านที่ลูกค้าทักมาจริง ต้องมีอะไรบ้าง`,
      metaDescription: `เว็บร้านค้าที่ดีต้องให้ลูกค้าหาเจอใน Google รู้ว่าร้านขายอะไร และกดทัก LINE หรือโทรได้ทันทีบนมือถือ เช็กลิสต์ง่ายๆ ก่อนทำเว็บใหม่หรือปรับเว็บเก่า`,
      intro: `หลายร้านจ้างทำเว็บไปแล้ว แต่ลูกค้ายังโทรมาถามเรื่องเดิมทุกวัน หรือไม่มีใครทักมาจากเว็บเลย ปัญหาส่วนใหญ่ไม่ได้อยู่ที่สีหรือรูปสวยไม่สวย แต่อยู่ที่เว็บไม่ได้ตอบสิ่งที่ลูกค้าอยากรู้ บทความนี้สรุปว่าเว็บร้านควรมีอะไร ให้ลูกค้าเจอ เข้าใจ แล้วทักมาคุยจริง`,
      sections: [
        {
          h: `ก่อนทำเว็บ ถามตัวเองก่อนว่าอยากให้ลูกค้าทำอะไร`,
          p: [
            `"อยากมีเว็บ" ยังไม่พอ ลองบอกให้ชัดว่าอยากให้คนที่เข้าเว็บทำอะไรต่อ เช่น ทัก LINE มาถามราคา โทรจองคิว มาที่ร้าน หรือสั่งของ`,
            `พอรู้ตรงนี้ การทำเว็บจะง่ายขึ้นมาก ร้านวัสดุก่อสร้างอาจอยากให้ลูกค้าส่งรายการของมาให้ตีราคา คลินิกอยากให้ลูกค้าจองคิว รีสอร์ตอยากให้ลูกค้าดูห้องแล้วทักมาถามวันว่าง แต่ละแบบต้องการเว็บไม่เหมือนกัน`,
          ],
        },
        {
          h: `ลูกค้าเปิดเว็บแล้ว ต้องรู้ใน 5 วินาทีว่าร้านขายอะไร`,
          p: [
            `คนส่วนใหญ่เปิดเว็บจากมือถือ และอ่านแค่ไม่กี่บรรทัดแรก ถ้าหน้าแรกมีแต่คำว่า "ยินดีต้อนรับ" หรือรูปสวยๆ ที่ไม่บอกอะไร ลูกค้าจะกดออกไปดูร้านอื่น`,
            `บนสุดของหน้าแรกควรบอก 3 อย่าง: ร้านขายหรือทำอะไร อยู่ที่ไหนหรือส่งถึงไหน และกดติดต่อได้ทางไหน`,
          ],
          list: [
            `ชื่อร้าน และบอกสั้นๆ ว่าขายอะไร เช่น "วัสดุก่อสร้าง ส่งทั่วหาดใหญ่"`,
            `ปุ่มทัก LINE และปุ่มโทร ที่กดได้ทันทีบนมือถือ`,
            `เวลาเปิดปิด และแผนที่ร้าน`,
          ],
        },
        {
          h: `เขียนตอบคำถามที่ลูกค้าถามบ่อย ไว้ในเว็บเลย`,
          p: [
            `ลองนึกดูว่าวันๆ ลูกค้าทักมาถามอะไรซ้ำที่สุด เช่น ส่งต่างจังหวัดไหม รับบัตรเครดิตไหม ต้องจองล่วงหน้ากี่วัน มีที่จอดรถไหม คำถามพวกนี้ควรมีคำตอบอยู่ในเว็บ`,
            `ได้สองต่อ ลูกค้าตัดสินใจง่ายขึ้นเพราะรู้ข้อมูลครบ และคนในร้านไม่ต้องตอบเรื่องเดิมทั้งวัน ส่วนคนที่ยังทักมา ก็มักเป็นคนที่พร้อมซื้อแล้ว`,
          ],
        },
        {
          h: `ทำให้ลูกค้าหาร้านเจอใน Google`,
          p: [
            `เว็บที่ไม่มีใครเห็นก็เหมือนป้ายร้านที่หันเข้ากำแพง อย่างน้อยควรมีโปรไฟล์ร้านใน Google (Google Business Profile) ที่ชื่อ ที่อยู่ เบอร์ ตรงกับในเว็บ และเว็บควรเขียนชื่อสินค้าหรือบริการด้วยคำที่ลูกค้าพิมพ์ค้นจริง`,
            `เช่น ถ้าลูกค้าค้นว่า "ร้านซ่อมแอร์ หาดใหญ่" แต่ในเว็บเขียนแค่ "บริการด้านระบบปรับอากาศ" Google ก็จับคู่ได้ยาก ใช้คำบ้านๆ ที่ลูกค้าพูดจะดีกว่า`,
          ],
        },
        {
          h: `ข้อความที่ลูกค้าส่งมา ต้องมีคนเห็นและตอบทัน`,
          p: [
            `หลายร้านมีฟอร์มในเว็บ แต่ข้อความไปตกอยู่ในอีเมลที่ไม่มีใครเปิด ลูกค้ารอไม่ไหวก็ไปซื้อร้านอื่น`,
            `ให้ข้อความจากเว็บเข้าช่องทางที่ร้านเปิดดูทุกวัน เช่น LINE OA ของร้าน และตกลงกันในร้านว่าใครเป็นคนตอบ ถ้าวันหนึ่งมีคนทักเยอะขึ้น ค่อยทำระบบเก็บรายชื่อลูกค้าและติดตามว่าใครคุยถึงไหนแล้ว`,
          ],
          quote: `เว็บที่ดีไม่ได้วัดจากความสวย แต่วัดจากจำนวนลูกค้าที่ทักมาแล้วร้านตอบทัน`,
        },
        {
          h: `ก่อนจ้าง ถามเรื่องหลังส่งงานให้ชัด`,
          p: [
            `ปัญหาที่เจอบ่อยคือทำเว็บเสร็จแล้วคนทำหายไป แก้ราคาหรือเปลี่ยนรูปเองไม่ได้ ก่อนจ้างให้ถามว่า หลังส่งงานใครดูแล แก้ข้อมูลเองได้ไหม และชื่อเว็บ (โดเมน) กับบัญชีต่างๆ อยู่ในชื่อร้านหรือเปล่า`,
            `ทีม Haliviq ส่งมอบโค้ดและบัญชีทั้งหมดให้ลูกค้าเป็นเจ้าของ และดูแลต่อให้ได้ถ้าร้านต้องการ ไม่ว่าจะจ้างใคร เรื่องนี้ควรตกลงกันตั้งแต่แรก`,
          ],
        },
      ],
      takeaways: [
        `ตั้งเป้าก่อนว่าอยากให้ลูกค้าทำอะไรหลังเข้าเว็บ`,
        `หน้าแรกบนมือถือต้องบอกว่าขายอะไร อยู่ไหน และทักทางไหน`,
        `ตอบคำถามที่ลูกค้าถามบ่อยไว้ในเว็บ`,
        `มีโปรไฟล์ร้านใน Google และใช้คำที่ลูกค้าค้นจริง`,
        `ข้อความจากเว็บต้องเข้า LINE ที่ร้านเปิดดูทุกวัน`,
      ],
      figCaption: `เว็บร้านที่ดีพาลูกค้าจากการค้นใน Google ไปถึงการทักมาคุยกับร้าน`,
      faq: [
        { q: `ร้านเล็กต้องมีเว็บไหม มีแค่เพจ Facebook พอไหม`, a: `เพจช่วยได้มาก แต่คนที่ค้นใน Google มักเจอเว็บและโปรไฟล์ร้านใน Google ก่อน ถ้ามีเว็บเล็กๆ ที่ข้อมูลครบ ลูกค้าใหม่จะหาร้านเจอง่ายขึ้น` },
        { q: `ทำเว็บแล้วจะขึ้นหน้าแรก Google เลยไหม`, a: `ไม่มีใครรับประกันได้ ต้องใช้เวลาและข้อมูลที่ตรงกับสิ่งที่ลูกค้าค้น แต่ถ้าเว็บโหลดเร็ว ข้อมูลครบ และมีโปรไฟล์ร้านใน Google จะมีโอกาสถูกเห็นมากขึ้น` },
        { q: `ต้องให้ลูกค้าติดต่อทางไหนดี`, a: `ทางที่ร้านตอบได้เร็วที่สุด สำหรับร้านส่วนใหญ่ในไทยคือ LINE และโทรศัพท์ ไม่ต้องมีหลายช่องทางถ้าตอบไม่ทัน` },
      ],
    },
    en: {
      title: `A Small Business Website That Actually Brings Inquiries`,
      excerpt: `If your website gets visits but no messages, the design is rarely the problem. Usually customers can't find what they need to know. Here's what a small business site should have first.`,
      metaTitle: `A Small Business Website That Brings Inquiries`,
      metaDescription: `What a small business website needs to turn visitors into inquiries: a clear goal, a mobile-first first screen, answers to common questions, local search basics and fast replies.`,
      intro: `Many small businesses already have a website, yet customers still call with the same questions, or nobody reaches out from the site at all. The problem is rarely colors or photos. It's that the site doesn't answer what customers want to know. Here's what to put in place so people find you, understand you and get in touch.`,
      sections: [
        {
          h: `Decide what you want visitors to do`,
          p: [
            `"We need a website" isn't a goal. Be specific about the next step you want: send a message for a quote, call to book, visit the store or place an order.`,
            `Once that's clear, everything else gets easier. A building supply store wants a list of items to quote. A clinic wants bookings. A small hotel wants guests to check dates. Each needs a different site.`,
          ],
        },
        {
          h: `Say what you do in the first five seconds`,
          p: [
            `Most people open your site on a phone and read only the first few lines. A "Welcome" headline or a pretty photo that says nothing sends them back to the search results.`,
            `The top of your home page should answer three things: what you sell or do, where you are or deliver, and how to contact you.`,
          ],
          list: [
            `Your name and a plain one-line description of what you offer`,
            `Message and call buttons that work with one tap on mobile`,
            `Opening hours and a map`,
          ],
        },
        {
          h: `Answer common questions on the site`,
          p: [
            `List the questions customers ask most: do you deliver, which payments you accept, how far ahead to book, where to park. Put the answers on the site.`,
            `Customers decide faster, your staff stop answering the same things all day, and the people who still reach out are usually ready to buy.`,
          ],
        },
        {
          h: `Make sure people can find you on Google`,
          p: [
            `At minimum, keep a Google Business Profile whose name, address and phone match your website, and describe your services with the words customers actually type.`,
            `If people search "AC repair near me" and your site only says "climate control solutions", search engines struggle to match you. Plain words win.`,
          ],
        },
        {
          h: `Someone must see and answer every message`,
          p: [
            `Many contact forms send messages to an inbox nobody checks. Customers who wait too long buy elsewhere.`,
            `Route website inquiries to a channel your team watches every day, and agree on who replies. When volume grows, add a simple system to track each lead.`,
          ],
          quote: `A good small business site is measured by inquiries answered on time, not by how it looks.`,
        },
        {
          h: `Ask about life after launch before you hire`,
          p: [
            `A common story: the site is delivered, the developer disappears and you can't change a price or a photo. Before hiring, ask who maintains it, whether you can edit content yourself and whether the domain and accounts are in your name.`,
            `Haliviq hands over all code and accounts to the client and can keep maintaining the site if you want. Whoever you hire, settle this up front.`,
          ],
        },
      ],
      takeaways: [
        `Define the one action you want visitors to take`,
        `On mobile, the first screen must say what, where and how to contact`,
        `Answer frequent questions on the site`,
        `Keep a Google Business Profile and use the words customers search`,
        `Send inquiries to a channel someone checks daily`,
      ],
      figCaption: `A good small business site takes customers from a Google search to a conversation`,
      faq: [
        { q: `Is a social media page enough for a small business?`, a: `It helps, but people searching on Google usually see websites and business profiles first. A small site with complete information makes you easier to find.` },
        { q: `Will a new website rank on the first page of Google?`, a: `Nobody can guarantee that. A fast site with complete, relevant information and a Google Business Profile gives you a better chance over time.` },
        { q: `Which contact channel should I offer?`, a: `The one your team answers fastest. More channels don't help if replies are slow.` },
      ],
    },
  },
  {
    slug: 'business-app-where-to-start',
    cat: 'Business',
    date: '2026-12-18',
    readMin: 6,
    tags: ['Mobile App Development', 'MVP', 'Business App', 'LINE OA', 'App Planning'],
    related: ['shop-app-or-line-oa', 'build-vs-buy', 'clinic-booking-no-missed-appointments'],
    th: {
      title: `อยากทำแอปให้ร้าน เริ่มจากตรงไหนไม่ให้เสียเงินเปล่า`,
      excerpt: `แอปที่มีคนโหลด ไม่เท่ากับแอปที่ช่วยงานร้านได้จริง ก่อนจ้างทำแอป ลองดูวิธีเลือกว่าจะทำอะไรก่อน ให้คนในร้านใช้จริงและเห็นผลกับงานทุกวัน`,
      metaTitle: `อยากทำแอปให้ร้าน เริ่มจากตรงไหนดี`,
      metaDescription: `ก่อนทำแอปให้ธุรกิจ ให้เริ่มจากปัญหาที่เจอทุกวัน เลือกทำเรื่องเดียวให้ใช้ได้จริงก่อน ลองกับคนในร้าน แล้วค่อยเพิ่ม วิธีคิดง่ายๆ ไม่ให้เสียเงินเปล่า`,
      intro: `หลายร้านทำแอปเสร็จแล้ว แต่พนักงานยังจดใส่สมุด ลูกค้ายังทัก LINE ถามเหมือนเดิม ปัญหาไม่ได้อยู่ที่แอปไม่สวยหรือเขียนช้า แต่อยู่ที่เริ่มจากคำถามผิด คือเริ่มจาก "อยากได้ปุ่มอะไรบ้าง" แทนที่จะเริ่มจาก "งานไหนในร้านเสียเวลาที่สุด" บทความนี้เล่าวิธีเริ่มให้ถูก`,
      sections: [
        {
          h: `เริ่มจากปัญหาที่เจอทุกวัน ไม่ใช่รายการปุ่ม`,
          p: [
            `"อยากมีแอป" อาจหมายถึงได้หลายอย่าง แอปให้ลูกค้าจองคิว แอปให้พนักงานรับออเดอร์ แอปให้เจ้าของดูยอดขาย แต่ละอย่างยากง่ายต่างกันมาก`,
            `ลองไล่ดูงานในร้านตั้งแต่ลูกค้าติดต่อมาจนจบงาน ตรงไหนต้องจดซ้ำ ตรงไหนลูกค้าต้องรอ ตรงไหนผิดบ่อย จุดที่เจ็บที่สุดคือจุดที่แอปควรช่วยก่อน`,
          ],
        },
        {
          h: `บอกให้ชัดว่าทำแล้วอยากเห็นอะไรเปลี่ยน`,
          p: [
            `ก่อนเริ่มทำ ตกลงกันให้ชัดว่าแอปเสร็จแล้วอะไรควรดีขึ้น เช่น ยืนยันคิวลูกค้าได้เร็วขึ้น นับสต็อกตรงขึ้น เจ้าของเห็นยอดขายของแต่ละสาขาได้ทุกเย็นไม่ต้องรอสิ้นเดือน`,
            `ไม่ต้องตั้งเป้าเยอะ แค่ 1-2 เรื่องที่ร้านรู้สึกได้จริง จะช่วยให้ตัดสินใจได้ว่าอะไรควรทำ อะไรรอไว้ก่อน`,
          ],
        },
        {
          h: `ทำเรื่องเดียวให้ใช้ได้จริงก่อน แล้วค่อยเพิ่ม`,
          p: [
            `ใส่ทุกอย่างในรอบแรกมักทำให้งานช้า งบบาน และกว่าจะรู้ว่าคนใช้ไหมก็สายไปแล้ว ทางที่ดีกว่าคือให้แอปรอบแรกทำงานสำคัญเรื่องเดียวให้จบจริง`,
            `เช่น คลินิกอาจเริ่มจากระบบนัดคิว แจ้งเตือนก่อนถึงวันนัด และประวัติลูกค้าที่พนักงานใช้ทุกวัน ส่วนจ่ายเงินออนไลน์หรือระบบสะสมแต้ม ค่อยเพิ่มรอบหลังเมื่อเห็นว่าคนใช้แล้ว`,
          ],
          list: [
            `เรื่องไหนเจอทุกวัน ทำก่อน`,
            `เรื่องไหนทำผิดแล้วเสียเงินหรือเสียลูกค้า ทำก่อน`,
            `เรื่องที่ดูเท่แต่ใช้นานๆ ครั้ง รอไว้ก่อน`,
          ],
        },
        {
          h: `ทำตัวอย่างให้คนในร้านลองกดก่อน`,
          p: [
            `ก่อนเขียนแอปจริง ควรมีหน้าจอตัวอย่างที่กดดูได้ ให้คนที่จะใช้จริงลอง ทั้งพนักงานหน้าร้านและเจ้าของ`,
            `คนใช้จริงจะชี้ได้ทันทีว่าคำไหนไม่เข้าใจ ปุ่มไหนหาไม่เจอ ขั้นตอนไหนไม่ตรงกับที่ร้านทำอยู่ แก้ตอนนี้ถูกกว่าแก้ตอนแอปเสร็จแล้วหลายเท่า`,
          ],
          quote: `แอปที่ดีต้องใช้ได้ตอนร้านยุ่งที่สุด ไม่ใช่แค่ตอนนั่งดูในห้องประชุม`,
        },
        {
          h: `แอปต้องคุยกับของที่ร้านใช้อยู่แล้ว`,
          p: [
            `ถ้าร้านใช้ LINE OA เครื่องคิดเงิน หรือโปรแกรมบัญชีอยู่แล้ว แอปใหม่ควรส่งข้อมูลถึงกันได้ ไม่อย่างนั้นพนักงานต้องพิมพ์ข้อมูลเดิมซ้ำสองที่ และตัวเลขจะไม่ตรงกัน`,
            `บางครั้งไม่ต้องทำแอปให้โหลดเลยด้วยซ้ำ LINE OA หรือ LINE Mini App ที่ลูกค้าใช้อยู่ทุกวันอาจพอแล้ว ลองถามทีมที่จะทำให้ช่วยเทียบให้ดูก่อน`,
          ],
        },
        {
          h: `เปิดใช้แล้ว ดูว่าคนใช้จริงไหม แล้วค่อยปรับ`,
          p: [
            `หลังเปิดใช้ อย่าดูแค่ยอดโหลด ให้ดูว่างานที่ตั้งใจให้ดีขึ้น ดีขึ้นจริงไหม คนในร้านใช้ทุกวันหรือกลับไปจดสมุด ลูกค้าหยุดกลางทางตรงไหน`,
            `ทีม Haliviq ทำตั้งแต่คุยปัญหา ออกแบบ เขียนแอป ทดสอบ จนเปิดใช้และดูแลต่อ ถ้าอยากรู้ว่าร้านคุณควรเริ่มจากเรื่องไหน ทักมาคุยกับทีม Haliviq ได้เลย`,
          ],
        },
      ],
      takeaways: [
        `เริ่มจากงานที่เสียเวลาที่สุดในร้าน`,
        `ตั้งเป้า 1-2 เรื่องที่อยากเห็นดีขึ้น`,
        `รอบแรกทำเรื่องเดียวให้ใช้ได้จริง`,
        `ให้คนในร้านลองกดตัวอย่างก่อนเขียนจริง`,
        `แอปต้องต่อกับ LINE และของที่ร้านใช้อยู่แล้ว`,
      ],
      figCaption: `แอปที่ดีเริ่มจากงานที่ร้านทำทุกวัน แล้วค่อยเพิ่มทีละเรื่อง`,
      faq: [
        { q: `ร้านเล็กต้องทำแอปไหม`, a: `ไม่เสมอไป ถ้าลูกค้าใช้ LINE อยู่แล้ว LINE OA หรือ LINE Mini App อาจพอ ทำแอปเมื่อมีงานที่ทำซ้ำทุกวันและเครื่องมือเดิมรับไม่ไหว` },
        { q: `ทำแอปใช้เวลานานแค่ไหน`, a: `ขึ้นกับว่ารอบแรกทำกี่เรื่อง ถ้าเริ่มจากเรื่องเดียวที่สำคัญที่สุด จะได้ใช้เร็วกว่าการรอทำทุกอย่างพร้อมกัน ทีมที่ทำควรบอกระยะเวลาได้หลังคุยปัญหาแล้ว` },
        { q: `ควรใส่ AI ในแอปไหม`, a: `ใส่เมื่อมีงานที่ชัด เช่น สรุปยอดหรือช่วยตอบคำถามที่ถามบ่อย และควรมีคนตรวจก่อนในเรื่องที่ผิดแล้วเสียหาย` },
      ],
    },
    en: {
      title: `Building an App for Your Business: Where to Start`,
      excerpt: `An app people download isn't the same as an app that helps the business. Before you hire anyone, here's how to choose what to build first so your team actually uses it.`,
      metaTitle: `Building an App for Your Business: Where to Start`,
      metaDescription: `Before building a business app, start from the daily problem, build one thing that works, test it with your own staff, connect it to the tools you already use, then improve.`,
      intro: `Plenty of businesses launch an app and then watch staff keep using paper notes while customers keep sending the same questions. The issue is rarely design or coding speed. It's starting from the wrong question: "which buttons do we want?" instead of "which task wastes the most time?" Here's how to start right.`,
      sections: [
        {
          h: `Start from a daily problem, not a feature list`,
          p: [
            `"We want an app" can mean many things: customer booking, order taking for staff, a sales view for the owner. Each has very different effort.`,
            `Walk through the work from first contact to finished job. Where is data written twice? Where do customers wait? Where do mistakes happen? The most painful point is where the app should help first.`,
          ],
        },
        {
          h: `Agree on what should change`,
          p: [
            `Before building, agree on what should improve once the app is live: faster booking confirmation, accurate stock counts, the owner seeing each branch's sales every evening instead of at month end.`,
            `One or two goals the business will actually feel are enough. They make it easy to decide what to build now and what can wait.`,
          ],
        },
        {
          h: `Make one thing work, then grow`,
          p: [
            `Putting everything into the first release slows the project, stretches the budget and delays learning whether people use it. Let version one do one important job end to end.`,
            `A clinic might start with booking, reminders and the client history staff use every day, and add online payment or loyalty later, once the basics are in use.`,
          ],
          list: [
            `Tasks that happen every day come first`,
            `Tasks where mistakes cost money or customers come first`,
            `Impressive features used once in a while can wait`,
          ],
        },
        {
          h: `Let your team try a clickable prototype`,
          p: [
            `Before real development, build screens people can tap through and put them in front of the people who will use them, front-desk staff and owners alike.`,
            `They'll immediately spot confusing words, hidden buttons and steps that don't match how the business works. Fixing that now is far cheaper than after launch.`,
          ],
          quote: `A good business app works at your busiest hour, not just in a meeting room demo.`,
        },
        {
          h: `Connect to the tools you already use`,
          p: [
            `If you already use a messaging channel, a point-of-sale system or accounting software, the new app should share data with them. Otherwise staff type the same data twice and the numbers drift apart.`,
            `Sometimes you don't need a downloadable app at all. A tool your customers already use every day may be enough. Ask your developer to compare the options first.`,
          ],
        },
        {
          h: `After launch, check real use and adjust`,
          p: [
            `Don't stop at download counts. Check whether the target task really improved, whether staff use it daily or drift back to paper, and where customers drop off.`,
            `Haliviq handles the whole path, from understanding the problem to design, development, testing, launch and ongoing support. If you want to know where your business should start, talk to the Haliviq team.`,
          ],
        },
      ],
      takeaways: [
        `Start with the task that wastes the most time`,
        `Set one or two goals you want to see improve`,
        `Version one should do one job well`,
        `Test a clickable prototype with your own staff`,
        `Connect the app to the tools you already use`,
      ],
      figCaption: `A good business app starts with daily work, then grows one step at a time`,
      faq: [
        { q: `Does a small business need its own app?`, a: `Not always. If customers already reach you through a messaging app, that may be enough. Build an app when a daily task outgrows your current tools.` },
        { q: `How long does it take to build a business app?`, a: `It depends on the scope of the first release. Starting with the single most important task gets you live sooner. A good team can estimate after understanding the problem.` },
        { q: `Should we add AI to the app?`, a: `Add it for a clear task, such as summarizing sales or answering common questions, and keep a person reviewing anything where mistakes are costly.` },
      ],
    },
  },
]
