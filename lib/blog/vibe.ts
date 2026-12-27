import type { Article } from '@/lib/blog-types'

export const vibeArticles: Article[] = [
  {
    slug: 'lovable-app-security-checklist',
    cat: 'Technology',
    date: '2026-12-08',
    readMin: 8,
    tags: ['Lovable', 'Bolt', 'Vibe Coding', 'Supabase', 'Row Level Security', 'App Security', 'AI-built apps'],
    related: ['ai-agent-guardrails', 'passkeys-passwordless', 'fix-lovable-app'],
    th: {
      title: `เช็กลิสต์ความปลอดภัยก่อนเปิดแอปที่สร้างด้วย Lovable หรือ Bolt ให้คนใช้จริง`,
      excerpt: `แอปที่ AI สร้างใช้งานได้ตอนเดโม แต่ช่องโหว่มักซ่อนอยู่ในฐานข้อมูล คีย์ลับ และการตรวจสิทธิ์ เช็กลิสต์ 10 ข้อที่ควรตรวจก่อนเปิดให้ลูกค้าใช้`,
      metaTitle: `เช็กลิสต์ความปลอดภัยแอป Lovable และ Bolt ก่อนเปิดใช้จริง`,
      metaDescription: `ตรวจ 10 จุดก่อนเปิดแอปที่สร้างด้วย Lovable, Bolt, Cursor หรือ v0: RLS ของ Supabase, คีย์ลับในโค้ดหน้าเว็บ, การตรวจสิทธิ์ฝั่งเซิร์ฟเวอร์ และ webhook`,
      intro: `เครื่องมืออย่าง Lovable, Bolt, Cursor และ v0 ทำให้คนที่ไม่ได้เขียนโค้ดเองสร้างแอปที่ใช้งานได้ภายในไม่กี่วัน ปัญหาคือ "ใช้งานได้" กับ "ปลอดภัยพอให้คนแปลกหน้าใช้" เป็นคนละเรื่องกัน AI เขียนโค้ดให้หน้าจอทำงานตามที่ขอ แต่ไม่ได้คิดแทนเราเสมอไปว่าใครควรเห็นข้อมูลอะไร บทความนี้รวบรวมจุดที่เราพบบ่อยที่สุดตอนรับแอปลักษณะนี้มาตรวจ เรียงจากเรื่องที่เสี่ยงที่สุดก่อน`,
      sections: [
        {
          h: `1. เปิด Row Level Security ในทุกตารางของ Supabase`,
          p: [
            `แอปที่สร้างด้วย Lovable และ Bolt จำนวนมากใช้ Supabase เป็นฐานข้อมูล และหน้าเว็บคุยกับฐานข้อมูลโดยตรงผ่านคีย์ที่เรียกว่า anon key ซึ่งใครก็เปิดดูได้จากเบราว์เซอร์ สิ่งเดียวที่กั้นไม่ให้คนแปลกหน้าอ่านหรือแก้ข้อมูลทั้งตารางได้คือ Row Level Security (RLS) และนโยบาย (policy) ที่เขียนไว้`,
            `ถ้าตารางไหนไม่ได้เปิด RLS หรือมี policy แบบ "ทุกคนอ่านได้" ติดมาจากตอนทดลอง ใครที่รู้ URL ของโปรเจกต์ก็ดึงข้อมูลลูกค้าทั้งหมดออกไปได้ โดยไม่ต้องผ่านหน้าจอของแอปเลย นี่คือช่องโหว่ที่เราเจอบ่อยที่สุดและร้ายแรงที่สุด`,
          ],
          list: [
            `เปิด RLS ทุกตาราง รวมถึงตารางที่คิดว่าไม่สำคัญ`,
            `policy ของข้อมูลส่วนตัวควรผูกกับ auth.uid() ของเจ้าของแถว`,
            `ทดสอบด้วยบัญชีผู้ใช้สองคน ว่าคนหนึ่งเห็นข้อมูลของอีกคนไม่ได้`,
            `เช็ก Storage bucket ด้วย ไฟล์อย่างสลิปหรือเอกสารไม่ควรอยู่ใน bucket แบบ public`,
          ],
        },
        {
          h: `2. ห้ามมีคีย์ลับอยู่ในโค้ดฝั่งหน้าเว็บ`,
          p: [
            `ทุกอย่างที่อยู่ในโค้ดหน้าเว็บ คนใช้งานเปิดดูได้ทั้งหมด anon key ของ Supabase ตั้งใจให้เปิดเผยได้ แต่ service_role key, คีย์ OpenAI, คีย์ Stripe แบบ secret หรือรหัสผ่านอีเมล ต้องไม่อยู่ตรงนั้นเด็ดขาด เพราะใครได้ไปก็ใช้แทนเราได้ และบิลจะมาที่เรา`,
            `วิธีที่ถูกคือย้ายงานที่ต้องใช้คีย์ลับไปไว้ฝั่งเซิร์ฟเวอร์ เช่น Supabase Edge Functions หรือ API route แล้วเก็บคีย์ไว้ใน environment variable ของเซิร์ฟเวอร์ ถ้าเคยเผลอใส่คีย์ในโค้ดหรือ push ขึ้น GitHub แล้ว ให้ถือว่าคีย์นั้นรั่วไปแล้วและออกคีย์ใหม่ทันที`,
          ],
        },
        {
          h: `3. ตรวจสิทธิ์ที่เซิร์ฟเวอร์ ไม่ใช่แค่ซ่อนปุ่ม`,
          p: [
            `โค้ดที่ AI สร้างมักซ่อนปุ่ม "ลบ" หรือหน้า admin ไว้จากผู้ใช้ทั่วไป ซึ่งดูเหมือนปลอดภัย แต่การซ่อนปุ่มไม่ได้กันใครเลย คนที่เปิด developer tools เป็นก็ส่งคำสั่งเดียวกันตรงไปที่ฐานข้อมูลหรือ API ได้`,
            `ทุกการกระทำที่สำคัญ ทั้งลบ แก้ราคา เปลี่ยนสถานะคำสั่งซื้อ หรือดูข้อมูลของคนอื่น ต้องถูกตรวจสิทธิ์ที่ฝั่งเซิร์ฟเวอร์ ผ่าน RLS policy หรือในโค้ดของ Edge Function ก็ได้ ส่วนการซ่อนปุ่มให้ถือเป็นแค่เรื่องความสะดวกของผู้ใช้`,
          ],
          quote: `ถ้ากันได้แค่ในหน้าจอ แปลว่ายังไม่ได้กัน`,
        },
        {
          h: `4. ตรวจข้อมูลที่ส่งเข้ามาทุกครั้ง`,
          p: [
            `ฟอร์มในหน้าเว็บอาจบังคับให้กรอกอีเมลหรือจำกัดตัวเลข แต่ใครก็ข้ามหน้าฟอร์มแล้วส่งข้อมูลอะไรก็ได้ตรงไปที่ปลายทาง ราคาสินค้าติดลบ จำนวนเป็นล้าน หรือข้อความที่มีสคริปต์แฝงมา ล้วนเป็นสิ่งที่แอปต้องรับมือ`,
            `ตรวจรูปแบบและขอบเขตของข้อมูลซ้ำที่ฝั่งเซิร์ฟเวอร์ คำนวณราคาจากฐานข้อมูลเองแทนการเชื่อราคาที่หน้าเว็บส่งมา และระวังการแสดงข้อความที่ผู้ใช้พิมพ์เป็น HTML ตรงๆ`,
          ],
        },
        {
          h: `5. ชำระเงิน webhook และงานที่เกี่ยวกับเงิน`,
          p: [
            `ถ้าแอปรับเงินผ่าน Stripe หรือผู้ให้บริการอื่น อย่าเปลี่ยนสถานะคำสั่งซื้อเป็น "จ่ายแล้ว" เพียงเพราะหน้าเว็บกลับมาที่หน้าขอบคุณ เพราะ URL นั้นใครก็เปิดเองได้ ให้ยืนยันจาก webhook ของผู้ให้บริการ และตรวจลายเซ็น (signature) ของ webhook ทุกครั้ง`,
            `เปิดโหมดทดสอบให้ครบทุกกรณีก่อนใช้จริง ทั้งจ่ายสำเร็จ จ่ายไม่ผ่าน คืนเงิน และกดจ่ายซ้ำสองครั้ง แอปที่สร้างเร็วมักทดสอบแค่กรณีที่ทุกอย่างราบรื่น`,
          ],
        },
        {
          h: `6. เรื่องที่มักถูกลืมก่อนวันเปิดตัว`,
          p: [
            `นอกจากเรื่องใหญ่ข้างต้น ยังมีอีกหลายจุดที่ใช้เวลาไม่นาน แต่ช่วยลดความเสี่ยงได้มาก Lovable เองมีเครื่องมือสแกนความปลอดภัยในตัว ควรรันและอ่านผลทุกครั้งก่อน publish แต่อย่าถือว่าผ่านสแกนแล้วคือปลอดภัยทั้งหมด เพราะเครื่องมือไม่รู้ว่าข้อมูลไหนในแอปเราเป็นความลับทางธุรกิจ`,
          ],
          list: [
            `จำกัดจำนวนครั้ง (rate limit) ของการสมัคร ล็อกอิน และฟอร์มที่ส่งอีเมล`,
            `ปิดการสมัครสมาชิกถ้าแอปตั้งใจให้ใช้เฉพาะทีมภายใน`,
            `ลบบัญชีทดสอบ ข้อมูลตัวอย่าง และหน้าที่ใช้ debug`,
            `ตั้งค่าสำรองข้อมูล (backup) และลองกู้คืนจริงสักครั้ง`,
            `อัปเดตแพ็กเกจที่มีช่องโหว่ (npm audit) และเปิดการแจ้งเตือนข้อผิดพลาด`,
          ],
        },
      ],
      takeaways: [
        `เปิด Row Level Security ทุกตารางใน Supabase และทดสอบด้วยผู้ใช้สองคน`,
        `คีย์ลับทุกตัวต้องอยู่ฝั่งเซิร์ฟเวอร์ ถ้าเคยหลุดไปในโค้ดหน้าเว็บให้ออกคีย์ใหม่`,
        `การซ่อนปุ่มไม่ใช่การตรวจสิทธิ์ ต้องตรวจที่เซิร์ฟเวอร์ทุกครั้ง`,
        `ยืนยันการชำระเงินจาก webhook ที่ตรวจลายเซ็นแล้ว ไม่ใช่จากหน้าขอบคุณ`,
        `สแกนอัตโนมัติช่วยได้ แต่ยังต้องมีคนอ่านโค้ดและทดสอบแบบผู้โจมตี`,
      ],
      figCaption: `จุดที่ข้อมูลรั่วได้ในแอปที่สร้างด้วย AI: หน้าเว็บ คีย์ลับ ฐานข้อมูล และ webhook`,
      faq: [
        {
          q: `anon key ของ Supabase อยู่ในโค้ดหน้าเว็บ อันตรายไหม`,
          a: `ไม่อันตรายถ้าเปิด Row Level Security และเขียน policy ถูกต้อง เพราะ anon key ออกแบบมาให้เปิดเผยได้ ที่อันตรายคือ service_role key ซึ่งข้าม RLS ได้ทั้งหมด ห้ามอยู่ในหน้าเว็บเด็ดขาด`,
        },
        {
          q: `สั่งให้ AI แก้เรื่องความปลอดภัยเองได้ไหม`,
          a: `ได้บางส่วน AI ช่วยเปิด RLS หรือย้ายโค้ดไปฝั่งเซิร์ฟเวอร์ได้ถ้าเราสั่งชัดเจน แต่ยังต้องมีคนตรวจว่าแก้ครบและไม่ไปทำให้ส่วนอื่นพัง ควรทดสอบซ้ำทุกครั้งหลังสั่งแก้`,
        },
        {
          q: `ต้องตรวจความปลอดภัยก่อนเปิดตัวหรือหลังมีผู้ใช้แล้วค่อยทำ`,
          a: `ก่อนเปิดตัว เพราะเมื่อมีข้อมูลลูกค้าจริงอยู่ในระบบแล้ว ช่องโหว่ที่หลุดออกไปเรียกคืนไม่ได้ และอาจมีภาระตามกฎหมายคุ้มครองข้อมูลส่วนบุคคลตามมาด้วย`,
        },
      ],
    },
    en: {
      title: `Lovable App Security Checklist: 10 Things to Fix Before Real Users Arrive`,
      excerpt: `AI-built apps work in the demo, but the holes hide in the database, the secret keys and the permission checks. A 10-point checklist for Lovable, Bolt, Cursor and v0 apps.`,
      metaTitle: `Lovable Security Checklist: 10 Checks Before You Launch`,
      metaDescription: `10 checks before launching an app built with Lovable, Bolt, Cursor or v0: Supabase Row Level Security, secret keys in frontend code, server checks and webhooks.`,
      intro: `Tools like Lovable, Bolt, Cursor and v0 let people who do not write code ship a working app in days. The catch is that "it works" and "it is safe for strangers to use" are different things. The AI writes code that makes the screen do what you asked, but it does not always decide for you who should be allowed to see what. This checklist collects the problems we find most often when we review apps like these, ordered from the most dangerous first.`,
      sections: [
        {
          h: `1. Turn on Row Level Security for every Supabase table`,
          p: [
            `Many Lovable and Bolt apps use Supabase, and the browser talks to the database directly with the anon key, which anyone can read from the page. The only thing stopping a stranger from reading or changing a whole table is Row Level Security (RLS) and the policies you write for it.`,
            `If a table has RLS turned off, or still has a "public can read" policy left over from testing, anyone who knows your project URL can pull every customer record without touching your app's screens. It is the most common hole we find, and the most serious.`,
          ],
          list: [
            `Enable RLS on every table, including the ones that look unimportant`,
            `Tie policies on personal data to the row owner's auth.uid()`,
            `Test with two user accounts: one must not see the other's data`,
            `Check Storage buckets too: receipts and documents should not sit in a public bucket`,
          ],
        },
        {
          h: `2. No secret keys in frontend code`,
          p: [
            `Everything in your frontend code can be read by your users. The Supabase anon key is meant to be public, but the service_role key, an OpenAI key, a Stripe secret key or an email password must never be there. Whoever finds them can act as you, and the bill comes to you.`,
            `Move any work that needs a secret to the server side, such as Supabase Edge Functions or an API route, and keep the key in the server's environment variables. If a key was ever in frontend code or pushed to GitHub, treat it as leaked and rotate it now.`,
          ],
        },
        {
          h: `3. Check permissions on the server, not by hiding buttons`,
          p: [
            `AI-generated code often hides the Delete button or the admin page from regular users. It looks safe, but hiding a button stops no one. Anyone who can open developer tools can send the same request straight to the database or API.`,
            `Every important action, such as deleting, changing a price, updating an order status or viewing someone else's data, needs a permission check on the server, in an RLS policy or inside the Edge Function. Hiding the button is only a convenience for the user.`,
          ],
          quote: `If it is only blocked on the screen, it is not blocked.`,
        },
        {
          h: `4. Validate every input on the server`,
          p: [
            `Your form may require an email or limit a number, but anyone can skip the form and send whatever they like to the endpoint. Negative prices, a quantity of a million, or text with a hidden script are all things your app has to handle.`,
            `Validate format and range again on the server, calculate prices from your own database instead of trusting what the browser sends, and be careful about rendering user text as raw HTML.`,
          ],
        },
        {
          h: `5. Payments, webhooks and anything involving money`,
          p: [
            `If your app takes payments through Stripe or another provider, do not mark an order as paid just because the browser landed on the thank-you page. Anyone can open that URL. Confirm payment from the provider's webhook, and verify the webhook signature every time.`,
            `Test every case in test mode before going live: successful payment, failed payment, refund and a double click on Pay. Apps built fast tend to be tested only on the happy path.`,
          ],
        },
        {
          h: `6. The things that get forgotten before launch day`,
          p: [
            `Beyond the big items above, there are quick checks that remove a lot of risk. Lovable has a built-in security scan: run it and read the results before every publish. Just do not treat a clean scan as proof the app is safe, because the tool does not know which of your data is commercially sensitive.`,
          ],
          list: [
            `Rate-limit sign-up, login and any form that sends email`,
            `Turn off public sign-up if the app is meant for an internal team`,
            `Delete test accounts, sample data and debug pages`,
            `Set up backups and actually try a restore once`,
            `Update vulnerable packages (npm audit) and turn on error alerts`,
          ],
        },
      ],
      takeaways: [
        `Enable Row Level Security on every Supabase table and test with two users`,
        `Every secret key belongs on the server. If one reached frontend code, rotate it`,
        `Hiding a button is not a permission check. Check on the server every time`,
        `Confirm payments from a signature-verified webhook, not from the thank-you page`,
        `Automated scans help, but someone still needs to read the code and test like an attacker`,
      ],
      figCaption: `Where data leaks in AI-built apps: the frontend, secret keys, the database and webhooks`,
      faq: [
        {
          q: `My Supabase anon key is in the frontend code. Is that dangerous?`,
          a: `Not if Row Level Security is on and your policies are correct, because the anon key is designed to be public. The dangerous one is the service_role key, which bypasses RLS completely and must never be in the frontend.`,
        },
        {
          q: `Can I just ask the AI to fix the security problems?`,
          a: `Partly. The AI can turn on RLS or move code to the server if you ask clearly, but someone still needs to check the fix is complete and has not broken something else. Test again after every change.`,
        },
        {
          q: `Should I check security before launch or after I have users?`,
          a: `Before launch. Once real customer data is in the system, anything that leaks cannot be taken back, and data protection laws may make you responsible for it.`,
        },
      ],
    },
  },
]
