CREATE TABLE IF NOT EXISTS face_profiles (
  identity_user_id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  display_name TEXT,
  face_descriptor JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS face_profiles_email_idx ON face_profiles (LOWER(email));
