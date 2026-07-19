import db from './db';
import type { VoiceProfile } from './types';

export function getVoiceProfile(): VoiceProfile {
  const row = db
    .prepare('SELECT sample_posts, style_notes, updated_at FROM voice_profile WHERE id = 1')
    .get() as { sample_posts: string; style_notes: string; updated_at: string | null } | undefined;

  if (!row) {
    return { sample_posts: [], style_notes: '', updated_at: null };
  }

  return {
    sample_posts: JSON.parse(row.sample_posts || '[]'),
    style_notes: row.style_notes || '',
    updated_at: row.updated_at,
  };
}

export function saveVoiceProfile(profile: { sample_posts: string[]; style_notes: string }): VoiceProfile {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO voice_profile (id, sample_posts, style_notes, updated_at)
     VALUES (1, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       sample_posts = excluded.sample_posts,
       style_notes = excluded.style_notes,
       updated_at = excluded.updated_at`
  ).run(JSON.stringify(profile.sample_posts), profile.style_notes, now);

  return getVoiceProfile();
}
