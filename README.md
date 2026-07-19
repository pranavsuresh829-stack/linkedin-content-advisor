# Cairn

A personal LinkedIn writing tool — self-hosted alternative to Stanley (getstanley.ai). No monthly fee, no scheduling/publishing.
Just voice-matched writing and real analytics from your own post history.

It does **not** connect to LinkedIn's API (individual developer access can't read your feed/analytics,
and this tool intentionally skips posting/scheduling). Analytics come from CSV exports you upload manually.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Get an Anthropic API key at [console.anthropic.com](https://console.anthropic.com) (Settings → API Keys),
   add a bit of credit under Billing.
3. Copy `.env.example` to `.env.local` and fill in your key:
   ```bash
   cp .env.example .env.local
   ```
4. Run it:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

By default, data is stored locally in a SQLite file at `data/app.db` (gitignored) — nothing leaves your
machine except calls to the Anthropic API for generation/analysis. See **Deploying** below if you want it
hosted instead of run locally.

## Using it

1. **`/voice`** — paste 15-20 of your best/most-you LinkedIn posts and add style notes (tone, phrases you
   use/avoid, formatting habits). Save. This context gets fed into every writing call.
2. **`/write`** — three modes:
   - **Write in my voice**: give a topic, get a voice-matched draft.
   - **Interview me**: it asks 3-4 sharp questions about your topic, then turns your answers into a draft.
   - **Analyze a draft**: paste something you wrote, get a critique against your voice profile and (if
     imported) your historically top/bottom performing posts.
3. **`/analytics`** — upload a CSV export from LinkedIn's post/creator analytics. Since LinkedIn's exact
   export column names aren't fixed and can vary, the importer shows a column-mapping step after you choose
   a file — map whatever headers your export has to date/impressions/reactions/comments/reposts/content.
   No live API pull; re-upload a fresh export whenever you want updated numbers.

Drafts you save from the Write tab are stored alongside imported posts (marked `source: drafted` vs.
`imported`), so your own writing feeds back into the top/bottom-post context used for Analyze and future
generations.

## Deploying (e.g. to Vercel)

Vercel's serverless functions have a read-only filesystem outside of `/tmp`, and `/tmp` doesn't persist
between invocations — so the local-SQLite-file default above will not work in production; every write
would throw or silently vanish. Instead:

1. Create a free database at [turso.tech](https://turso.tech) (`turso db create linkedin-content-advisor`).
2. Get the two values it needs:
   ```bash
   turso db show linkedin-content-advisor --url
   turso db tokens create linkedin-content-advisor
   ```
3. In your Vercel project settings, add environment variables `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, and
   `ANTHROPIC_API_KEY`.
4. Deploy. The app detects `TURSO_DATABASE_URL` automatically and uses the hosted database instead of a
   local file — no code changes needed either way.

This app has no authentication of its own — it's built for one person. Don't deploy it publicly without
adding some form of access control (e.g. Vercel's password-protection on the Pro plan, or a simple
middleware check) unless you're fine with anyone who finds the URL being able to use your Claude API key
and read/write your voice profile and post history.

## Tech

Next.js 14 (App Router) + TypeScript + Tailwind, `@libsql/client` for storage (local SQLite file in dev,
Turso in production), `@anthropic-ai/sdk` for generation/analysis, `papaparse` for CSV import, `recharts`
for charts, `framer-motion` for the landing page. Single-user by design.
