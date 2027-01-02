'use client'
import { useEffect, useState } from 'react'

// Shown instead of Next's bare "Application error" black screen.
// After a deploy the previous build's JS files are gone, so a tab that was
// already open fails with ChunkLoadError on the next click. Reloading fetches
// the new build. The per-page timestamp stops a reload loop if the file is truly missing.
const KEY = 'haliviq-chunk-reload:'

const isChunkError = (e: Error) =>
  e?.name === 'ChunkLoadError' ||
  /Loading (CSS )?chunk .+ failed|dynamically imported module|Importing a module script failed/i.test(e?.message || '')

export default function ErrorScreen({ error }: { error: Error }) {
  const [reloading, setReloading] = useState(isChunkError(error))

  useEffect(() => {
    console.error(error)
    if (!isChunkError(error)) return
    try {
      const key = KEY + window.location.pathname
      const last = Number(sessionStorage.getItem(key) || 0)
      if (Date.now() - last > 30000) {
        sessionStorage.setItem(key, String(Date.now()))
        window.location.reload()
        return
      }
    } catch {
      // Storage is blocked: no loop guard, so leave the reload to the button.
    }
    setReloading(false)
  }, [error])

  return (
    <main style={{ minHeight: '100vh', background: '#ffffff', color: '#2A1A5E', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24, textAlign: 'center' }}>
      {reloading ? (
        <p>กำลังโหลดหน้าใหม่… / Loading…</p>
      ) : (
        <>
          <h1 style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.4 }}>หน้านี้โหลดไม่สำเร็จ</h1>
          <p>ลองกดโหลดใหม่อีกครั้ง</p>
          <p lang="en">This page didn&apos;t load. Please try again.</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ marginTop: 8, padding: '12px 28px', borderRadius: 999, border: 0, background: '#5B4BD6', color: '#ffffff', fontWeight: 500, cursor: 'pointer' }}
          >
            โหลดใหม่ / Reload
          </button>
        </>
      )}
    </main>
  )
}
