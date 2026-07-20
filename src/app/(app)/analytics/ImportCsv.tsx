'use client';

import { useState } from 'react';
import Papa from 'papaparse';
import { insertPostsBulk } from '@/lib/localStore';
import type { NewPost } from '@/lib/types';

type FieldKey = 'date_posted' | 'content' | 'impressions' | 'reactions' | 'comments' | 'reposts';

const FIELDS: { key: FieldKey; label: string; required?: boolean; guess: RegExp }[] = [
  { key: 'date_posted', label: 'Date posted', required: true, guess: /date|created/i },
  { key: 'content', label: 'Post text / content', guess: /text|content|caption|commentary/i },
  { key: 'impressions', label: 'Impressions', guess: /impression|view/i },
  { key: 'reactions', label: 'Reactions / likes', guess: /reaction|like/i },
  { key: 'comments', label: 'Comments', guess: /comment/i },
  { key: 'reposts', label: 'Reposts / shares', guess: /repost|share/i },
];

function parseDate(value: string): string | null {
  if (!value) return null;
  const d = new Date(value);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function numOrNull(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(String(v).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : null;
}

export default function ImportCsv({ onImported }: { onImported: () => void }) {
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);
  const [mapping, setMapping] = useState<Partial<Record<FieldKey, string>>>({});
  const [status, setStatus] = useState<string | null>(null);
  const [importing, setImporting] = useState(false);

  function handleFile(file: File) {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const cols = result.meta.fields ?? [];
        setHeaders(cols);
        setRows(result.data);
        const guessed: Partial<Record<FieldKey, string>> = {};
        for (const field of FIELDS) {
          const match = cols.find((c) => field.guess.test(c));
          if (match) guessed[field.key] = match;
        }
        setMapping(guessed);
        setStatus(null);
      },
      error: (err) => setStatus(`Could not parse CSV: ${err.message}`),
    });
  }

  function runImport() {
    if (!mapping.date_posted) {
      setStatus('Map a "Date posted" column before importing.');
      return;
    }
    setImporting(true);
    setStatus(null);
    try {
      const valid: NewPost[] = [];
      let skipped = 0;

      for (const row of rows) {
        const date_posted = parseDate(row[mapping.date_posted]);
        if (!date_posted) {
          skipped++;
          continue;
        }
        valid.push({
          content: mapping.content ? row[mapping.content] || null : null,
          date_posted,
          impressions: mapping.impressions ? numOrNull(row[mapping.impressions]) : null,
          reactions: mapping.reactions ? numOrNull(row[mapping.reactions]) : null,
          comments: mapping.comments ? numOrNull(row[mapping.comments]) : null,
          reposts: mapping.reposts ? numOrNull(row[mapping.reposts]) : null,
          source: 'imported',
        });
      }

      const inserted = insertPostsBulk(valid);
      setStatus(`Imported ${inserted} posts${skipped ? `, skipped ${skipped} (missing/unparseable date)` : ''}.`);
      setHeaders([]);
      setRows([]);
      setMapping({});
      onImported();
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Import failed');
    } finally {
      setImporting(false);
    }
  }

  return (
    <div className="space-y-4 rounded-md border border-shadow-blue/40 bg-white p-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-twilight/80">Import LinkedIn analytics CSV</label>
        <p className="mb-2 text-xs text-twilight/50">
          LinkedIn's export column names vary — map your columns below after choosing a file.
        </p>
        <input
          type="file"
          accept=".csv"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          className="text-sm text-twilight"
        />
      </div>

      {headers.length > 0 && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map((field) => (
              <div key={field.key}>
                <label className="mb-1 block text-xs font-medium text-twilight/70">
                  {field.label}
                  {field.required && ' *'}
                </label>
                <select
                  className="w-full rounded-md border border-shadow-blue/40 bg-white p-2 text-sm text-twilight"
                  value={mapping[field.key] ?? ''}
                  onChange={(e) => setMapping((prev) => ({ ...prev, [field.key]: e.target.value || undefined }))}
                >
                  <option value="">— none —</option>
                  {headers.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <p className="text-xs text-twilight/50">{rows.length} rows detected.</p>
          <button
            onClick={runImport}
            disabled={importing}
            className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {importing ? 'Importing...' : `Import ${rows.length} rows`}
          </button>
        </div>
      )}

      {status && <p className="text-sm text-twilight/70">{status}</p>}
    </div>
  );
}
