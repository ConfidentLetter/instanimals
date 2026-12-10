CREATE TABLE accounts (id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, username TEXT NOT NULL, salt TEXT NOT NULL, digest TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE sessions (digest TEXT PRIMARY KEY, account_id TEXT NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE moments (id TEXT PRIMARY KEY, account_id TEXT NOT NULL, body TEXT NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE favorites (account_id TEXT NOT NULL, pet_id TEXT NOT NULL, PRIMARY KEY(account_id, pet_id));
--> statement-breakpoint
CREATE TABLE applications (id TEXT PRIMARY KEY, account_id TEXT NOT NULL, pet_id TEXT, submitted INTEGER NOT NULL, payload TEXT NOT NULL, status TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE email_verifications (email TEXT PRIMARY KEY, code_hash TEXT NOT NULL, expires INTEGER NOT NULL, last_sent INTEGER NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, sends_today INTEGER NOT NULL DEFAULT 0, window_started INTEGER NOT NULL);
