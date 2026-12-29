/** Tabler icon filled with a gradient. */
export default function ColorIcon({ icon, color }: { icon: string; color: string }) {
  return <i className={`ti ti-${icon} shrink-0 self-start`} style={{ fontSize: 22, lineHeight: 1.05, backgroundImage: color, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }} aria-hidden="true" />
}
