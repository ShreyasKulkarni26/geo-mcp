CREATE TABLE IF NOT EXISTS signups (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  website TEXT NOT NULL,
  assistant TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT '',
  signed_up_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS signups_created_idx ON signups(created_at DESC);
