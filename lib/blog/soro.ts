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
]
