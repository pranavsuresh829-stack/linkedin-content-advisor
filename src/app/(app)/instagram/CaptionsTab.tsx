'use client';

import { useState } from 'react';
import CopyOutput from '@/components/CopyOutput';
import { fetchJson } from '@/lib/fetchJson';
import { getVoiceProfile } from '@/lib/localStore';

export default function CaptionsTab() {
  const [topic, setTopic] = useState('');
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ result: string }>('/api/instagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'caption', topic, voiceProfile: getVoiceProfile() }),
      });
      setCaption(data.result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">What's the post about?</label>
        <textarea
          className="h-24 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
          placeholder="e.g. behind-the-scenes of shipping a messy first version"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>
      <button
        onClick={generate}
        disabled={loading || !topic.trim()}
        className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Writing...' : caption ? 'Regenerate' : 'Generate caption'}
      </button>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {caption && <CopyOutput text={caption} onChange={setCaption} />}
    </div>
  );
}
