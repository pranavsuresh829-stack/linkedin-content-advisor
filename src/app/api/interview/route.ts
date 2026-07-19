import { NextRequest, NextResponse } from 'next/server';
import { complete } from '@/lib/claude';
import { getVoiceProfile } from '@/lib/voice';
import { getTopPosts } from '@/lib/posts';
import {
  interviewDraftSystemPrompt,
  interviewDraftUserMessage,
  interviewQuestionsSystemPrompt,
} from '@/lib/prompts';
import type { InterviewQA } from '@/lib/types';

export async function POST(req: NextRequest) {
  const body = await req.json();

  if (body.step === 'questions') {
    const { topic } = body;
    if (!topic || typeof topic !== 'string' || !topic.trim()) {
      return NextResponse.json({ error: 'topic is required' }, { status: 400 });
    }
    try {
      const raw = await complete(interviewQuestionsSystemPrompt(), `Topic: ${topic.trim()}`, 512);
      const questions = parseQuestions(raw);
      return NextResponse.json({ questions });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate questions';
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }

  if (body.step === 'draft') {
    const { topic, answers } = body as { topic: string; answers: InterviewQA[] };
    if (!topic || !Array.isArray(answers) || answers.length === 0) {
      return NextResponse.json({ error: 'topic and answers are required' }, { status: 400 });
    }
    try {
      const [profile, topPosts] = await Promise.all([getVoiceProfile(), getTopPosts(5)]);
      const system = interviewDraftSystemPrompt(profile, topPosts);
      const draft = await complete(system, interviewDraftUserMessage(topic, answers), 1024);
      return NextResponse.json({ draft });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to generate draft';
      return NextResponse.json({ error: message }, { status: 500 });
    }
  }

  return NextResponse.json({ error: 'unknown step' }, { status: 400 });
}

function parseQuestions(raw: string): string[] {
  const cleaned = raw.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed.filter((q) => typeof q === 'string');
  } catch {
    // fall through to line-based fallback below
  }
  return cleaned
    .split('\n')
    .map((line) => line.replace(/^[-*\d.\s]+/, '').trim())
    .filter(Boolean);
}
