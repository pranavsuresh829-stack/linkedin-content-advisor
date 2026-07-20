'use client';

import { useState } from 'react';
import CopyOutput from '@/components/CopyOutput';
import { fetchJson } from '@/lib/fetchJson';
import { getVoiceProfile } from '@/lib/localStore';

export default function ScriptTab() {
  const [topic, setTopic] = useState('');
  const [script, setScript] = useState('');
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
        body: JSON.stringify({ mode: 'script', topic, voiceProfile: getVoiceProfile() }),
      });
      setScript(data.result);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">What's the Reel about?</label>
        <textarea
          className="h-24 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
          placeholder="e.g. 3 things I'd do differently starting out freelancing"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </div>
      <button
        onClick={generate}
        disabled={loading || !topic.trim()}
        className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? 'Writing...' : script ? 'Regenerate' : 'Generate script'}
      </button>
      <p className="text-xs text-twilight/50">
        Each beat comes with a SCRIPT line (what to say/show) and a VISUAL line (what to actually film) — a
        shot list built into the script, not separate images.
      </p>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {script && <CopyOutput text={script} onChange={setScript} mono />}
    </div>
  );
}
