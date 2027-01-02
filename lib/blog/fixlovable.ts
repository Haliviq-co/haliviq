import type { Article } from '@/lib/blog-types'

// Written from scratch by Haliviq (no Soro draft used). Lovable facts checked against docs.lovable.dev on 2026-12-24; English sections on restoring, Supabase, sign-in and payments on 2027-01-01.
export const fixLovableArticles: Article[] = [
  {
    slug: 'fix-lovable-app',
    cat: 'AI',
    date: '2026-12-24',
    readMin: 7,
    tags: ['Lovable', 'fix Lovable app', 'AI-built apps', 'Vibe Coding', 'Supabase'],
    related: ['lovable-app-security-checklist', 'ai-for-small-shops', 'before-hiring-web-developer-checklist'],
    th: {
      title: 'แอป Lovable พังตอนคนอื่นใช้ ดูจากอาการแล้วแก้ให้ถูกจุด',
      excerpt: 'เราใช้เองได้ แต่ลูกค้าเข้าไม่ได้ แก้แล้วกลับมาเป็นอีก หรือข้อมูลหาย ดูทีละอาการว่าน่าจะเกิดจากอะไร และควรทำอะไรก่อน',
      metaTitle: 'แอป Lovable พัง ดูจากอาการ แล้วแก้ให้ถูกจุด',
      metaDescription: 'แอป Lovable ใช้เองได้แต่ลูกค้าเข้าไม่ได้ ขึ้นจริงแล้วพัง หรือแก้แล้วกลับมาเป็นอีก ดูสาเหตุจากอาการ วิธีกันข้อมูลหาย และเมื่อไรควรให้คนช่วย',
      intro: 'กดเองทุกปุ่มก็ใช้ได้ดี แต่พอส่งลิงก์ให้ลูกค้า คนหนึ่งเข้าไม่ได้ อีกคนกดครั้งเดียวได้สองรายการ ยิ่งสั่ง AI แก้ก็ยิ่งมีเรื่องใหม่ หยุดสั่งก่อนสักครู่ แล้วมาดูว่าแอปเป็นอาการไหน เพราะแต่ละอาการแก้ไม่เหมือนกัน',
      sections: [
        {
          h: 'กันข้อมูลหายก่อนลงมือ',
          p: [
            'เปิดหน้า History ใน Lovable หาเวอร์ชันล่าสุดที่ยังใช้ได้ แล้วกดบุ๊กมาร์กไว้ ถ้าแก้แล้วแย่ลงจะได้กลับมาตรงนี้ได้ แต่สิ่งที่ได้คืนคือตัวแอป รายชื่อลูกค้าหรือรายการขายที่ถูกลบไปแล้วจะไม่กลับมาด้วย',
            'ถ้าใช้ฐานข้อมูลที่ Lovable มีให้ เขาเก็บสำรองให้วันละครั้ง ย้อนได้ราว 14 วัน และเรากดส่งออกเก็บเองได้ทุก 24 ชั่วโมง ควรส่งออกไว้ก่อนแก้เรื่องใหญ่ทุกครั้ง ส่วนรูปและไฟล์ที่อัปโหลดต้องโหลดเก็บแยก',
            'ระวังตอนกดกู้ข้อมูลสำรอง เพราะจะทับของปัจจุบันทั้งหมด อะไรที่บันทึกหลังวันนั้นจะหาย',
          ],
          quote: 'ย้อนเวอร์ชัน ได้แอปคืน แต่ไม่ได้ข้อมูลคืน',
        },
        {
          h: 'อาการที่ 1: เราใช้ได้ แต่คนอื่นใช้ไม่ได้',
          p: [
            'เราลองด้วยบัญชีเจ้าของมาตลอด เลยไม่เห็นสิ่งที่ลูกค้าเจอ ให้สมัครบัญชีใหม่ด้วยอีเมลอื่น เปิดในหน้าต่างแบบไม่ระบุตัวตน แล้วลองใช้ตั้งแต่ต้นจนจบ',
            'ถ้าหน้าจอว่าง หรือขึ้นข้อความภาษาอังกฤษว่า permission denied หรือ row-level security มักเป็นที่กฎว่าใครดูหรือแก้ข้อมูลไหนได้ อย่าแก้ด้วยการปิดกฎนี้ ข้อความจะหายไปก็จริง แต่คนแปลกหน้าอาจเปิดดูข้อมูลลูกค้าของเราได้',
            'ให้สั่งว่าแต่ละคนเห็นได้เฉพาะข้อมูลของตัวเอง แล้วลองด้วยสองบัญชีว่าไม่เห็นของกันและกัน',
          ],
        },
        {
          h: 'อาการที่ 2: ตอนลองดี พอเปิดใช้จริงแล้วพัง',
          p: [
            'แปลว่ามีบางอย่างในตัวที่เปิดใช้จริงไม่เหมือนตัวที่ลอง ไล่ดู 4 จุดนี้ก่อน ถ้าไม่แน่ใจ ถาม Lovable ทีละข้อได้',
          ],
          list: [
            'พอล็อกอินแล้วเด้งกลับไปหน้าที่ใช้ลอง',
            'ระบบรับเงินหรือส่งอีเมลยังเป็นแบบทดลอง',
            'รหัสเชื่อมต่อบางตัวยังไม่ได้ใส่ในตัวที่เปิดใช้จริง',
            'เปลี่ยนชื่อเว็บแล้ว แต่ยังไม่ได้แจ้งระบบล็อกอินหรือระบบรับเงิน',
          ],
        },
        {
          h: 'อาการที่ 3: แก้แล้วกลับมาเป็นอีก หรือแก้จุดนี้พังจุดโน้น',
          p: [
            'คู่มือของ Lovable แนะนำให้กด Try to fix แค่หนึ่งหรือสองครั้ง ถ้าไม่หายให้เปลี่ยนไปใช้ Plan mode ซึ่งช่วยหาสาเหตุโดยยังไม่แตะแอป แล้วพิมพ์ตามตัวอย่างข้างล่าง',
            'ถ้าแก้ราคาที่หน้าหนึ่งแล้วอีกหน้าผิด มักเป็นเพราะคิดเลขเรื่องเดียวกันไว้หลายที่ ให้ถามว่าคิดราคาตรงไหนบ้าง แล้วสั่งให้คิดที่เดียว ทุกหน้าใช้ผลเดียวกัน',
          ],
          quote: 'ลูกค้ากดจองจากมือถือ แล้วหน้าจอโหลดใหม่ ไม่มีการจองเข้ามา ที่ถูกคือต้องบันทึกและขึ้นว่าจองแล้ว ช่วยหาสาเหตุและอธิบายก่อน ยังไม่ต้องแก้อะไร',
        },
        {
          h: 'อาการที่ 4: ข้อมูลหาย ซ้ำ หรือผิด',
          p: [
            'ลองทำให้มันเกิดซ้ำให้ได้ก่อน ทำซ้ำได้เมื่อไรก็หาต้นเหตุง่ายขึ้นมาก ถ้าเกี่ยวกับเงิน ให้ปิดส่วนนั้นไว้ก่อนจนกว่าจะรู้สาเหตุ',
          ],
          list: [
            'กดปุ่มบันทึกรัวๆ สองครั้ง',
            'ปิดเน็ตตอนกำลังบันทึก',
            'ให้สองคนซื้อของชิ้นสุดท้ายพร้อมกัน',
            'จ่ายเงินไม่ผ่าน แล้วดูว่ารายการขึ้นว่าอะไร',
          ],
        },
        {
          h: 'เมื่อไรควรให้คนมาดู',
          p: [
            'ถ้าเจอข้อใดข้อหนึ่งข้างล่างนี้ ให้คนที่เขียนโค้ดเป็นมาดูดีกว่าลองต่อเอง ส่วนใหญ่เริ่มจากซ่อมของเดิมก่อนได้ ยังไม่ต้องทำใหม่ ถ้าใครบอกให้รื้อทั้งหมด ให้เขาชี้ให้ดูก่อนว่าผิดตรงไหน',
            'Haliviq รับแก้แอปที่ทำด้วย Lovable ต่อจากของเดิม เราตรวจก่อน แล้วบอกว่าอะไรต้องรีบ อะไรรอได้ และราคาเท่าไร คุณตัดสินใจทีหลังได้ บัญชีทุกอย่างยังเป็นชื่อคุณ ทัก LINE @haliviq หรือโทร 090-918-9009',
          ],
          list: [
            'ลูกค้าเห็นข้อมูลของคนอื่น ให้ปิดส่วนนั้นทันที',
            'ยอดเงินในแอปไม่ตรงกับระบบรับเงิน',
            'แอปเก็บข้อมูลสุขภาพ การเงิน หรือบัตรประชาชน',
            'เรื่องเดิมกลับมาเป็นครั้งที่สาม',
          ],
        },
      ],
      takeaways: [
        'บุ๊กมาร์กเวอร์ชันที่ใช้ได้ และส่งออกข้อมูลเก็บไว้ก่อนแก้',
        'ลองด้วยบัญชีใหม่บนมือถือจริง ไม่ใช่บัญชีเจ้าของ',
        'แก้สองครั้งไม่หาย ให้หยุดแล้วถามหาสาเหตุก่อน',
        'อย่าปิดกฎการเข้าถึงข้อมูลเพื่อให้ข้อความผิดพลาดหายไป',
        'เรื่องเงินและข้อมูลส่วนตัว ให้คนที่รู้โค้ดตรวจ',
      ],
      figCaption: 'ดูอาการ หาสาเหตุ แก้แล้วลอง ทีละเรื่อง',
      faq: [
        {
          q: 'เขียนโค้ดไม่เป็น แก้แอป Lovable เองได้ไหม',
          a: 'หลายเรื่องแก้เองได้ เช่น หน้าตา ข้อความ และแบบฟอร์ม ส่วนเรื่องรับเงินและข้อมูลส่วนตัว ควรให้คนที่รู้โค้ดตรวจ',
        },
        {
          q: 'ย้อนเวอร์ชันแล้วได้เครดิตคืนไหม',
          a: 'ไม่ได้คืน Lovable คิดตามงานที่ทำไปแล้ว แต่ละบัญชีมีสิทธิ์แก้ฟรี 10 ครั้ง ใช้ไปแล้วแต่ละครั้งจะกลับมาใช้ได้อีกหลัง 24 ชั่วโมง',
        },
        {
          q: 'ให้ Haliviq แก้ ใช้เวลานานแค่ไหน',
          a: 'แอปที่ไม่ใหญ่มากมักใช้ 2–3 สัปดาห์ ตั้งแต่ตรวจจนเปิดใช้ ถ้าแอปใหญ่หรือมีช่องโหว่หนัก อาจใช้ 4–6 สัปดาห์',
        },
      ],
    },
    en: {
      title: 'How to Fix a Lovable App That Breaks With Real Users',
      excerpt: 'Your Lovable app worked in the preview and broke with real users. Find the cause by symptom, fix it without breaking three other things, and know when to stop.',
      metaTitle: 'How to Fix a Lovable App That Breaks With Real Users',
      metaDescription: 'Lovable app stuck in a fix loop, failing after publish, or showing the wrong data? Find the cause by symptom, protect your data, and know when to get help.',
      intro: 'Your app looked finished. You clicked through it, everything worked, and you sent the link to your first customers. Then someone could not sign in, an order saved twice, and every fix you asked for broke something else. You probably do not need to start over. You do need to stop prompting for a few minutes and work out which kind of problem you have.',
      sections: [
        {
          h: 'Before you change anything, protect your data',
          p: [
            'Lovable keeps a version of your project every time it makes a change, so you can go back to one that worked. Click History in the top bar, find the last good version, and bookmark it. To restore it, click Revert on that version and confirm. The catch that surprises people is that reverting restores your code, not your data. If a bad change deleted or overwrote customer records, an older version will not bring them back.',
            'If your project uses Lovable\'s built-in backend, you have the two safety nets below. Neither includes uploaded files such as photos and PDFs, so download those separately. If you connected your own Supabase project, check your backup settings there instead.',
          ],
          list: [
            'Daily backups: Lovable takes one a day and keeps roughly the last 14 days. Restoring one replaces the whole database, so anything saved after that backup is lost',
            'A manual export: you can request one every 24 hours. Do this before any big fix, and before restoring a backup',
          ],
          quote: 'Reverting restores your code, not your data.',
        },
        {
          h: '"It works for me, but not for my users"',
          p: [
            'You have been testing as the owner, on your own account, with your own data. Create a brand new account with a different email, open the app in a private window, and go through it as a customer would.',
            'If new users see empty pages or a "permission denied" or "row-level security" message, the likely cause is the database access rules. These decide who can read and write each record.',
            'Do not fix this by turning the rules off. The error goes away, but strangers may then be able to read your customers\' data. Ask for a rule that lets each user reach only their own records, then test with two accounts to confirm that one cannot see the other\'s.',
          ],
        },
        {
          h: '"It worked in the preview and broke after I published"',
          p: [
            'The live site does not update by itself. It keeps showing the version you last published until you click Publish again, so rule that out first. The preview and the live site share the same data, so a database change affects both straight away.',
            'If the latest version is live and still broken, something is set up differently between the two places. Check these four.',
          ],
          list: [
            'Sign-in redirects that still point to the preview address',
            'A payment or email service still using test keys',
            'A key or setting that was never added to the live version',
            'A custom domain that the sign-in or payment provider does not know about',
          ],
        },
        {
          h: 'Sign-in errors: login works in preview but not on the live site',
          p: [
            'Lovable\'s docs give one main cause: the published address or custom domain is missing from the list of allowed redirect URLs. Where you fix it depends on your setup.',
            'After the change, test in a private window on the live address, once with email and once with each other sign-in method you offer.',
          ],
          list: [
            'Built-in backend: open More, then Users, and check the address settings under Advanced',
            'Your own Supabase project: set the Site URL and redirect URLs in the Supabase dashboard, not in Lovable',
            'Google sign-in with your own credentials: add every redirect address to your Google OAuth client too. A missing one causes a "redirect URI mismatch" error',
          ],
        },
        {
          h: 'The Lovable and Supabase connection broke',
          p: [
            'If Lovable shows "Supabase connection issue", its docs list two likely reasons: the linked project was deleted in Supabase, or your workspace lost access to the Supabase organization. An expired connection can also stop you from publishing.',
            'Open the Supabase dashboard first. Check that the project still exists, that it is not paused, and that you are signed in to the right organization. Then disconnect and reconnect it from Lovable. According to the docs, disconnecting does not change your code or delete anything in Supabase, but export your data first anyway.',
          ],
        },
        {
          h: 'Payments work in preview but not in production',
          p: [
            'With Lovable\'s built-in payments, the preview runs in test mode and only takes test cards. The published app does not take real money until you finish the go-live steps.',
            'If you connected your own Stripe account instead, be careful: the preview has no separate test mode. With a live key, a payment made in the preview is a real charge.',
            'Also check that an order is marked as paid only when Stripe confirms it, not when the customer reaches the thank-you page. That confirmation comes through a webhook, a message Stripe sends to your app. With your own Stripe account, webhooks are off until you set them up.',
          ],
        },
        {
          h: '"It keeps fixing the same bug" or "every fix breaks something else"',
          p: [
            'Lovable\'s own guide says to use Try to fix once or twice, then change your approach. Repeated blind fixes pile up code that hides the real problem. Switch to Plan mode, which looks into the problem without touching your code, and send something like the example below. If the explanation does not match what you are seeing, say so before you approve a fix.',
            'When every fix breaks something else, the same logic is often written in several places. A price calculated on the product page, again in the cart and again at checkout will sooner or later give three different answers. Ask where the calculation happens and how many copies exist. The lasting fix is to do it once, on the server, and have every screen use that result.',
            'If the code is already tangled, go back to the version you bookmarked and make the change again in smaller steps.',
          ],
          quote: 'When a customer submits the booking form on a phone, the page reloads and no booking is saved. It should save the booking and show a confirmation. Find the cause and explain it to me. Do not change anything yet.',
        },
        {
          h: '"Records are missing, doubled or wrong"',
          p: [
            'Try to cause it on purpose. Double-click the submit button. Turn off the Wi-Fi halfway through. Have two people buy the last item at the same time. If you can repeat the problem, you can fix it. If money is involved, pause that feature until you know the cause.',
          ],
        },
        {
          h: 'Write a bug report, not a complaint',
          p: [
            '"Checkout is broken, please fix" leaves the AI guessing. So does sending five problems in one message. Handle one at a time and include the five things below. This also works for a human developer, and it will save you paid hours.',
          ],
          list: [
            'Who: a new customer, signed in, on an iPhone',
            'What they did: added two items and tapped Pay',
            'What happened: the card was charged but the order still says "pending"',
            'What should happen: the order changes to "paid" once the payment is confirmed',
            'What to leave alone: do not change the product pages or the design',
          ],
        },
        {
          h: 'Test the fix before your customers do',
          p: [
            'Open the published app, not the preview, and go through the list below.',
            'Lovable also runs security checks and lists what it finds. Run the full set and fix the critical items before you publish. Lovable says itself that these checks cannot guarantee an app is secure. Our Lovable security checklist, in the related articles, covers what to look at by hand.',
          ],
          list: [
            'Sign up, sign out, sign back in, and reset the password',
            'The main task from start to finish on a real phone',
            'A failed payment and a refund, not only a successful one',
            'Two accounts side by side, with no shared data',
            'The feature you fixed last time, in case this change broke it',
          ],
        },
        {
          h: 'When to stop, and whether to repair or rebuild',
          p: [
            'Bring in a developer if any of the points below are true. Repair is usually the better place to start: screens, copy and working features can often stay while the weak parts are replaced underneath. A rebuild makes sense when the data is structured wrong at the root. Ask anyone who recommends one to show you the specific problem in your code first.',
            'You are not locked in either way. Lovable can sync your code to GitHub, where any developer can pick it up. Moving the database and sign-in is separate work and needs its own plan.',
            'Haliviq finishes and repairs apps built with Lovable, Bolt, Cursor and similar tools. We start with a fixed-price audit: we read the code, rank the risks in plain English, and quote the fixes before you commit to them. We do not need your production passwords, and every account stays in your name. Send the one problem that bothers you most on WhatsApp at +1 (206) 379-3643, or email info@haliviq.com.',
          ],
          list: [
            'One user can see another user\'s information. Take that feature offline now',
            'The app takes payments and the numbers do not match your payment provider',
            'You store health, financial or identity information',
            'The same bug has come back three times',
            'You are putting off a launch because you do not trust the app',
          ],
        },
      ],
      takeaways: [
        'Bookmark a working version first, and export your data. Reverting does not restore data',
        'Test as a new user, in a private window, on a real phone',
        'After two failed fixes, stop and ask for the cause before asking for another change',
        'Never turn off database access rules to make an error disappear',
        'If payments or private data are involved, get the code reviewed',
      ],
      figCaption: 'One problem at a time: spot the symptom, find the cause, fix and test',
      faq: [
        {
          q: 'Can I fix a Lovable app without knowing how to code?',
          a: 'Often, yes. Layout, text, forms and simple flows are reasonable to fix by prompting. Have someone review payments, permissions and private data.',
        },
        {
          q: 'Does reverting in Lovable refund the credits I used?',
          a: 'No. Lovable charges for the work it did, even if you later revert it. Your account includes 10 free fixes, and each becomes available again 24 hours after you use it.',
        },
        {
          q: 'How long does it take a developer to get a Lovable app ready for launch?',
          a: 'For a focused app with a moderate set of features, we typically need 2 to 3 weeks from audit to launch. Larger apps, or ones with serious security gaps, can take 4 to 6 weeks.',
        },
        {
          q: 'What maintenance does a Lovable app need after launch?',
          a: 'Plan a short check every month: export the data, run the security checks, test sign-up and payment on the live site, and confirm that connected services such as Supabase and Stripe are still working. Check again after every large change.',
        },
        {
          q: 'Can a developer keep working on it outside Lovable?',
          a: 'Yes. Your code can be synced to GitHub and worked on with other tools. If you use the built-in backend, the database, files and sign-in settings have to be moved separately.',
        },
      ],
    },
  },
]
