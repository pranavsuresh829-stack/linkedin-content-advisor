import { NextRequest, NextResponse } from 'next/server';
import { getVoiceProfile, saveVoiceProfile } from '@/lib/voice';

export async function GET() {
  try {
    return NextResponse.json(await getVoiceProfile());
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to load voice profile';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const sample_posts: string[] = Array.isArray(body.sample_posts) ? body.sample_posts.filter(Boolean) : [];
  const style_notes: string = typeof body.style_notes === 'string' ? body.style_notes : '';
  try {
    const profile = await saveVoiceProfile({ sample_posts, style_notes });
    return NextResponse.json(profile);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to save voice profile';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
