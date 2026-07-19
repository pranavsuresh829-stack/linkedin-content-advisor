import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { getVoiceProfile } from '@/lib/voice';
import { getTopPosts } from '@/lib/posts';
import { voiceMatchSystemPrompt } from '@/lib/prompts';

export async function POST(req: NextRequest) {
  const { topic } = await req.json();
  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    return NextResponse.json({ error: 'topic is required' }, { status: 400 });
  }

  try {
    const [profile, topPosts] = await Promise.all([getVoiceProfile(), getTopPosts(5)]);
    const system = voiceMatchSystemPrompt(profile, topPosts);
    const draft = await complete(system, `Write a LinkedIn post about: ${topic.trim()}`, 1024);
    return NextResponse.json({ draft });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Generation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
