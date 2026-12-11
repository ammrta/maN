CREATE TABLE IF NOT EXISTS railway_users (
 id TEXT PRIMARY KEY NOT NULL,
 username TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL,
 recovery_hash TEXT NOT NULL,
 role TEXT NOT NULL CHECK(role IN ('customer','owner')),
 created INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS railway_sessions (
 token_hash TEXT PRIMARY KEY NOT NULL,
 user_id TEXT NOT NULL REFERENCES railway_users(id),
 expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS railway_sessions_expiry ON railway_sessions(expires);
CREATE TABLE IF NOT EXISTS railway_auth_limits (
 key TEXT PRIMARY KEY NOT NULL,
 attempts INTEGER NOT NULL,
 expires INTEGER NOT NULL
);
