'use client';

import { useState } from 'react';
import DraftOutput from '@/components/DraftOutput';
import { fetchJson } from '@/lib/fetchJson';
import { getTopPosts, getVoiceProfile } from '@/lib/localStore';

export default function VoiceMatchTab() {
  const [topic, setTopic] = useState('');
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ draft: string }>('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, voiceProfile: getVoiceProfile(), topPosts: getTopPosts(5) }),
      });
      setDraft(data.draft);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">Topic or rough idea</label>
        <textarea
          className="h-24 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
          placeholder="e.g. the mistake I made pricing my first freelance project"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>
      <button
        onClick={generate}
        disabled={loading || !topic.trim()}
        className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Writing...' : draft ? 'Regenerate' : 'Generate draft'}
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {draft && <DraftOutput draft={draft} onChange={setDraft} />}
    </div>
  );
}
