import { createClient, type Client } from '@libsql/client';
import path from 'path';
import fs from 'fs';

declare global {
  // eslint-disable-next-line no-var
  var __db: Client | undefined;
  // eslint-disable-next-line no-var
  var __dbReady: Promise<void> | undefined;
}

const usingLocalFile = !process.env.TURSO_DATABASE_URL;

function makeClient(): Client {
  const url = process.env.TURSO_DATABASE_URL;
  if (url) {
    return createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
  }

  // No Turso configured: fall back to a local file so `npm run dev` works with zero setup.
  // This will NOT persist reliably on Vercel (read-only filesystem outside /tmp) - set
  // TURSO_DATABASE_URL / TURSO_AUTH_TOKEN in production.
  const dataDir = path.join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  return createClient({ url: `file:${path.join(dataDir, 'app.db')}` });
}

const db = global.__db ?? makeClient();
if (process.env.NODE_ENV !== 'production') {
  global.__db = db;
}

const CREATE_TABLES = [
  `CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    content TEXT,
    date_posted TEXT NOT NULL,
    impressions INTEGER,
    reactions INTEGER,
    comments INTEGER,
    reposts INTEGER,
    source TEXT NOT NULL CHECK(source IN ('imported','drafted')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`,
  `CREATE TABLE IF NOT EXISTS voice_profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    sample_posts TEXT NOT NULL DEFAULT '[]',
    style_notes TEXT NOT NULL DEFAULT '',
    updated_at TEXT
  )`,
];

// Next's build step spins up several workers that each open this local file concurrently,
// which throws SQLITE_BUSY without a busy timeout. Irrelevant for Turso (remote, HTTP-based).
const schemaReady =
  global.__dbReady ??
  (usingLocalFile ? db.execute('PRAGMA busy_timeout = 5000') : Promise.resolve())
    .then(() => db.batch(CREATE_TABLES, 'write'))
    .then(() => undefined);

if (process.env.NODE_ENV !== 'production') {
  global.__dbReady = schemaReady;
}

export async function getDb(): Promise<Client> {
  await schemaReady;
  return db;
}
