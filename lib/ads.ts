// Google Ads conversion tracking. Consent Mode (components/SiteDocument.tsx) keeps hits cookieless until the visitor accepts.
//
// To report a conversion in Google Ads: Goals > Conversions > New conversion action > Website > "Add a conversion action manually".
// Google gives a "send_to" like AW-18501969992/AbCdEf123. Paste the part after the slash below (or set the env var).

export const ADS_ID = 'AW-18501969992'

export type ConversionKind = 'whatsapp_click' | 'line_click' | 'lead_form' | 'chat_lead'

const LABELS: Record<ConversionKind, string> = {
  lead_form: process.env.NEXT_PUBLIC_ADS_LABEL_LEAD_FORM || process.env.NEXT_PUBLIC_ADS_CONVERSION_LABEL || 'gVzECNbJoZ0dEMjQtvZE',
  whatsapp_click: process.env.NEXT_PUBLIC_ADS_LABEL_WHATSAPP || '-1SxCIywocgdEMjQtvZE',
  chat_lead: process.env.NEXT_PUBLIC_ADS_LABEL_CHAT_LEAD || 'vSSBCI-wocgdEMjQtvZE',
  // No Ads conversion yet for LINE; set NEXT_PUBLIC_ADS_LABEL_LINE once the Thai Ads account has one.
  line_click: process.env.NEXT_PUBLIC_ADS_LABEL_LINE || '',
}

/** Fires a named event, plus a Google Ads conversion when that kind has a label. */
export function trackConversion(kind: ConversionKind, detail?: Record<string, unknown>) {
  try {
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag
    if (!g) return
    g('event', kind === 'whatsapp_click' || kind === 'line_click' ? 'contact' : 'generate_lead', { method: kind, ...detail })
    const label = LABELS[kind]
    if (label) g('event', 'conversion', { send_to: `${ADS_ID}/${label}`, ...detail })
  } catch {}
}
