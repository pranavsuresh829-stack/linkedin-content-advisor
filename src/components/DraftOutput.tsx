'use client';

import { useState } from 'react';

export default function DraftOutput({ draft, onChange }: { draft: string; onChange: (v: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  async function saveAsDraft() {
    setSaving(true);
    try {
      await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: draft,
          date_posted: new Date().toISOString().slice(0, 10),
          source: 'drafted',
        }),
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 1500);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-2">
      <textarea
        className="h-64 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
        value={draft}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="flex gap-2">
        <button
          onClick={copy}
          className="rounded-md border border-shadow-blue/40 px-3 py-1.5 text-sm text-twilight hover:bg-twilight/5"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
        <button
          onClick={saveAsDraft}
          disabled={saving}
          className="rounded-md border border-shadow-blue/40 px-3 py-1.5 text-sm text-twilight hover:bg-twilight/5 disabled:opacity-50"
        >
          {saved ? 'Saved' : saving ? 'Saving...' : 'Save to post history'}
        </button>
      </div>
    </div>
  );
}
