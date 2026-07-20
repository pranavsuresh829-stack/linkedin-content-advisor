import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { analyzeDraftSystemPrompt } from '@/lib/prompts';
import type { Post, VoiceProfile } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { draft, voiceProfile, topPosts, bottomPosts } = await req.json();
  if (!draft || typeof draft !== 'string' || !draft.trim()) {
    return NextResponse.json({ error: 'draft is required' }, { status: 400 });
  }

  const profile: VoiceProfile = voiceProfile ?? { sample_posts: [], style_notes: '', updated_at: null };
  const top: Post[] = Array.isArray(topPosts) ? topPosts : [];
  const bottom: Post[] = Array.isArray(bottomPosts) ? bottomPosts : [];

  try {
    const system = analyzeDraftSystemPrompt(profile, top, bottom);
    const critique = await complete(system, `DRAFT:\n${draft.trim()}`, 1024);
    return NextResponse.json({ critique });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
