'use client';

import { useState } from 'react';

export default function CopyOutput({
  text,
  onChange,
  mono = false,
}: {
  text: string;
  onChange: (v: string) => void;
  mono?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div className="space-y-2">
      <textarea
        className={`h-80 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake ${mono ? 'font-mono' : ''}`}
        value={text}
        onChange={(e) => onChange(e.target.value)}
      />
      <button
        onClick={copy}
        className="rounded-md border border-shadow-blue/40 px-3 py-1.5 text-sm text-twilight hover:bg-twilight/5"
      >
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
