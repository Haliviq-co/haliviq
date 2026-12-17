'use client'
import { useEffect } from 'react'
import { trackConversion } from '@/lib/ads'

// WhatsApp is the main contact channel on English pages and LINE on Thai pages: a click on either counts as a contact.
const WHATSAPP = /^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b/i
const LINE = /^https:\/\/(lin\.ee|line\.me|page\.line\.me)\b/i

export default function AdsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (WHATSAPP.test(href)) trackConversion('whatsapp_click', { page: window.location.pathname })
      else if (LINE.test(href)) trackConversion('line_click', { page: window.location.pathname })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
