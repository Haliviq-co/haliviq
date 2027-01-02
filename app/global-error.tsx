'use client'
import ErrorScreen from '@/components/ErrorScreen'

// Catches errors in the root layouts and in /staff.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="th">
      <body style={{ margin: 0, fontFamily: 'sans-serif' }}>
        <ErrorScreen error={error} />
      </body>
    </html>
  )
}
