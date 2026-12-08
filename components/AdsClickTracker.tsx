'use client'
import { useEffect } from 'react'
import { trackConversion } from '@/lib/ads'

// WhatsApp is the main contact channel: a click on any WhatsApp link anywhere on the site counts as a conversion.
const WHATSAPP = /^https:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\b/i

export default function AdsClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!a) return
      const href = a.getAttribute('href') || ''
      if (WHATSAPP.test(href)) trackConversion('whatsapp_click', { page: window.location.pathname })
    }
    document.addEventListener('click', onClick, true)
    return () => document.removeEventListener('click', onClick, true)
  }, [])
  return null
}
