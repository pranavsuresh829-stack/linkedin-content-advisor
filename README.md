# Cairn

A personal LinkedIn + Instagram writing tool — self-hosted alternative to Stanley (getstanley.ai). No
monthly fee, no scheduling/publishing. Just voice-matched writing and real analytics from your own post
history.

It does **not** connect to LinkedIn's API (individual developer access can't read your feed/analytics,
and this tool intentionally skips posting/scheduling). Analytics come from CSV exports you upload manually.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Get a free Gemini API key at [aistudio.google.com/apikey](https://aistudio.google.com/apikey) — just a
   Google login, no credit card, no billing setup.
3. Copy `.env.example` to `.env.local` and fill in your key:
   ```bash
   cp .env.example .env.local
   ```
4. Run it:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

All data (your voice profile, sample posts, imported analytics, drafts) lives in your browser's
`localStorage` — there's no database and nothing is synced anywhere. That means: no extra accounts to set
up, it deploys anywhere with zero config beyond the Gemini key, but your data is tied to one browser on
one device, and clearing your browser data deletes it permanently. Use the **Export backup** button on
`/voice` periodically (and definitely before clearing browser data or switching browsers) — it downloads a
JSON file you can re-import with **Import backup**.

## Using it

1. **`/voice`** — paste 15-20 of your best/most-you LinkedIn posts and add style notes (tone, phrases you
   use/avoid, formatting habits). Save. This context gets fed into every writing call. Also where the
   backup export/import lives.
2. **`/write`** (LinkedIn) — three modes:
   - **Write in my voice**: give a topic, get a voice-matched draft.
   - **Interview me**: it asks 3-4 sharp questions about your topic, then turns your answers into a draft.
   - **Analyze a draft**: paste something you wrote, get a critique against your voice profile and (if
     imported) your historically top/bottom performing posts.
3. **`/instagram`** — two modes:
   - **Captions**: shorter, more visual-first than a LinkedIn post, ends with hashtag suggestions.
   - **Video script**: a timestamped Reel script (hook / body / CTA). Each beat has a SCRIPT line (what to
     say/show) and a VISUAL line — a concrete, filmable shot suggestion, so you know what to actually point
     the camera at, not just what to say. Ends with a caption + hashtags for the post itself.
4. **`/analytics`** — upload a CSV export from LinkedIn's post/creator analytics. Since LinkedIn's exact
   export column names aren't fixed and can vary, the importer shows a column-mapping step after you choose
   a file — map whatever headers your export has to date/impressions/reactions/comments/reposts/content.
   No live API pull; re-upload a fresh export whenever you want updated numbers.

Drafts you save from the Write tab are stored alongside imported posts (marked `source: drafted` vs.
`imported`), so your own writing feeds back into the top/bottom-post context used for Analyze and future
generations.

## Deploying (e.g. to Vercel)

Since there's no database, deployment is just: import the repo into Vercel, add `GEMINI_API_KEY` as an
environment variable, deploy. That's it — the API routes are stateless (your browser sends the voice
profile and relevant posts along with each request), so there's nothing for the serverless functions to
persist.

This app has no authentication of its own — it's built for one person. Don't deploy it publicly without
adding some form of access control (e.g. Vercel's password-protection on the Pro plan, or a simple
middleware check) unless you're fine with anyone who finds the URL being able to use your Gemini API key.
(Your voice profile/post history itself is safe either way — it's in your browser, not the deployment.)

## Tech

Next.js 14 (App Router) + TypeScript + Tailwind, `localStorage` for all data (no database),
`@google/generative-ai` (Gemini, free tier) for generation/analysis, `papaparse` for CSV import, `recharts`
for charts, `framer-motion` for the landing page. Single-user, browser-local by design.
