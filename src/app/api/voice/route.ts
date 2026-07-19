import { NextRequest, NextResponse } from 'next/server';
import { getVoiceProfile, saveVoiceProfile } from '@/lib/voice';

export async function GET() {
  return NextResponse.json(await getVoiceProfile());
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const sample_posts: string[] = Array.isArray(body.sample_posts) ? body.sample_posts.filter(Boolean) : [];
  const style_notes: string = typeof body.style_notes === 'string' ? body.style_notes : '';
  const profile = await saveVoiceProfile({ sample_posts, style_notes });
  return NextResponse.json(profile);
}
