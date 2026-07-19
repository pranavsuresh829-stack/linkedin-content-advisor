import { NextRequest, NextResponse } from 'next/server';
import { insertPostsBulk } from '@/lib/posts';
import type { NewPost } from '@/lib/types';

interface ImportRow {
  date_posted?: string;
  content?: string;
  impressions?: number;
  reactions?: number;
  comments?: number;
  reposts?: number;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const rows: ImportRow[] = Array.isArray(body.rows) ? body.rows : [];

  const valid: NewPost[] = [];
  const skipped: number[] = [];

  rows.forEach((row, i) => {
    if (!row.date_posted) {
      skipped.push(i);
      return;
    }
    valid.push({
      content: row.content ?? null,
      date_posted: row.date_posted,
      impressions: numOrNull(row.impressions),
      reactions: numOrNull(row.reactions),
      comments: numOrNull(row.comments),
      reposts: numOrNull(row.reposts),
      source: 'imported',
    });
  });

  try {
    const inserted = await insertPostsBulk(valid);
    return NextResponse.json({ inserted, skipped: skipped.length });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Import failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

function numOrNull(v: unknown): number | null {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(String(v).replace(/[^0-9.-]/g, ''));
  return Number.isFinite(n) ? n : null;
}
