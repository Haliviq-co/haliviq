import { getCloudflareContext } from '@opennextjs/cloudflare'
import type { Lead, NewLead } from './types'

/**
 * Cloudflare D1 (binding DB -> database haliviq-db, schema in migrations/).
 * Server only. JSON columns (audit, ai) are stored as TEXT and parsed here,
 * so callers get the same Lead shape the Supabase version returned.
 */
function db(): D1Database | null {
  try {
    return getCloudflareContext().env.DB || null
  } catch {
    return null
  }
}

function must(): D1Database {
  const d = db()
  if (!d) throw new Error('db: D1 binding DB is missing')
  return d
}

export const dbReady = () => Boolean(db())

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export const isId = (v: unknown): v is string => typeof v === 'string' && UUID.test(v)

const JSON_COLS = ['audit', 'ai'] as const
/** Columns staff code may write; anything else in a patch is ignored. */
const WRITABLE = new Set([
  'company', 'website', 'industry', 'country', 'city', 'employees', 'linkedin', 'phone', 'source', 'apollo_id',
  'contact_name', 'contact_title', 'email', 'status', 'score', 'grade', 'audit', 'ai', 'notes', 'audited_at', 'brevo_synced_at',
])

function parseJson(v: unknown) {
  if (typeof v !== 'string') return v ?? null
  try { return JSON.parse(v) } catch { return null }
}

function toLead(row: Record<string, unknown> | null | undefined): Lead | null {
  if (!row) return null
  const out: Record<string, unknown> = { ...row }
  for (const k of JSON_COLS) out[k] = parseJson(row[k])
  return out as unknown as Lead
}

function toDb(k: string, v: unknown) {
  if (v === undefined) return null
  if ((JSON_COLS as readonly string[]).includes(k)) return v === null ? null : JSON.stringify(v)
  return v
}

export async function listLeads(): Promise<Lead[]> {
  const { results } = await must()
    .prepare('SELECT * FROM leads ORDER BY score DESC NULLS LAST, created_at DESC LIMIT 1000')
    .all<Record<string, unknown>>()
  return (results || []).map((r) => toLead(r)!)
}

export async function getLead(id: string): Promise<Lead | null> {
  return toLead(await must().prepare('SELECT * FROM leads WHERE id = ?').bind(id).first<Record<string, unknown>>())
}

const INSERT_COLS = ['id', 'created_at', 'updated_at', 'domain', 'company', 'website', 'industry', 'country', 'city', 'employees', 'linkedin', 'phone', 'source', 'apollo_id'] as const
const INSERT_SQL = `INSERT INTO leads (${INSERT_COLS.join(', ')}) VALUES (${INSERT_COLS.map(() => '?').join(', ')}) ON CONFLICT(domain) DO NOTHING RETURNING *`

/** Inserts new domains; domains already in the table are skipped (their status and notes stay). */
export async function insertLeads(rows: NewLead[]): Promise<Lead[]> {
  if (!rows.length) return []
  const d = must()
  const now = new Date().toISOString()
  const stmts = rows.map((r) => {
    const v: Record<string, unknown> = { ...r, id: crypto.randomUUID(), created_at: now, updated_at: now, source: r.source || 'manual' }
    return d.prepare(INSERT_SQL).bind(...INSERT_COLS.map((k) => (v[k] === undefined ? null : v[k])))
  })
  const res = await d.batch<Record<string, unknown>>(stmts)
  return res.flatMap((r) => (r.results || []).map((x) => toLead(x)!))
}

export async function updateLead(id: string, patch: Partial<Lead>): Promise<Lead | null> {
  const keys = Object.keys(patch).filter((k) => WRITABLE.has(k) && (patch as Record<string, unknown>)[k] !== undefined)
  const sets = [...keys.map((k) => `${k} = ?`), 'updated_at = ?']
  const vals = [...keys.map((k) => toDb(k, (patch as Record<string, unknown>)[k])), new Date().toISOString()]
  const row = await must()
    .prepare(`UPDATE leads SET ${sets.join(', ')} WHERE id = ? RETURNING *`)
    .bind(...vals, id)
    .first<Record<string, unknown>>()
  return toLead(row)
}

export async function deleteLead(id: string) {
  await must().prepare('DELETE FROM leads WHERE id = ?').bind(id).run()
}
