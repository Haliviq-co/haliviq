// Carries what a visitor set on a price slider to the contact form (same tab only, never in the URL).
const KEY = 'hq-slider'
export type SliderNote = { id: string; title: string; price: string; lines: string[] }

export function saveSliderNote(n: SliderNote) {
  try { sessionStorage.setItem(KEY, JSON.stringify(n)) } catch { /* storage blocked: the form still opens, just without the numbers */ }
}
/** id must match the link the visitor came through, so an old note never shows up on another request. */
export function readSliderNote(id: string): SliderNote | null {
  try {
    const n = JSON.parse(sessionStorage.getItem(KEY) || 'null')
    return n && n.id === id && Array.isArray(n.lines) ? n : null
  } catch { return null }
}
