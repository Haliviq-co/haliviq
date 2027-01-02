import type { Article } from '@/lib/blog-types'

export const qaArticles: Article[] = [
  {
    slug: 'how-to-write-test-cases',
    cat: 'Technology',
    date: '2026-12-15',
    updated: '2027-01-02',
    readMin: 8,
    tags: ['test case', 'software testing', 'QA', 'test case template', 'regression testing'],
    related: ['accessibility-wcag', 'nextjs-perf', 'build-vs-buy'],
    th: {
      title: 'Test Case คืออะไร และวิธีเขียนให้ทีมใช้ได้จริง พร้อมเทมเพลต',
      excerpt: 'Test Case ที่ดีต้องให้คนอื่นหยิบไปรันได้โดยไม่ต้องถามคนเขียน บทความนี้สรุปช่องที่ต้องมี วิธีเลือกว่าจะเขียนกรณีไหน และตัวอย่างจากหน้าล็อกอินจริง',
      metaTitle: 'Test Case คืออะไร วิธีเขียน พร้อมตัวอย่างและเทมเพลตฟรี',
      metaDescription: 'Test Case คือขั้นตอนตรวจระบบที่ใครหยิบไปรันก็ได้ผลเทียบกันได้ ดูวิธีเขียนทีละช่อง ตัวอย่างหน้าล็อกอิน และดาวน์โหลดเทมเพลตฟรี ใช้กับ Excel และ Google Sheets',
      intro: 'หลายทีมมี Test Case อยู่ในสเปรดชีต แต่พอถึงวันทดสอบจริง คนรันกลับต้องเดินไปถามคนเขียนว่าแต่ละข้อหมายถึงอะไร Test Case แบบนั้นเสียเวลามากกว่าช่วย บทความนี้รวบรวมวิธีที่ทีม QA ของเราใช้เขียน Test Case ให้คนอื่นรันต่อได้ทันที ตรวจผลได้ชัด และใช้ซ้ำได้ทุกครั้งที่ปล่อยเวอร์ชันใหม่',
      sections: [
        {
          h: 'Test Case คืออะไร และต่างจาก Test Scenario อย่างไร',
          p: [
            'Test Case (เทสเคส หรือกรณีทดสอบ) คือรายการตรวจระบบหนึ่งเรื่อง ที่บอกว่าต้องเตรียมอะไร กรอกอะไร ทำอะไรทีละขั้น และต้องเห็นผลแบบไหนถึงจะถือว่าผ่าน',
            'Test Scenario คือเรื่องที่อยากตรวจในภาพกว้าง เช่น "ผู้ใช้ล็อกอินได้" ส่วน Test Case คือขั้นตอนที่ละเอียดพอจะรันได้จริง เช่น "กรอกอีเมลที่ลงทะเบียนแล้วกับรหัสผ่านที่ผิด แล้วกดเข้าสู่ระบบ ต้องเห็นข้อความแจ้งว่ารหัสผ่านไม่ถูกต้อง และยังอยู่หน้าเดิม"',
            'หนึ่ง Scenario มักแตกเป็นหลาย Test Case เพราะต้องครอบคลุมทั้งกรณีที่ผ่าน และกรณีที่ควรถูกปฏิเสธ ถ้าเขียนแค่ Scenario ทุกคนจะทดสอบไม่เหมือนกัน และผลที่ได้จะเทียบกันไม่ได้',
          ],
          table: {
            head: ['คำ', 'คืออะไร', 'ตัวอย่าง'],
            rows: [
              ['Test Scenario', 'เรื่องที่อยากตรวจ แบบกว้างๆ', 'ผู้ใช้ล็อกอินได้'],
              ['Test Case', 'ขั้นตอนและผลที่ต้องได้ ของเรื่องย่อยหนึ่งเรื่อง', 'ใส่รหัสผิด ต้องเห็นข้อความเตือน'],
              ['Test Script', 'โค้ดที่ทดสอบแทนคน', 'โปรแกรมเปิดหน้าล็อกอินและกรอกให้เอง'],
              ['Test Suite', 'Test Case หลายข้อที่รันด้วยกันเป็นชุด', 'ชุดล็อกอินทั้งหมด 5 ข้อ'],
            ],
          },
        },
        {
          h: 'ช่องที่ Test Case ทุกข้อควรมี',
          p: [
            'ไม่จำเป็นต้องใช้เครื่องมือแพง สเปรดชีตธรรมดาก็พอ ขอแค่ทุกข้อมีช่องเดียวกัน คนที่หยิบไปรันจะได้ไม่ต้องเดา',
          ],
          list: [
            'รหัส (ID): เช่น LOGIN-003 ใช้อ้างอิงเวลารายงานบั๊ก',
            'ชื่อสั้น: บอกว่าตรวจอะไร เช่น "ล็อกอินด้วยรหัสผ่านผิด"',
            'เงื่อนไขก่อนเริ่ม: เช่น มีบัญชีทดสอบที่ลงทะเบียนแล้ว และยังไม่ได้ล็อกอิน',
            'ข้อมูลทดสอบ: ค่าที่ต้องกรอกจริง ไม่ใช่ "รหัสผ่านผิดอะไรก็ได้"',
            'ขั้นตอน: เป็นข้อๆ ทีละการกระทำ',
            'ผลที่คาดหวัง: สิ่งที่ต้องเห็นหรือต้องเกิดขึ้น เขียนให้ตรวจได้ว่าผ่านหรือไม่ผ่าน',
            'ความสำคัญ: สูง กลาง ต่ำ ใช้เลือกว่าจะรันข้อไหนก่อนเมื่อเวลาน้อย',
          ],
        },
        {
          h: 'เทมเพลต Test Case ดาวน์โหลดฟรี',
          p: [
            'ตารางนี้คือเทมเพลตที่มีช่องครบตามหัวข้อก่อนหน้า ไฟล์ที่ดาวน์โหลดมีช่องผลจริง ผ่าน/ไม่ผ่าน และหมายเหตุเพิ่มให้ด้วย เปิดได้ทั้ง Excel และ Google Sheets ลบตัวอย่างออกแล้วใส่ของทีมคุณได้เลย',
          ],
          table: {
            head: ['รหัส', 'ชื่อ', 'เงื่อนไขก่อนเริ่ม', 'ข้อมูลทดสอบ', 'ขั้นตอน', 'ผลที่คาดหวัง', 'ความสำคัญ'],
            rows: [
              ['LOGIN-001', 'ล็อกอินสำเร็จ', 'มีบัญชีทดสอบ และยังไม่ได้ล็อกอิน', 'test@example.com กับรหัสที่ถูกต้อง', '1. กรอกอีเมลและรหัส 2. กดเข้าสู่ระบบ', 'ไปหน้าแดชบอร์ด และเห็นชื่อผู้ใช้มุมขวาบน', 'สูง'],
              ['LOGIN-002', 'รหัสผ่านผิด', 'มีบัญชีทดสอบ และยังไม่ได้ล็อกอิน', 'test@example.com กับรหัส Wrong-1234', '1. กรอกอีเมลและรหัส 2. กดเข้าสู่ระบบ', 'เห็นข้อความ "อีเมลหรือรหัสผ่านไม่ถูกต้อง" และยังอยู่หน้าเดิม', 'สูง'],
              ['LOGIN-003', 'ไม่กรอกอะไรเลย', 'ยังไม่ได้ล็อกอิน', 'เว้นว่างทั้งสองช่อง', '1. กดเข้าสู่ระบบ', 'เห็นข้อความเตือนใต้ช่องทั้งสอง', 'กลาง'],
            ],
          },
          download: { label: 'ดาวน์โหลดเทมเพลต (CSV)', file: '/files/test-case-template-th.csv' },
          cta: { text: 'ไม่มีเวลาเขียนเอง? ทีม QA ของเรารับเขียน Test Case และ Test Script เป็นภาษาไทยหรืออังกฤษ ส่งให้ทีมคุณใช้ต่อได้', label: 'ดูบริการรับเขียน Test Case', path: 'services/qa-testing' },
        },
        {
          h: 'เลือกให้ครบ: กรณีปกติ กรณีขอบ และกรณีผิดพลาด',
          p: [
            'ทีมส่วนใหญ่เขียนแค่กรณีปกติ คือผู้ใช้ทำทุกอย่างถูก แต่บั๊กที่หลุดไปถึงลูกค้ามักอยู่ในอีกสองกลุ่ม กรณีขอบคือค่าที่อยู่ตรงขอบเขต เช่น ช่องที่รับได้ 50 ตัวอักษร ให้ลอง 50 และ 51 ส่วนกรณีผิดพลาดคือสิ่งที่ระบบต้องปฏิเสธอย่างสุภาพ เช่น ช่องว่าง อีเมลผิดรูปแบบ หรือบัตรที่ชำระเงินไม่ผ่าน',
            'วิธีคิดง่ายๆ คือถามทุกช่องที่ผู้ใช้กรอกว่า ถ้าเว้นว่างจะเป็นอย่างไร ถ้ายาวเกินจะเป็นอย่างไร และถ้าใส่ภาษาไทย อีโมจิ หรือช่องว่างข้างหน้าจะเป็นอย่างไร คำถามสามข้อนี้จับบั๊กได้มากกว่าที่คิด',
          ],
          quote: 'บั๊กที่ลูกค้าเจอ ส่วนใหญ่อยู่ในกรณีที่ไม่มีใครเขียน Test Case ไว้',
        },
        {
          h: 'ตัวอย่าง: Test Case หน้าล็อกอิน',
          p: [
            'ตัวอย่างนี้ใช้ได้กับเว็บหรือแอปเกือบทุกตัว ลองดูว่าแต่ละข้อบอกข้อมูลและผลที่คาดหวังชัดพอให้คนอื่นรันได้เลย',
          ],
          list: [
            'LOGIN-001 ล็อกอินสำเร็จ: กรอก test@example.com กับรหัสที่ถูกต้อง กดเข้าสู่ระบบ ต้องไปหน้าแดชบอร์ดและเห็นชื่อผู้ใช้มุมขวาบน',
            'LOGIN-002 รหัสผ่านผิด: กรอกอีเมลเดิมกับรหัสผิด ต้องเห็นข้อความ "อีเมลหรือรหัสผ่านไม่ถูกต้อง" และไม่บอกว่าผิดช่องไหน',
            'LOGIN-003 ช่องว่าง: กดเข้าสู่ระบบโดยไม่กรอกอะไร ต้องเห็นข้อความใต้ช่องทั้งสอง และไม่มีคำขอส่งไปเซิร์ฟเวอร์',
            'LOGIN-004 ใส่ช่องว่างหน้าอีเมล: กรอก " test@example.com" ระบบต้องตัดช่องว่างและล็อกอินได้',
            'LOGIN-005 ลองผิดหลายครั้ง: ใส่รหัสผิด 5 ครั้งติด ต้องถูกพักการล็อกอินตามนโยบาย และแจ้งเวลาที่ลองใหม่ได้',
          ],
        },
        {
          h: 'ตัวอย่าง: Test Case หน้าชำระเงิน',
          p: [
            'หน้าชำระเงินควรเขียนให้ละเอียดกว่าหน้าอื่น เพราะพลาดแล้วกระทบเงินของลูกค้าโดยตรง ทดสอบด้วยโหมดทดสอบของผู้ให้บริการชำระเงิน อย่าใช้บัตรจริง',
          ],
          list: [
            'PAY-001 จ่ายสำเร็จ: จ่ายยอด 500 บาท ต้องเห็นหน้ายืนยัน ยอดตรงกัน และสถานะออเดอร์เปลี่ยนเป็นชำระแล้ว',
            'PAY-002 บัตรถูกปฏิเสธ: ใช้บัตรทดสอบที่จ่ายไม่ผ่าน ต้องเห็นเหตุผลที่อ่านเข้าใจ ของในตะกร้ายังอยู่ และลองใหม่ได้',
            'PAY-003 กดจ่ายซ้ำ: กดปุ่มจ่ายสองครั้งติดกัน ต้องตัดเงินครั้งเดียว และมีออเดอร์เดียว',
            'PAY-004 QR หมดอายุ: ปล่อยให้ QR พร้อมเพย์หมดเวลา ต้องแจ้งว่าหมดอายุและขอ QR ใหม่ได้',
            'PAY-005 เน็ตหลุดหลังจ่าย: ปิดเน็ตก่อนหน้ายืนยันขึ้น แล้วเปิดใหม่ สถานะออเดอร์ต้องตรงกับเงินที่จ่ายจริง',
          ],
        },
        {
          h: 'ข้อผิดพลาดที่เจอบ่อย',
          p: [
            'ข้อแรกคือผลที่คาดหวังกำกวม เช่น "ระบบทำงานปกติ" ซึ่งตรวจไม่ได้ว่าผ่านหรือไม่ ข้อที่สองคือรวมหลายเรื่องไว้ในข้อเดียว พอไม่ผ่านก็ไม่รู้ว่าพังตรงไหน ข้อที่สามคือ Test Case ไม่ถูกอัปเดตเมื่อหน้าจอเปลี่ยน สุดท้ายทีมเลิกเชื่อชุดทดสอบทั้งชุด',
            'ทางแก้คือหนึ่งข้อตรวจหนึ่งเรื่อง เขียนผลที่คาดหวังเป็นสิ่งที่มองเห็นได้ และทุกครั้งที่ฟีเจอร์เปลี่ยน ให้แก้ Test Case ในงานเดียวกับที่แก้โค้ด',
          ],
        },
        {
          h: 'เมื่อไหร่ควรเปลี่ยนเป็นทดสอบอัตโนมัติ',
          p: [
            'Test Case ที่ต้องรันซ้ำทุกครั้งที่ปล่อยเวอร์ชัน เช่น ล็อกอิน สมัครสมาชิก และชำระเงิน เหมาะจะเขียนเป็น Test Script ให้รันอัตโนมัติ ส่วนข้อที่หน้าจอยังเปลี่ยนบ่อย หรือต้องใช้สายตาคนตัดสิน เช่น หน้าตาสวยงามหรือไม่ ควรทดสอบด้วยคนต่อไปก่อน',
            'Test Case ที่เขียนดีตั้งแต่แรกจะแปลงเป็นสคริปต์ได้ง่าย เพราะมีข้อมูลทดสอบ ขั้นตอน และผลที่คาดหวังครบอยู่แล้ว',
          ],
        },
      ],
      takeaways: [
        'Test Case ที่ดีต้องให้คนอื่นรันได้โดยไม่ต้องถามคนเขียน',
        'ทุกข้อมีช่องเดียวกัน: รหัส เงื่อนไขก่อนเริ่ม ข้อมูล ขั้นตอน ผลที่คาดหวัง ความสำคัญ',
        'เขียนให้ครบทั้งกรณีปกติ กรณีขอบ และกรณีผิดพลาด',
        'หนึ่งข้อตรวจหนึ่งเรื่อง และผลที่คาดหวังต้องตรวจได้',
        'ข้อที่รันซ้ำทุกเวอร์ชันควรเปลี่ยนเป็นทดสอบอัตโนมัติ',
      ],
      figCaption: 'โครงสร้าง Test Case หนึ่งข้อ ตั้งแต่เงื่อนไขก่อนเริ่มจนถึงผลที่คาดหวัง',
      faq: [
        { q: 'Test Case หนึ่งฟีเจอร์ควรมีกี่ข้อ?', a: 'ไม่มีตัวเลขตายตัว ฟอร์มที่มี 3 ช่องมักมี 8 ถึง 15 ข้อเมื่อนับกรณีขอบและกรณีผิดพลาดครบ ให้วัดจากความครอบคลุมของความเสี่ยง ไม่ใช่จำนวนข้อ' },
        { q: 'ใครควรเป็นคนเขียน Test Case?', a: 'QA เป็นคนเขียนหลัก แต่ควรให้นักพัฒนาและเจ้าของผลิตภัณฑ์ช่วยตรวจ เพราะแต่ละฝ่ายเห็นความเสี่ยงต่างกัน' },
        { q: 'จ้างคนนอกเขียน Test Case ได้ไหม?', a: 'ได้ ทีม QA ภายนอกจะเขียน Test Case จากความต้องการของระบบ รันให้ และส่งชุดเอกสารให้ทีมคุณใช้ต่อ เหมาะกับทีมที่ยังไม่มี QA ประจำ' },
      ],
    },
    en: {
      title: 'How to Write Test Cases Your Team Can Actually Run, with Examples',
      excerpt: 'A good test case can be run by someone who never spoke to its author. Here are the fields every case needs, how to choose which cases to write, and a worked login example.',
      metaTitle: 'How to Write Test Cases: Free Template and Examples',
      metaDescription: 'A step-by-step guide to writing test cases: the fields every case needs, covering happy, edge and negative paths, a login example and the most common mistakes.',
      intro: 'Many teams keep test cases in a spreadsheet, yet on test day the tester still has to ask the author what each line means. Test cases like that cost more time than they save. This is how our QA team writes cases that anyone can pick up and run, with results that are easy to check and that can be reused at every release.',
      sections: [
        {
          h: 'Test case versus test scenario',
          p: [
            'A test scenario is what you want to check, such as "a user can log in". A test case is a procedure precise enough to run: "enter a registered email with the wrong password and press Log in; an incorrect-password message appears and the page does not change".',
            'One scenario usually becomes several cases, because you need to cover both what should succeed and what should be refused. If you only write scenarios, everyone tests differently and the results cannot be compared.',
          ],
          table: {
            head: ['Term', 'What it is', 'Example'],
            rows: [
              ['Test scenario', 'The broad thing you want to check', 'A user can log in'],
              ['Test case', 'The steps and expected result for one specific check', 'A wrong password shows an error'],
              ['Test script', 'Code that runs the check for you', 'A program opens the page and fills in the form'],
              ['Test suite', 'A group of cases you run together', 'All five login cases'],
            ],
          },
        },
        {
          h: 'The fields every test case needs',
          p: [
            'You do not need an expensive tool. A spreadsheet is enough, as long as every case has the same fields so the person running it never has to guess.',
          ],
          list: [
            'ID: for example LOGIN-003, used when reporting a bug',
            'Short name: what it checks, such as "log in with wrong password"',
            'Preconditions: for example, a registered test account that is logged out',
            'Test data: the exact values to enter, not "any wrong password"',
            'Steps: one action per line',
            'Expected result: what must be visible or must happen, written so it clearly passes or fails',
            'Priority: high, medium or low, to decide what to run first when time is short',
          ],
        },
        {
          h: 'Free test case template',
          p: [
            'This table is a template with every field from the section above. The download adds columns for actual result, pass or fail, and notes. It opens in Excel and Google Sheets: delete the examples and add your own cases.',
          ],
          table: {
            head: ['ID', 'Name', 'Preconditions', 'Test data', 'Steps', 'Expected result', 'Priority'],
            rows: [
              ['LOGIN-001', 'Successful login', 'Test account exists, logged out', 'test@example.com with the correct password', '1. Enter email and password 2. Press Log in', 'Dashboard opens and shows the user name top right', 'High'],
              ['LOGIN-002', 'Wrong password', 'Test account exists, logged out', 'test@example.com with Wrong-1234', '1. Enter email and password 2. Press Log in', '"Incorrect email or password" appears and the page does not change', 'High'],
              ['LOGIN-003', 'Empty fields', 'Logged out', 'Both fields empty', '1. Press Log in', 'Both fields show an error message', 'Medium'],
            ],
          },
          download: { label: 'Download the template (CSV)', file: '/files/test-case-template-en.csv' },
          cta: { text: 'Short on time? Our QA team writes test cases and test scripts that your team can keep and reuse.', label: 'See our QA testing service', path: 'services/qa-testing' },
        },
        {
          h: 'Cover happy, edge and negative paths',
          p: [
            'Most teams only write the happy path, where the user does everything right. The bugs that reach customers usually live in the other two groups. Edge cases sit on a boundary: if a field accepts 50 characters, try 50 and 51. Negative cases are what the system must refuse gracefully: empty fields, a malformed email, a declined card.',
            'A simple habit is to ask three questions of every input: what happens if it is empty, what happens if it is too long, and what happens with Thai text, emoji or a leading space. Those three questions catch more bugs than you would expect.',
          ],
          quote: 'Most bugs customers find are in cases nobody wrote down.',
        },
        {
          h: 'Example: login page test cases',
          p: [
            'This set works for almost any website or app. Notice that each line gives the data and an expected result clear enough for someone else to run it straight away.',
          ],
          list: [
            'LOGIN-001 Successful login: enter test@example.com with the correct password, press Log in; the dashboard opens and shows the user name top right',
            'LOGIN-002 Wrong password: same email, wrong password; the message "Incorrect email or password" appears without saying which field is wrong',
            'LOGIN-003 Empty fields: press Log in with nothing entered; both fields show an error and no request is sent to the server',
            'LOGIN-004 Leading space: enter " test@example.com"; the space is trimmed and login succeeds',
            'LOGIN-005 Repeated failures: five wrong passwords in a row; login is paused per policy and the retry time is shown',
          ],
        },
        {
          h: 'Example: payment page test cases',
          p: [
            'Write payment cases in more detail than the rest, because a miss here costs customers real money. Use your payment provider\'s test mode, never a real card.',
          ],
          list: [
            'PAY-001 Successful payment: pay $50. The confirmation page shows the same amount and the order is marked as paid.',
            'PAY-002 Declined card: use a test card that fails. The reason is easy to understand, the cart is still full and the customer can try again.',
            'PAY-003 Double tap: press Pay twice quickly. The card is charged once and there is one order.',
            'PAY-004 Expired session: leave the payment page open until it times out. The page says so and lets the customer start again.',
            'PAY-005 Connection lost after paying: go offline before the confirmation appears, then reconnect. The order status matches what was actually charged.',
          ],
        },
        {
          h: 'Common mistakes',
          p: [
            'The first is a vague expected result such as "system works normally", which cannot pass or fail. The second is checking several things in one case, so a failure does not tell you what broke. The third is not updating cases when the screen changes, until the team stops trusting the whole suite.',
            'The fix is one check per case, an expected result you can see, and updating the test cases in the same task that changes the feature.',
          ],
        },
        {
          h: 'When to automate',
          p: [
            'Cases you run at every release, such as login, sign-up and payment, are good candidates for automated test scripts. Cases on screens that still change often, or that need human judgement such as whether a layout looks right, are better tested by people for now.',
            'Well-written manual cases convert to scripts easily, because the data, steps and expected results are already there.',
          ],
        },
      ],
      takeaways: [
        'A good test case can be run without asking its author',
        'Every case has the same fields: ID, preconditions, data, steps, expected result, priority',
        'Cover happy, edge and negative paths',
        'One check per case, with an expected result you can verify',
        'Automate the cases you rerun at every release',
      ],
      figCaption: 'The anatomy of a single test case, from preconditions to expected result',
      faq: [
        { q: 'How many test cases does one feature need?', a: 'There is no fixed number. A three-field form often needs 8 to 15 cases once edge and negative paths are included. Measure coverage of risk, not the count.' },
        { q: 'Who should write test cases?', a: 'QA leads, but developers and the product owner should review them, because each sees different risks.' },
        { q: 'Can we outsource test case writing?', a: 'Yes. An external QA team can write cases from your requirements, run them, and hand the suite to your team. It suits teams without a dedicated QA.' },
      ],
    },
  },
]
