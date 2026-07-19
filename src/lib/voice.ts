import { getDb } from './db';
import type { VoiceProfile } from './types';

export async function getVoiceProfile(): Promise<VoiceProfile> {
  const db = await getDb();
  const result = await db.execute('SELECT sample_posts, style_notes, updated_at FROM voice_profile WHERE id = 1');
  const row = result.rows[0];

  if (!row) {
    return { sample_posts: [], style_notes: '', updated_at: null };
  }

  return {
    sample_posts: JSON.parse((row.sample_posts as string) || '[]'),
    style_notes: (row.style_notes as string) || '',
    updated_at: row.updated_at as string | null,
  };
}

export async function saveVoiceProfile(profile: { sample_posts: string[]; style_notes: string }): Promise<VoiceProfile> {
  const db = await getDb();
  const now = new Date().toISOString();
  await db.execute({
    sql: `INSERT INTO voice_profile (id, sample_posts, style_notes, updated_at)
          VALUES (1, ?, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            sample_posts = excluded.sample_posts,
            style_notes = excluded.style_notes,
            updated_at = excluded.updated_at`,
    args: [JSON.stringify(profile.sample_posts), profile.style_notes, now],
  });
  return getVoiceProfile();
}
