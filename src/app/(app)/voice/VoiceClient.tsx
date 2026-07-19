'use client';

import { useEffect, useState } from 'react';
import { fetchJson } from '@/lib/fetchJson';
import type { VoiceProfile } from '@/lib/types';

const DELIMITER = '\n\n---\n\n';

export default function VoiceClient() {
  const [samplesText, setSamplesText] = useState('');
  const [styleNotes, setStyleNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const [count, setCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchJson<VoiceProfile>('/api/voice')
      .then((profile) => {
        setSamplesText((profile.sample_posts ?? []).join(DELIMITER));
        setStyleNotes(profile.style_notes ?? '');
        setCount((profile.sample_posts ?? []).length);
        setSavedAt(profile.updated_at ?? null);
      })
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load voice profile'))
      .finally(() => setLoading(false));
  }, []);

  async function save() {
    setSaving(true);
    setError(null);
    const sample_posts = samplesText
      .split(/\n\s*---\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      const profile = await fetchJson<VoiceProfile>('/api/voice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sample_posts, style_notes: styleNotes }),
      });
      setCount(sample_posts.length);
      setSavedAt(profile.updated_at ?? null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save voice profile');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="text-sm text-twilight/50">Loading...</p>;

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">
          Style notes <span className="text-twilight/40">(tone rules, phrases you use/avoid, formatting habits)</span>
        </label>
        <textarea
          className="h-28 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
          placeholder="e.g. short lines, no corporate speak, I never use hashtags, I sign off with a one-line question..."
          value={styleNotes}
          onChange={(e) => setStyleNotes(e.target.value)}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">
          Sample posts <span className="text-twilight/40">({count} saved — separate posts with a line containing ---)</span>
        </label>
        <textarea
          className="h-96 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 font-mono text-sm text-twilight outline-none focus:border-lake"
          placeholder={'Paste your first post here\n\n---\n\nPaste your second post here\n\n---\n\n...'}
          value={samplesText}
          onChange={(e) => setSamplesText(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={saving}
          className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save voice profile'}
        </button>
        {savedAt && <span className="text-xs text-twilight/40">Last saved {new Date(savedAt).toLocaleString()}</span>}
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
