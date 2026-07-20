'use client';

import { useState } from 'react';
import { fetchJson } from '@/lib/fetchJson';
import { getBottomPosts, getTopPosts, getVoiceProfile } from '@/lib/localStore';

export default function AnalyzeTab() {
  const [draft, setDraft] = useState('');
  const [critique, setCritique] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function analyze() {
    if (!draft.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ critique: string }>('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draft,
          voiceProfile: getVoiceProfile(),
          topPosts: getTopPosts(5),
          bottomPosts: getBottomPosts(3),
        }),
      });
      setCritique(data.critique);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">Paste a post you've written</label>
        <textarea
          className="h-48 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
        />
      </div>
      <button
        onClick={analyze}
        disabled={loading || !draft.trim()}
        className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze against my history'}
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {critique && (
        <div className="whitespace-pre-wrap rounded-md border border-shadow-blue/40 bg-white p-4 text-sm leading-relaxed text-twilight">
          {critique}
        </div>
      )}
    </div>
  );
}
