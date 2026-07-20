import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { voiceMatchSystemPrompt } from '@/lib/prompts';
import type { Post, VoiceProfile } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { topic, voiceProfile, topPosts } = await req.json();
  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    return NextResponse.json({ error: 'topic is required' }, { status: 400 });
  }

  const profile: VoiceProfile = voiceProfile ?? { sample_posts: [], style_notes: '', updated_at: null };
  const posts: Post[] = Array.isArray(topPosts) ? topPosts : [];

  try {
    const system = voiceMatchSystemPrompt(profile, posts);
    const draft = await complete(system, `Write a LinkedIn post about: ${topic.trim()}`, 1024);
    return NextResponse.json({ draft });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Generation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
