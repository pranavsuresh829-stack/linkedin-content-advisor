'use client';

import { useRef, useState } from 'react';
import { exportData, importData } from '@/lib/localStore';

export default function DataBackup() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<string | null>(null);

  function handleExport() {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cairn-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importData(String(reader.result));
        setStatus('Imported. Reload the page to see it reflected.');
      } catch {
        setStatus("That file doesn't look like a valid Cairn backup.");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  return (
    <div className="space-y-2 rounded-md border border-shadow-blue/40 bg-white p-4">
      <h2 className="font-display text-base font-medium text-twilight">Backup</h2>
      <p className="text-xs text-twilight/50">
        Your voice profile and post history live only in this browser (no server, no account). Export a
        backup periodically, or before clearing your browser data — otherwise it's gone for good.
      </p>
      <div className="flex gap-2 pt-1">
        <button
          onClick={handleExport}
          className="rounded-md border border-shadow-blue/40 px-3 py-1.5 text-sm text-twilight hover:bg-twilight/5"
        >
          Export backup
        </button>
        <button
          onClick={() => fileRef.current?.click()}
          className="rounded-md border border-shadow-blue/40 px-3 py-1.5 text-sm text-twilight hover:bg-twilight/5"
        >
          Import backup
        </button>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={handleFile} />
      </div>
      {status && <p className="text-xs text-twilight/60">{status}</p>}
    </div>
  );
}
