import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { getVoiceProfile } from '@/lib/voice';
import { getBottomPosts, getTopPosts } from '@/lib/posts';
import { analyzeDraftSystemPrompt } from '@/lib/prompts';

export async function POST(req: NextRequest) {
  const { draft } = await req.json();
  if (!draft || typeof draft !== 'string' || !draft.trim()) {
    return NextResponse.json({ error: 'draft is required' }, { status: 400 });
  }

  try {
    const [profile, topPosts, bottomPosts] = await Promise.all([
      getVoiceProfile(),
      getTopPosts(5),
      getBottomPosts(3),
    ]);
    const system = analyzeDraftSystemPrompt(profile, topPosts, bottomPosts);
    const critique = await complete(system, `DRAFT:\n${draft.trim()}`, 1024);
    return NextResponse.json({ critique });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
