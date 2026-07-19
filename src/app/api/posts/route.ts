import { NextRequest, NextResponse } from 'next/server';
import { getAllPosts, insertPost } from '@/lib/posts';

export async function GET() {
  return NextResponse.json(await getAllPosts());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { content, date_posted, source } = body;

  if (!date_posted || typeof date_posted !== 'string') {
    return NextResponse.json({ error: 'date_posted is required' }, { status: 400 });
  }
  if (source !== 'drafted' && source !== 'imported') {
    return NextResponse.json({ error: 'source must be "drafted" or "imported"' }, { status: 400 });
  }

  const post = await insertPost({
    content: content ?? null,
    date_posted,
    impressions: body.impressions ?? null,
    reactions: body.reactions ?? null,
    comments: body.comments ?? null,
    reposts: body.reposts ?? null,
    source,
  });

  return NextResponse.json(post);
}
