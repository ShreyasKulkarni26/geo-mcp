CREATE TABLE IF NOT EXISTS probes (
  id TEXT PRIMARY KEY,
  run_code_hash TEXT NOT NULL UNIQUE,
  report_slug TEXT NOT NULL UNIQUE,
  target_domain TEXT NOT NULL,
  engine TEXT NOT NULL,
  status TEXT NOT NULL CHECK(status IN ('planning','running','answered','diagnosing','complete')),
  size TEXT NOT NULL CHECK(size IN ('quick','full')),
  profile_json TEXT,
  competitors_json TEXT,
  brand_domains_json TEXT,
  social_domains_json TEXT,
  questions_json TEXT,
  answers_json TEXT NOT NULL DEFAULT '[]',
  diagnosis_json TEXT,
  report_json TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS probes_expiry_idx ON probes(expires_at);
CREATE INDEX IF NOT EXISTS probes_status_idx ON probes(status, updated_at);
CREATE TABLE IF NOT EXISTS rate_limits (
  bucket TEXT PRIMARY KEY,
  hits INTEGER NOT NULL,
  window_start INTEGER NOT NULL
);
