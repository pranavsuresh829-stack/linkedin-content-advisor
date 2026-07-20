import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { instagramCaptionSystemPrompt, instagramScriptSystemPrompt } from '@/lib/prompts';
import type { VoiceProfile } from '@/lib/types';

export async function POST(req: NextRequest) {
  const { mode, topic, voiceProfile } = await req.json();
  if (!topic || typeof topic !== 'string' || !topic.trim()) {
    return NextResponse.json({ error: 'topic is required' }, { status: 400 });
  }
  if (mode !== 'caption' && mode !== 'script') {
    return NextResponse.json({ error: 'mode must be "caption" or "script"' }, { status: 400 });
  }

  const profile: VoiceProfile = voiceProfile ?? { sample_posts: [], style_notes: '', updated_at: null };

  try {
    const system = mode === 'caption' ? instagramCaptionSystemPrompt(profile) : instagramScriptSystemPrompt(profile);
    const maxTokens = mode === 'caption' ? 512 : 1400;
    const result = await complete(system, `Topic: ${topic.trim()}`, maxTokens);
    return NextResponse.json({ result });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Generation failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
