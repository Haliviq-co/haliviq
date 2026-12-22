// Public pricing page data. Generated from the staff handbook (lib/staff-kb.ts, lib/staff-kb-en.ts):
// prices are the low end ("starting from") of each package, Thailand in THB and USA in USD.
// A null price means the package is not sold in that market.

export type Market = 'th' | 'us'
export type L2 = { th: string; en: string }
export type Tier = { name: string; th: number | null; us: number | null; monthly: boolean; time: L2; fit: L2; inc: L2; exc: L2 }
export type PricedService = { key: string; label: L2; tiers: Tier[] }

/** Launch discount shown on every package, in percent. Set to 0 to hide the discount. */
export const DISCOUNT_PCT = 10

export const PRICING: PricedService[] = [
  {
    "key": "web",
    "label": {
      "th": "เว็บไซต์",
      "en": "Website"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 30000,
        "us": 2500,
        "monthly": false,
        "time": {
          "th": "2–3 สัปดาห์",
          "en": "2–3 weeks"
        },
        "fit": {
          "th": "ธุรกิจเล็ก ฟรีแลนซ์ คนที่ต้องการหน้าตาดีและมีที่ให้ลูกค้าติดต่อ",
          "en": "Small businesses, freelancers, anyone who wants a good look and a place for customers to get in touch"
        },
        "inc": {
          "th": "ดีไซน์เฉพาะ 1–3 หน้า (หน้าเดียวยาวหรือหลายหน้า) รองรับมือถือ ฟอร์มติดต่อ SEO พื้นฐาน",
          "en": "Custom design 1–3 pages (one long page or several), mobile-friendly, contact form, basic SEO"
        },
        "exc": {
          "th": "ระบบแก้เนื้อหาเอง (CMS) สองภาษา ระบบสมาชิกหรือชำระเงิน AI",
          "en": "Self-edit back office (CMS), two languages, membership or payments, AI"
        }
      },
      {
        "name": "Standard",
        "th": 60000,
        "us": 5000,
        "monthly": false,
        "time": {
          "th": "3–5 สัปดาห์",
          "en": "3–5 weeks"
        },
        "fit": {
          "th": "บริษัทหรือ SME ที่ต้องการเว็บทางการ 5–10 หน้า",
          "en": "Companies or SMEs that need a formal 5–10 page website"
        },
        "inc": {
          "th": "ดีไซน์เฉพาะ 5–10 หน้า รองรับมือถือ ไทย/อังกฤษ ระบบแก้เนื้อหาเองหลังบ้าน (CMS) ฟอร์มติดต่อ SEO พื้นฐาน Google Analytics อบรมการใช้งาน",
          "en": "Custom design 5–10 pages, mobile-friendly, Thai/English, self-edit back office (CMS), contact form, basic SEO, Google Analytics, usage training"
        },
        "exc": {
          "th": "AI แชตบอต ระบบสมาชิก ระบบชำระเงิน การเชื่อมระบบภายใน",
          "en": "AI chatbot, membership, payments, internal system integrations"
        }
      }
    ]
  },
  {
    "key": "webai",
    "label": {
      "th": "เว็บไซต์ + AI",
      "en": "Website + AI"
    },
    "tiers": [
      {
        "name": "Essential + AI",
        "th": 100000,
        "us": 8000,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "บริษัทที่ต้องการเว็บทางการ เล่าเรื่องบริษัท บริการ ผลงาน และรับติดต่อ",
          "en": "Companies that need a formal site that tells their story and takes enquiries"
        },
        "inc": {
          "th": "ดีไซน์เฉพาะ 5–7 หน้า, รองรับมือถือ, ไทย/อังกฤษ, ระบบแก้เนื้อหาเอง (CMS), ฟอร์มติดต่อ, SEO พื้นฐาน, Google Analytics, แชตบอต AI ตอบคำถามลูกค้า, ปรับเว็บให้ ChatGPT และ Google AI แนะนำ (AEO/GEO)",
          "en": "Custom design 5–7 pages, mobile-friendly, Thai/English, self-edit CMS, contact form, basic SEO, Google Analytics, AI chatbot for customer questions, tuned so ChatGPT and Google AI recommend you (AEO/GEO)"
        },
        "exc": {
          "th": "ระบบสมาชิก ระบบชำระเงิน การเชื่อมระบบภายใน",
          "en": "Membership, payments, internal system integrations"
        }
      },
      {
        "name": "Growth + AI",
        "th": 210000,
        "us": 17000,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "ธุรกิจที่ต้องการให้เว็บทำงาน เช่น ขายของ จองคิว ระบบสมาชิก",
          "en": "Businesses that need the site to sell, take bookings or run memberships"
        },
        "inc": {
          "th": "ทุกอย่างใน Essential, ฟีเจอร์เฉพาะ, ระบบชำระเงิน (PromptPay บัตร), เชื่อม CRM/ERP/LINE, แชตบอตขั้นสูง, AI คัดกรองลูกค้าและส่งต่อทีมขาย, AI ช่วยเขียนและแปลเนื้อหา",
          "en": "Everything in Essential, custom features, payments, CRM/ERP/LINE integration, advanced chatbot, AI lead screening and hand-off to sales, AI help with writing and translation"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Enterprise + AI",
        "th": 500000,
        "us": 50000,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "องค์กรใหญ่ ระบบซับซ้อน หลายทีม ต้องการความปลอดภัยและ PDPA",
          "en": "Large organizations with complex systems and strict security needs"
        },
        "inc": {
          "th": "ประเมินราคาหลังเข้าใจงาน, ออกแบบระบบตามองค์กร, ความปลอดภัยและ PDPA",
          "en": "Priced after we understand the work, system design for your organization, security and compliance"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  },
  {
    "key": "ecom",
    "label": {
      "th": "อีคอมเมิร์ซ",
      "en": "E-commerce"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 150000,
        "us": 15000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "ร้านเล็กที่เริ่มขายออนไลน์ สินค้าไม่เกินประมาณ 50 รายการ",
          "en": "Small shops starting to sell online, up to about 50 products"
        },
        "inc": {
          "th": "ดีไซน์เฉพาะ หน้าสินค้า ตะกร้า ชำระเงิน (PromptPay บัตร) จัดการสินค้าและออเดอร์ แจ้งเตือนออเดอร์ รองรับมือถือ SEO พื้นฐาน",
          "en": "Custom design, product pages, cart, payments (PromptPay, cards), product and order management, order notifications, mobile-friendly, basic SEO"
        },
        "exc": {
          "th": "เชื่อมระบบสต็อกหรือบัญชี หลายคลัง ระบบสมาชิกขั้นสูง AI แนะนำสินค้า",
          "en": "Stock or accounting integration, multiple warehouses, advanced membership, AI product recommendations"
        }
      },
      {
        "name": "Standard",
        "th": 250000,
        "us": 25000,
        "monthly": false,
        "time": {
          "th": "3–4 เดือน",
          "en": "3–4 months"
        },
        "fit": {
          "th": "ธุรกิจที่ขายจริงจัง สินค้าหลายร้อยรายการ ต้องการเชื่อมระบบ",
          "en": "Serious sellers with hundreds of products who need integrations"
        },
        "inc": {
          "th": "ทุกอย่างในระดับเริ่มต้น บวก เชื่อมระบบสต็อกและบัญชี ระบบสมาชิกและคูปอง ส่งต่อขนส่ง รายงานยอดขาย AI แนะนำสินค้าและแชตบอตตอบลูกค้า",
          "en": "Everything in Starter plus stock and accounting integration, membership and coupons, shipping carrier integration, sales reports, AI product recommendations and a chatbot answering customers"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  },
  {
    "key": "brand",
    "label": {
      "th": "แบรนดิ้ง",
      "en": "Branding"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 35000,
        "us": 3500,
        "monthly": false,
        "time": {
          "th": "2–3 สัปดาห์",
          "en": "2–3 weeks"
        },
        "fit": {
          "th": "ธุรกิจเริ่มต้น งบจำกัด ต้องการหน้าตาที่ดูดีพอใช้งานทันที",
          "en": "Start-up businesses that need a good-looking identity right away"
        },
        "inc": {
          "th": "คุยสรุปความต้องการ 1 ครั้ง, โลโก้ 2 แนวทาง แก้ได้ 2 รอบ, โลโก้ 3 เวอร์ชัน, ชุดสี 2–3 สี, ฟอนต์ไทยและอังกฤษ, ไฟล์ครบ (AI, PDF, PNG, SVG), นามบัตร 1 แบบ, รูปโปรไฟล์และปกโซเชียล, คู่มือโลโก้และสี 2 หน้า",
          "en": "1 briefing call, 2 logo directions with 2 revision rounds, 3 logo versions, 2–3 main colors, Thai and English fonts, complete files (AI, PDF, PNG, SVG), 1 business card design, profile picture and social cover, 2-page logo and color guide"
        },
        "exc": {
          "th": "งานวิจัย กลยุทธ์ สื่อโฆษณา บรรจุภัณฑ์",
          "en": "Research, strategy, advertising, packaging"
        }
      },
      {
        "name": "Standard",
        "th": 90000,
        "us": 8000,
        "monthly": false,
        "time": {
          "th": "4–6 สัปดาห์",
          "en": "4–6 weeks"
        },
        "fit": {
          "th": "SME ที่ต้องการแบรนด์ครบ ใช้ได้ทั้งออนไลน์และออฟไลน์",
          "en": "SMEs that need a complete brand for online and offline"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter, เวิร์กช็อปวางตำแหน่งแบรนด์, โลโก้ 3 แนวทาง แก้ได้ 3 รอบ, กราฟิกประกอบและชุดไอคอน, คู่มือแบรนด์ 15–25 หน้า, ชุดเครื่องเขียนและลายเซ็นอีเมล, เทมเพลตโพสต์โซเชียล 5 แบบ, เทมเพลตพรีเซนเทชัน, ป้ายหรือแบนเนอร์ 1 ชิ้น, ของพรีเมียม 1 แบบ",
          "en": "Everything in Starter, a short brand positioning workshop, 3 logo directions with 3 revision rounds, supporting graphics and icon set, 15–25 page brand book, stationery and email signature, 5 social post templates, presentation template, 1 sign or banner, 1 merchandise design"
        },
        "exc": {
          "th": "ค่าผลิตจริง (พิมพ์ สั่งทำ)",
          "en": "Physical production and printing"
        }
      },
      {
        "name": "Premium",
        "th": 185000,
        "us": 17000,
        "monthly": false,
        "time": {
          "th": "8–12 สัปดาห์",
          "en": "8–12 weeks"
        },
        "fit": {
          "th": "ธุรกิจที่สร้างแบรนด์จริงจัง แข่งในตลาดที่คู่แข่งเยอะ หรือเปิดตัวสินค้าใหม่",
          "en": "Businesses building a serious brand or launching a new product"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard, วิจัยตลาดและคู่แข่ง, สัมภาษณ์กลุ่มเป้าหมาย 5–8 คน, กลยุทธ์แบรนด์, ตั้งชื่อและสโลแกน (ถ้าต้องการ), บรรจุภัณฑ์ 1–2 ชิ้น, ชุดสื่อโซเชียล 15+ ชิ้น, คู่มือแบรนด์สำหรับเว็บและแอป, เวิร์กช็อปส่งมอบให้ทีม",
          "en": "Everything in Standard, market and competitor research, 5–8 audience interviews, brand strategy, naming and slogan (if needed), 1–2 packaging pieces, 15+ piece social media kit, brand guidelines for web and app, a handover workshop for your team"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  },
  {
    "key": "app",
    "label": {
      "th": "แอปมือถือ",
      "en": "Mobile app"
    },
    "tiers": [
      {
        "name": "Starter (MVP)",
        "th": 210000,
        "us": 25000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "ทดลองตลาดด้วยฟีเจอร์หลัก",
          "en": "Testing the market with the core features"
        },
        "inc": {
          "th": "iOS และ Android พร้อมกัน, ออกแบบหน้าจอเฉพาะ, ระบบสมาชิกพื้นฐาน, แจ้งเตือน, ส่งขึ้น App Store และ Play Store",
          "en": "IOS and Android together, custom screen design, basic membership, notifications, App Store and Play Store submission"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Full app",
        "th": 420000,
        "us": 50000,
        "monthly": false,
        "time": {
          "th": "3–6 เดือน",
          "en": "3–6 months"
        },
        "fit": {
          "th": "ธุรกิจที่ต้องการแอปครบทุกฟีเจอร์",
          "en": "Businesses that need a full-featured app"
        },
        "inc": {
          "th": "ฟีเจอร์ครบ, ชำระเงิน, เชื่อมระบบ, แชตหรือ AI ในแอป, รายงาน",
          "en": "Full features, payments, integrations, in-app chat or AI, reports"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Platform",
        "th": 1000000,
        "us": 125000,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "แอปพร้อมระบบหลังบ้านสำหรับจัดการผู้ใช้ ข้อมูล และคำสั่งซื้อ",
          "en": "An app plus a back office to manage users, data and orders"
        },
        "inc": {
          "th": "แอปและระบบหลังบ้าน (Admin), ประเมินราคาหลัง Discovery",
          "en": "App plus back office (Admin), priced after Discovery"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  },
  {
    "key": "ai",
    "label": {
      "th": "AI Assistant",
      "en": "AI Assistant"
    },
    "tiers": [
      {
        "name": "Mini",
        "th": 35000,
        "us": null,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "ร้านเล็กที่ลูกค้าถามเรื่องเดิมใน LINE ทุกวัน",
          "en": "Small shops that get the same questions on LINE every day"
        },
        "inc": {
          "th": "แชตบอตใน LINE, ตอบคำถามที่พบบ่อยไม่เกิน 30 ข้อ, ส่งต่อคนเมื่อไม่รู้, ภาษาไทย, แก้หลังส่งงาน 1 รอบ",
          "en": "Chatbot on LINE, up to 30 common questions, hands over to a person when unsure, Thai language, 1 round of changes after delivery"
        },
        "exc": {
          "th": "แชตบอตบนเว็บ เรียนรู้จากเอกสาร เชื่อมสต็อก ยอดขาย หรือระบบจอง ค่าใช้งาน AI รายเดือน (แยก)",
          "en": "Website chatbot, learning from documents, stock, sales or booking integration, monthly AI usage cost (separate)"
        }
      },
      {
        "name": "Starter",
        "th": 80000,
        "us": 10000,
        "monthly": false,
        "time": {
          "th": "3–5 สัปดาห์",
          "en": "3–5 weeks"
        },
        "fit": {
          "th": "ธุรกิจที่อยากเริ่มลดภาระตอบแชต",
          "en": "Businesses starting to cut chat workload"
        },
        "inc": {
          "th": "แชตบอตตอบคำถามที่ถามบ่อย 1 ช่องทาง (เว็บหรือ LINE) เรียนรู้จากเอกสาร FAQ ส่งต่อคนเมื่อไม่รู้ ภาษาไทยหรืออังกฤษ 1 ภาษา",
          "en": "FAQ chatbot on 1 channel (web or LINE), learns from your documents, hands over to a person when unsure, 1 language"
        },
        "exc": {
          "th": "เชื่อมระบบจอง CRM สต็อก หลายช่องทาง",
          "en": "Booking, CRM or stock integration, multiple channels"
        }
      },
      {
        "name": "Standard",
        "th": 150000,
        "us": 20000,
        "monthly": false,
        "time": {
          "th": "1–2 เดือน",
          "en": "1–2 months"
        },
        "fit": {
          "th": "ธุรกิจที่แชตเยอะและอยากให้บอทช่วยขาย",
          "en": "Businesses with heavy chat that want the bot to help sell"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก หลายช่องทาง (เว็บ LINE Facebook) สองภาษา เก็บข้อมูลลูกค้าและนัดหมาย เชื่อม CRM หรือระบบจอง 1 ระบบ รายงานการใช้งาน",
          "en": "Everything in Starter plus several channels (web, LINE, Facebook), two languages, lead capture and booking, 1 CRM or booking integration, usage reports"
        },
        "exc": {
          "th": "เชื่อมหลายระบบ งานเสียงพูด",
          "en": "Several integrations, voice"
        }
      },
      {
        "name": "Advanced",
        "th": 235000,
        "us": 33000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "องค์กรที่ต้องการผู้ช่วย AI ที่ทำงานจริงในระบบ",
          "en": "Organisations that want an AI assistant working inside their systems"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก ผู้ช่วยภายในสำหรับพนักงาน เชื่อมหลายระบบ ตอบจากข้อมูลจริง ควบคุมสิทธิ์และบันทึกการใช้ ปรับแต่งน้ำเสียงเฉพาะแบรนด์",
          "en": "Everything in Standard plus an internal staff assistant, several integrations, answers from live data, access control and logs, brand tone tuning"
        },
        "exc": {
          "th": "ค่า API ของ AI รายเดือน (แยก)",
          "en": "Monthly AI API cost (separate)"
        }
      }
    ]
  },
  {
    "key": "voice",
    "label": {
      "th": "AI Voice Agent",
      "en": "AI Voice Agent"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 150000,
        "us": 20000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 2 เดือน",
          "en": "About 2 months"
        },
        "fit": {
          "th": "ธุรกิจที่สายพลาดบ่อยและอยากให้มีคนรับ",
          "en": "Businesses that miss calls and want every call answered"
        },
        "inc": {
          "th": "บอทรับสาย ตอบคำถามที่ถามบ่อย จดข้อมูลผู้โทรและส่งสรุปเข้า LINE หรืออีเมล 1 ภาษา",
          "en": "Voice bot answering FAQs, capturing caller details and sending a summary to LINE or email, 1 language"
        },
        "exc": {
          "th": "รับจองเชื่อมระบบ โอนสายซับซ้อน",
          "en": "Booking integration, complex call transfer"
        }
      },
      {
        "name": "Standard",
        "th": 235000,
        "us": 30000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 3 เดือน",
          "en": "About 3 months"
        },
        "fit": {
          "th": "ธุรกิจจองคิวหรือนัดหมาย",
          "en": "Businesses taking bookings or appointments"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก รับจองและนัดหมายเชื่อมปฏิทิน 1 ระบบ โอนสายให้คนตามเงื่อนไข สองภาษา บันทึกสายตาม PDPA",
          "en": "Everything in Starter plus booking with 1 calendar or system integration, rule based transfer to a person, two languages, call recording under PDPA"
        },
        "exc": {
          "th": "หลายสาขาหลายระบบ",
          "en": "Many branches and systems"
        }
      },
      {
        "name": "Advanced",
        "th": 375000,
        "us": 45000,
        "monthly": false,
        "time": {
          "th": "3–4 เดือน",
          "en": "3–4 months"
        },
        "fit": {
          "th": "ศูนย์บริการลูกค้าหรือธุรกิจหลายสาขา",
          "en": "Contact centres or multi branch businesses"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก หลายสาขาและหลายระบบ โทรออกแจ้งเตือนหรือติดตาม วิเคราะห์สายและรายงาน ปรับเสียงและสำเนียงเฉพาะ",
          "en": "Everything in Standard plus many branches and systems, outbound reminders and follow up, call analytics and reports, custom voice and accent tuning"
        },
        "exc": {
          "th": "ค่าโทรและค่า API (แยก)",
          "en": "Call charges and API cost (separate)"
        }
      }
    ]
  },
  {
    "key": "crm",
    "label": {
      "th": "CRM",
      "en": "CRM"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 165000,
        "us": 20000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "ทีมขายเล็กที่ยังใช้ Excel หรือ LINE",
          "en": "Small sales teams still on Excel or LINE"
        },
        "inc": {
          "th": "เก็บลูกค้าและลีด ขั้นตอนการขาย (Pipeline) ติดตามงานและนัดหมาย แจ้งเตือนเข้า LINE รายงานยอดขายพื้นฐาน มือถือใช้ได้",
          "en": "Customer and lead records, sales pipeline, tasks and appointments, LINE alerts, basic sales reports, works on mobile"
        },
        "exc": {
          "th": "เชื่อมระบบบัญชี สต็อก อัตโนมัติขั้นสูง",
          "en": "Accounting, stock, advanced automation"
        }
      },
      {
        "name": "Standard",
        "th": 335000,
        "us": 40000,
        "monthly": false,
        "time": {
          "th": "3–5 เดือน",
          "en": "3–5 months"
        },
        "fit": {
          "th": "บริษัทที่มีทีมขายหลายคนและหลายสินค้า",
          "en": "Companies with several sales people and products"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก ใบเสนอราคาและสัญญา สิทธิ์ตามตำแหน่ง เชื่อมเว็บและอีเมล เชื่อมบัญชี 1 ระบบ แดชบอร์ดผู้บริหาร",
          "en": "Everything in Starter plus quotes and contracts, role permissions, web and email integration, 1 accounting integration, executive dashboard"
        },
        "exc": {
          "th": "ERP เต็มรูปแบบ",
          "en": "Full ERP"
        }
      },
      {
        "name": "Advanced + AI",
        "th": 670000,
        "us": 85000,
        "monthly": false,
        "time": {
          "th": "5–8 เดือน",
          "en": "5–8 months"
        },
        "fit": {
          "th": "องค์กรที่ต้องการ CRM เป็นศูนย์กลางลูกค้า",
          "en": "Organisations making CRM the customer hub"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก AI ให้คะแนนลีดและสรุปบทสนทนา พยากรณ์ยอดขาย อัตโนมัติหลายขั้นตอน เชื่อมหลายระบบ ประเมินหลัง Discovery",
          "en": "Everything in Standard plus AI lead scoring and conversation summaries, sales forecasting, multi step automation, many integrations, scoped after Discovery"
        },
        "exc": {
          "th": "ประเมินราคาจริงหลังเข้าใจงาน",
          "en": "Final price after Discovery"
        }
      }
    ]
  },
  {
    "key": "erp",
    "label": {
      "th": "ERP",
      "en": "ERP"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 250000,
        "us": 35000,
        "monthly": false,
        "time": {
          "th": "3–4 เดือน",
          "en": "3–4 months"
        },
        "fit": {
          "th": "ธุรกิจที่อยากเลิกใช้ Excel เริ่มจากส่วนที่ปวดหัวที่สุดก่อน",
          "en": "Businesses that want to leave Excel and start with the most painful part first"
        },
        "inc": {
          "th": "1–2 โมดูล (เช่น ขาย + สต็อก) ออกแบบหน้าจอเฉพาะธุรกิจ ผู้ใช้ไม่เกินประมาณ 10 คน รายงานหลัก ย้ายข้อมูลเดิมพื้นฐาน อบรมการใช้งาน",
          "en": "1–2 modules (for example sales + stock), custom screens for the business, up to about 10 users, core reports, basic migration of existing data, user training"
        },
        "exc": {
          "th": "บัญชีเต็มระบบ การเชื่อมระบบเดิมที่ซับซ้อน หลายสาขา",
          "en": "Full accounting, complex integration with existing systems, multiple branches"
        }
      },
      {
        "name": "Standard",
        "th": 500000,
        "us": 65000,
        "monthly": false,
        "time": {
          "th": "4–6 เดือน",
          "en": "4–6 months"
        },
        "fit": {
          "th": "ธุรกิจที่ต้องการให้หลายแผนกทำงานบนระบบเดียวกัน",
          "en": "Businesses that want several departments working on one system"
        },
        "inc": {
          "th": "หลายโมดูล (ขาย จัดซื้อ สต็อก บัญชี รายงานผู้บริหาร) สิทธิ์ผู้ใช้หลายระดับ เชื่อมระบบที่ใช้อยู่ (เช่น บัญชี LINE ชำระเงิน) ย้ายข้อมูลเดิม แดชบอร์ด AI ช่วยถามข้อมูลและสรุปรายงาน",
          "en": "Several modules (sales, purchasing, stock, accounting, executive reports), multi-level user permissions, integration with systems already in use (for example accounting, LINE, payments), migrating existing data, dashboards, AI that answers data questions and summarizes reports"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Platform",
        "th": 1250000,
        "us": 165000,
        "monthly": false,
        "time": {
          "th": "6–12 เดือน ทำเป็นเฟส",
          "en": "6–12 months, done in phases"
        },
        "fit": {
          "th": "องค์กรกลาง–ใหญ่ ทุกแผนก หลายสาขา ต้องการความปลอดภัยและ PDPA",
          "en": "Mid to large organizations, all departments, multiple branches, needing security and PDPA"
        },
        "inc": {
          "th": "ทุกโมดูลที่จำเป็น แอปมือถือสำหรับทีมภาคสนาม เชื่อมระบบเดิมหลายตัว AI ขั้นสูง (พยากรณ์ แจ้งเตือนความผิดปกติ) ระบบหลังบ้านและสิทธิ์ครบ ประเมินหลัง Discovery เท่านั้น ส่งต่อหัวหน้าทีม",
          "en": "Every module needed, mobile app for field teams, integration with several existing systems, advanced AI (forecasting, anomaly alerts), full back office and permissions. Estimate only after Discovery. Pass to the team lead"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  },
  {
    "key": "line",
    "label": {
      "th": "LINE Mini App",
      "en": "LINE Mini App"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 150000,
        "us": null,
        "monthly": false,
        "time": {
          "th": "3–6 สัปดาห์",
          "en": "3–6 weeks"
        },
        "fit": {
          "th": "ร้านหรือบริการที่ลูกค้าอยู่ใน LINE",
          "en": "Shops and services whose customers live in LINE"
        },
        "inc": {
          "th": "หน้าจอ LINE Mini App 1 เรื่อง เช่น จองหรือสั่งซื้อ ดูโปรโมชัน ลงทะเบียนสมาชิกง่าย ๆ",
          "en": "LINE Mini App with 1 main flow such as booking or ordering, promotions, simple member sign up"
        },
        "exc": {
          "th": "ระบบแต้ม เชื่อม POS",
          "en": "Points system, POS integration"
        }
      },
      {
        "name": "Standard",
        "th": 210000,
        "us": null,
        "monthly": false,
        "time": {
          "th": "1–2 เดือน",
          "en": "1–2 months"
        },
        "fit": {
          "th": "ธุรกิจที่อยากสร้างสมาชิกประจำ",
          "en": "Businesses building a loyal member base"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก สมาชิกและแต้มสะสม คูปอง ชำระเงิน ประวัติการสั่งซื้อ หลังบ้านจัดการสมาชิก",
          "en": "Everything in Starter plus membership and points, coupons, payments, order history, member back office"
        },
        "exc": {
          "th": "เชื่อมหลายสาขา",
          "en": "Multi branch integration"
        }
      },
      {
        "name": "Advanced",
        "th": 335000,
        "us": null,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "เครือข่ายหลายสาขาหรือหลายแบรนด์",
          "en": "Multi branch or multi brand networks"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก เชื่อม POS และสต็อก หลายสาขา แจ้งเตือนอัตโนมัติ รายงานและแคมเปญ AI แนะนำสินค้า",
          "en": "Everything in Standard plus POS and stock integration, many branches, automated alerts, reports and campaigns, AI recommendations"
        },
        "exc": {
          "th": "ค่าข้อความ LINE (แยก)",
          "en": "LINE message fees (separate)"
        }
      }
    ]
  },
  {
    "key": "ux",
    "label": {
      "th": "UX/UI Design",
      "en": "UX/UI Design"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 60000,
        "us": 8000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 3 สัปดาห์",
          "en": "About 3 weeks"
        },
        "fit": {
          "th": "ทีมที่มีของเดิมและอยากรู้ว่าปรับตรงไหน",
          "en": "Teams with an existing product wanting to know what to fix"
        },
        "inc": {
          "th": "ตรวจประสบการณ์ผู้ใช้ (UX Audit) โครงหน้าจอ (Wireframe) หลัก ๆ รายงานข้อเสนอแนะ",
          "en": "UX audit, key wireframes, recommendations report"
        },
        "exc": {
          "th": "ดีไซน์หน้าจอเต็ม ต้นแบบคลิกได้",
          "en": "Full screen design, clickable prototype"
        }
      },
      {
        "name": "Standard",
        "th": 100000,
        "us": 14000,
        "monthly": false,
        "time": {
          "th": "4–6 สัปดาห์",
          "en": "4–6 weeks"
        },
        "fit": {
          "th": "โปรเจกต์ใหม่หรือรีดีไซน์ทั้งระบบ",
          "en": "New projects or full redesigns"
        },
        "inc": {
          "th": "ดีไซน์ 10–20 หน้าจอ ต้นแบบคลิกได้ ชุดสีและฟอนต์ตามแบรนด์ ส่งไฟล์ให้ทีมพัฒนา",
          "en": "10–20 designed screens, clickable prototype, brand colours and type, developer handoff files"
        },
        "exc": {
          "th": "วิจัยผู้ใช้เชิงลึก Design System เต็ม",
          "en": "In depth user research, full design system"
        }
      },
      {
        "name": "Premium",
        "th": 165000,
        "us": 23000,
        "monthly": false,
        "time": {
          "th": "6–8 สัปดาห์",
          "en": "6–8 weeks"
        },
        "fit": {
          "th": "ผลิตภัณฑ์ที่ต้องแม่นและขยายได้",
          "en": "Products that must be precise and scalable"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก วิจัยและสัมภาษณ์ผู้ใช้ Design System เต็มรูปแบบ ทดสอบกับผู้ใช้จริง ปรับตามผล",
          "en": "Everything in Standard plus user research and interviews, full design system, testing with real users, iteration"
        },
        "exc": {
          "th": "การพัฒนาโค้ด",
          "en": "Development work"
        }
      }
    ]
  },
  {
    "key": "seo",
    "label": {
      "th": "SEO / AEO / GEO",
      "en": "SEO / AEO / GEO"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 15000,
        "us": 2000,
        "monthly": true,
        "time": {
          "th": "รายเดือน อย่างน้อย 3–6 เดือน",
          "en": "Monthly, at least 3–6 months"
        },
        "fit": {
          "th": "ธุรกิจที่เริ่มทำ SEO และมีเว็บอยู่แล้ว",
          "en": "Businesses starting SEO with an existing site"
        },
        "inc": {
          "th": "ตรวจเว็บและแก้พื้นฐาน คำค้นหลัก ปรับหน้าสำคัญ ตั้ง Google Business Profile รายงานรายเดือน",
          "en": "Site audit and basic fixes, core keywords, key page optimisation, Google Business Profile, monthly report"
        },
        "exc": {
          "th": "การเขียนบทความต่อเนื่อง",
          "en": "Ongoing article writing"
        }
      },
      {
        "name": "Standard",
        "th": 25000,
        "us": 3000,
        "monthly": true,
        "time": {
          "th": "รายเดือน อย่างน้อย 3–6 เดือน",
          "en": "Monthly, at least 3–6 months"
        },
        "fit": {
          "th": "ธุรกิจที่อยากเพิ่มลูกค้าจาก Google จริงจัง",
          "en": "Businesses serious about growing Google leads"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก บทความเดือนละ 2–4 ชิ้น สร้างลิงก์คุณภาพ ติดตามคู่แข่ง ปรับให้ AI อย่าง ChatGPT แนะนำเรา (AEO/GEO)",
          "en": "Everything in Starter plus 2–4 articles a month, quality link building, competitor tracking, optimisation for AI answers such as ChatGPT (AEO/GEO)"
        },
        "exc": {
          "th": "ตลาดต่างประเทศหลายภาษา",
          "en": "Multi language overseas markets"
        }
      },
      {
        "name": "Growth",
        "th": 40000,
        "us": 4500,
        "monthly": true,
        "time": {
          "th": "รายเดือน อย่างน้อย 3–6 เดือน",
          "en": "Monthly, at least 3–6 months"
        },
        "fit": {
          "th": "ธุรกิจที่แข่งขันสูงหรือหลายตลาด",
          "en": "Competitive businesses or multi market"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก บทความและเนื้อหาเพิ่ม หลายภาษา SEO เชิงเทคนิคเชิงลึก รายงานและประชุมทุกเดือน",
          "en": "Everything in Standard plus more content, multi language, deep technical SEO, monthly reports and meetings"
        },
        "exc": {
          "th": "การรับประกันอันดับ (ไม่มีการรับประกัน)",
          "en": "Rank guarantees (never guaranteed)"
        }
      }
    ]
  },
  {
    "key": "sec",
    "label": {
      "th": "Cybersecurity / PDPA",
      "en": "Cybersecurity"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 50000,
        "us": 5000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 2 สัปดาห์",
          "en": "About 2 weeks"
        },
        "fit": {
          "th": "ธุรกิจที่ต้องมีเอกสาร PDPA ให้ครบ",
          "en": "Businesses needing complete PDPA basics"
        },
        "inc": {
          "th": "นโยบายความเป็นส่วนตัว แบนเนอร์คุกกี้และขอความยินยอม รายการตรวจ PDPA คำแนะนำเบื้องต้น",
          "en": "Privacy policy, cookie and consent banner, PDPA checklist, basic guidance"
        },
        "exc": {
          "th": "การสแกนช่องโหว่ การทดสอบเจาะระบบ",
          "en": "Vulnerability scanning, penetration testing"
        }
      },
      {
        "name": "Standard",
        "th": 100000,
        "us": 12000,
        "monthly": false,
        "time": {
          "th": "3–4 สัปดาห์",
          "en": "3–4 weeks"
        },
        "fit": {
          "th": "ธุรกิจที่เก็บข้อมูลลูกค้าบนเว็บหรือแอป",
          "en": "Businesses holding customer data on web or app"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก สแกนช่องโหว่เว็บและแอป รายงานและลำดับความเร่งด่วน แผนแก้ไข อบรมทีม",
          "en": "Everything in Starter plus web and app vulnerability scan, report with priorities, remediation plan, team training"
        },
        "exc": {
          "th": "การทดสอบเจาะระบบเชิงลึก",
          "en": "Deep penetration testing"
        }
      },
      {
        "name": "Advanced",
        "th": 165000,
        "us": 21000,
        "monthly": false,
        "time": {
          "th": "4–6 สัปดาห์",
          "en": "4–6 weeks"
        },
        "fit": {
          "th": "องค์กรที่ต้องผ่านมาตรฐานหรือคู่ค้าบังคับ",
          "en": "Organisations that must meet a standard or partner demand"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก ทดสอบเจาะระบบ แก้ไขช่องโหว่ เตรียมมาตรฐาน เช่น ISO 27001 แผนรับมือเหตุ",
          "en": "Everything in Standard plus penetration testing, vulnerability fixes, standards preparation such as ISO 27001, incident response plan"
        },
        "exc": {
          "th": "ใบรับรองจากหน่วยงานภายนอก",
          "en": "Third party certification fees"
        }
      }
    ]
  },
  {
    "key": "cloud",
    "label": {
      "th": "Cloud / DevOps",
      "en": "Cloud / DevOps"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 80000,
        "us": 10000,
        "monthly": false,
        "time": {
          "th": "1 เดือน",
          "en": "1 month"
        },
        "fit": {
          "th": "ธุรกิจที่ยังใช้เซิร์ฟเวอร์ในออฟฟิศหรือโฮสติ้งเก่า",
          "en": "Businesses on office servers or old hosting"
        },
        "inc": {
          "th": "ย้ายขึ้นคลาวด์ ตั้งสำรองข้อมูลอัตโนมัติ เฝ้าระวังเบื้องต้น เอกสารระบบ",
          "en": "Move to cloud, automated backups, basic monitoring, system documentation"
        },
        "exc": {
          "th": "ปล่อยอัปเดตอัตโนมัติ ขยายอัตโนมัติ",
          "en": "Automated releases, auto scaling"
        }
      },
      {
        "name": "Standard",
        "th": 150000,
        "us": 20000,
        "monthly": false,
        "time": {
          "th": "1–2 เดือน",
          "en": "1–2 months"
        },
        "fit": {
          "th": "ทีมพัฒนาที่ต้องปล่อยอัปเดตบ่อย",
          "en": "Dev teams that release often"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก ระบบปล่อยอัตโนมัติ (CI/CD) เฝ้าระวังและแจ้งเตือน แยกสภาพแวดล้อมทดสอบกับใช้งานจริง ลดค่าใช้จ่าย",
          "en": "Everything in Starter plus CI/CD, monitoring and alerts, separate test and production environments, cost optimisation"
        },
        "exc": {
          "th": "หลายภูมิภาค",
          "en": "Multi region"
        }
      },
      {
        "name": "Advanced",
        "th": 235000,
        "us": 30000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "ระบบที่ผู้ใช้เยอะและล่มไม่ได้",
          "en": "Systems with many users that cannot go down"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก ขยายอัตโนมัติ หลายภูมิภาค แผนกู้คืนภัยพิบัติ ทดสอบโหลด ความปลอดภัยเพิ่ม",
          "en": "Everything in Standard plus auto scaling, multi region, disaster recovery plan, load testing, extra security hardening"
        },
        "exc": {
          "th": "ค่าคลาวด์รายเดือน (แยก)",
          "en": "Monthly cloud bills (separate)"
        }
      }
    ]
  },
  {
    "key": "data",
    "label": {
      "th": "Data & Analytics",
      "en": "Data & Analytics"
    },
    "tiers": [
      {
        "name": "Starter",
        "th": 100000,
        "us": 12000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 1 เดือน",
          "en": "About 1 month"
        },
        "fit": {
          "th": "ธุรกิจที่อยากเห็นตัวเลขสำคัญในที่เดียว",
          "en": "Businesses wanting key numbers in one place"
        },
        "inc": {
          "th": "แดชบอร์ด 1 ชุดจากแหล่งข้อมูล 1–2 แหล่ง KPI สำคัญ 5 ตัว อัปเดตอัตโนมัติ",
          "en": "1 dashboard from 1–2 data sources, 5 key KPIs, automatic refresh"
        },
        "exc": {
          "th": "คลังข้อมูล พยากรณ์",
          "en": "Data warehouse, forecasting"
        }
      },
      {
        "name": "Standard",
        "th": 165000,
        "us": 21000,
        "monthly": false,
        "time": {
          "th": "1–2 เดือน",
          "en": "1–2 months"
        },
        "fit": {
          "th": "ธุรกิจที่ข้อมูลกระจายหลายแหล่ง",
          "en": "Businesses with data scattered across sources"
        },
        "inc": {
          "th": "ทุกอย่างใน Starter บวก รวมข้อมูลหลายแหล่งเข้าคลังกลาง ทำความสะอาดข้อมูล แดชบอร์ดหลายชุดตามบทบาท สิทธิ์การเข้าถึง",
          "en": "Everything in Starter plus combining many sources into a central store, data cleaning, role based dashboards, access control"
        },
        "exc": {
          "th": "โมเดลพยากรณ์",
          "en": "Forecast models"
        }
      },
      {
        "name": "Advanced + AI",
        "th": 290000,
        "us": 38000,
        "monthly": false,
        "time": {
          "th": "2–3 เดือน",
          "en": "2–3 months"
        },
        "fit": {
          "th": "ธุรกิจที่อยากใช้ข้อมูลตัดสินใจล่วงหน้า",
          "en": "Businesses wanting data driven foresight"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก พยากรณ์ยอดขายหรือความต้องการ AI สรุปรายงานเป็นภาษาธรรมดา ถามข้อมูลด้วยแชต แจ้งเตือนความผิดปกติ",
          "en": "Everything in Standard plus sales or demand forecasts, AI report summaries in plain language, ask your data in chat, anomaly alerts"
        },
        "exc": {
          "th": "ค่า API ของ AI รายเดือน (แยก)",
          "en": "Monthly AI API cost (separate)"
        }
      }
    ]
  },
  {
    "key": "support",
    "label": {
      "th": "ดูแลระบบรายเดือน",
      "en": "Support & Maintenance"
    },
    "tiers": [
      {
        "name": "Basic",
        "th": 10000,
        "us": 1000,
        "monthly": true,
        "time": {
          "th": "รายเดือน",
          "en": "Monthly"
        },
        "fit": {
          "th": "เว็บหรือระบบเล็กที่ต้องมีคนเฝ้า",
          "en": "Small sites or systems that need a watcher"
        },
        "inc": {
          "th": "ตรวจระบบทุกเดือน อัปเดตความปลอดภัย สำรองข้อมูล แก้บั๊กเล็กน้อย ตอบภายใน 1–2 วันทำการ",
          "en": "Monthly health check, security updates, backups, minor bug fixes, reply within 1–2 business days"
        },
        "exc": {
          "th": "ฟีเจอร์ใหม่",
          "en": "New features"
        }
      },
      {
        "name": "Standard",
        "th": 20000,
        "us": 2000,
        "monthly": true,
        "time": {
          "th": "รายเดือน",
          "en": "Monthly"
        },
        "fit": {
          "th": "ธุรกิจที่ระบบสำคัญต่อรายได้",
          "en": "Businesses where the system drives revenue"
        },
        "inc": {
          "th": "ทุกอย่างใน Basic บวก ชั่วโมงพัฒนาเดือนละ 8–12 ชั่วโมง เฝ้าระวังและแจ้งเตือน ตอบภายใน 4 ชั่วโมงทำการ รายงานรายเดือน",
          "en": "Everything in Basic plus 8–12 development hours a month, monitoring and alerts, reply within 4 business hours, monthly report"
        },
        "exc": {
          "th": "ซัพพอร์ต 24 ชั่วโมง",
          "en": "24 hour support"
        }
      },
      {
        "name": "Premium",
        "th": 35000,
        "us": 3500,
        "monthly": true,
        "time": {
          "th": "รายเดือน",
          "en": "Monthly"
        },
        "fit": {
          "th": "ระบบที่ล่มไม่ได้",
          "en": "Systems that cannot go down"
        },
        "inc": {
          "th": "ทุกอย่างใน Standard บวก ชั่วโมงพัฒนาเพิ่ม ตอบเร็วภายใน 1 ชั่วโมง ซัพพอร์ตนอกเวลา ที่ปรึกษาประจำ ประชุมทบทวนรายไตรมาส",
          "en": "Everything in Standard plus more development hours, 1 hour response, out of hours support, a named advisor, quarterly review meetings"
        },
        "exc": {
          "th": "ซัพพอร์ตตลอด 24 ชั่วโมง ตามตกลงเพิ่ม",
          "en": "Full 24 hour cover by agreement"
        }
      }
    ]
  },
  {
    "key": "strategy",
    "label": {
      "th": "ที่ปรึกษากลยุทธ์ดิจิทัล",
      "en": "Digital Strategy"
    },
    "tiers": [
      {
        "name": "Workshop",
        "th": 30000,
        "us": 4000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 1 สัปดาห์",
          "en": "About 1 week"
        },
        "fit": {
          "th": "ผู้บริหารที่อยากได้ทิศทางเร็ว ๆ",
          "en": "Leaders wanting direction quickly"
        },
        "inc": {
          "th": "เวิร์กช็อปกับทีมผู้บริหาร 1–2 ครั้ง สรุปปัญหาและโอกาสดิจิทัล รายการที่ควรทำก่อน",
          "en": "1–2 workshops with leadership, summary of digital problems and opportunities, what to do first"
        },
        "exc": {
          "th": "แผนละเอียด ประมาณการงบเต็ม",
          "en": "Detailed plan, full budget estimate"
        }
      },
      {
        "name": "Roadmap",
        "th": 60000,
        "us": 8000,
        "monthly": false,
        "time": {
          "th": "2–3 สัปดาห์",
          "en": "2–3 weeks"
        },
        "fit": {
          "th": "ธุรกิจที่จะลงทุนดิจิทัลจริง",
          "en": "Businesses about to invest in digital"
        },
        "inc": {
          "th": "ทุกอย่างใน Workshop บวก ตรวจระบบเดิม แผนงาน 12 เดือนเป็นเฟส ประมาณการงบและความคุ้มค่า ลำดับความสำคัญ",
          "en": "Everything in Workshop plus review of existing systems, a phased 12 month roadmap, budget and value estimates, priorities"
        },
        "exc": {
          "th": "ลงมือพัฒนา",
          "en": "Implementation"
        }
      },
      {
        "name": "Transformation",
        "th": 110000,
        "us": 14000,
        "monthly": false,
        "time": {
          "th": "ประมาณ 4 สัปดาห์ ต่อด้วยการดูแล",
          "en": "About 4 weeks then ongoing"
        },
        "fit": {
          "th": "องค์กรที่เปลี่ยนวิธีทำงานทั้งหมด",
          "en": "Organisations changing how they work end to end"
        },
        "inc": {
          "th": "ทุกอย่างใน Roadmap บวก ออกแบบกระบวนการและโครงสร้างข้อมูล คัดเลือกเครื่องมือ เตรียมทีมและอบรม ติดตามผลช่วงแรก",
          "en": "Everything in Roadmap plus process and data design, tool selection, team readiness and training, early follow up"
        },
        "exc": {
          "th": "ค่าซอฟต์แวร์และการพัฒนา",
          "en": "Software and development costs"
        }
      }
    ]
  },
  {
    "key": "fix",
    "label": {
      "th": "แก้แอปที่สร้างด้วย AI",
      "en": "Fix AI-built apps"
    },
    "tiers": [
      {
        "name": "Audit",
        "th": null,
        "us": 500,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "",
          "en": "Find out what is broken and what it takes to fix"
        },
        "inc": {
          "th": "",
          "en": "Full review of your AI-built app with a written fix plan"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Fix",
        "th": null,
        "us": 1500,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "",
          "en": "Apps that work but have bugs or broken features"
        },
        "inc": {
          "th": "",
          "en": "We fix the bugs and broken features found in the audit"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Production-ready",
        "th": null,
        "us": 3500,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "",
          "en": "Apps going live with real users"
        },
        "inc": {
          "th": "",
          "en": "Security, performance, hosting and monitoring so the app is ready for real users"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      },
      {
        "name": "Full build-out",
        "th": null,
        "us": 5000,
        "monthly": false,
        "time": {
          "th": "",
          "en": ""
        },
        "fit": {
          "th": "",
          "en": "Finishing an app you started with AI"
        },
        "inc": {
          "th": "",
          "en": "We finish the missing features and take the app to launch"
        },
        "exc": {
          "th": "",
          "en": ""
        }
      }
    ]
  }
]
