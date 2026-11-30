-- Haliviq Lead Hunter on Cloudflare D1 (SQLite). Mirrors the old Supabase table public.leads.
-- uuid -> TEXT, timestamptz -> TEXT (ISO 8601, UTC), jsonb -> TEXT (JSON).
-- Only the Worker reads and writes it (binding DB), behind STAFF_PASSWORD.

CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),

  domain TEXT NOT NULL UNIQUE,
  company TEXT,
  website TEXT,
  industry TEXT,
  country TEXT,
  city TEXT,
  employees INTEGER,
  linkedin TEXT,
  phone TEXT,
  source TEXT NOT NULL DEFAULT 'manual',   -- manual | apollo
  apollo_id TEXT,

  contact_name TEXT,
  contact_title TEXT,
  email TEXT,

  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'audited', 'qualified', 'contacted', 'replied', 'won', 'lost', 'skip')),
  score INTEGER,
  grade TEXT,
  audit TEXT,  -- JSON
  ai TEXT,     -- JSON
  notes TEXT,

  audited_at TEXT,
  brevo_synced_at TEXT
);

CREATE INDEX IF NOT EXISTS leads_score_idx ON leads (score DESC, created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx ON leads (status);
