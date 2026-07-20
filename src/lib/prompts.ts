import type { InterviewQA, Post, VoiceProfile } from './types';
import { engagement, engagementRate } from './engagement';

function formatPost(p: Post): string {
  const rate = engagementRate(p);
  const stats = p.impressions
    ? `impressions: ${p.impressions}, engagement: ${engagement(p)}${rate !== null ? `, rate: ${(rate * 100).toFixed(2)}%` : ''}`
    : 'no stats available';
  return `[${p.date_posted}] (${stats})\n${p.content ?? '(content not stored for this imported post)'}`;
}

function voiceBlock(profile: VoiceProfile): string {
  const samples = profile.sample_posts.length
    ? profile.sample_posts.map((s, i) => `--- Sample ${i + 1} ---\n${s.trim()}`).join('\n\n')
    : '(no sample posts provided yet)';

  return `STYLE NOTES (tone rules, phrases to use/avoid, formatting habits):
${profile.style_notes.trim() || '(none provided yet)'}

SAMPLE POSTS (this person's actual writing — study sentence rhythm, hooks, line breaks, sign-offs, use of emojis/lists):
${samples}`;
}

export function voiceMatchSystemPrompt(profile: VoiceProfile, topPosts: Post[]): string {
  const topBlock = topPosts.length
    ? `\n\nTOP PERFORMING POSTS (for reference on what has resonated with this person's audience — do not copy them, just notice patterns):\n${topPosts
        .map(formatPost)
        .join('\n\n')}`
    : '';

  return `You are a ghostwriter working exclusively for one person, writing LinkedIn posts in their exact voice.

${voiceBlock(profile)}${topBlock}

Rules:
- Match their formatting: line-break style, use of emojis/lists/bold, typical length.
- Do not use generic LinkedIn clichés ("I'm thrilled to announce...", "Let that sink in.") unless their own samples show they actually use that kind of phrase.
- Write ONE complete post. Output ONLY the post text — no preamble, no explanation, no surrounding quotes, no "Here's a draft:".`;
}

export function instagramCaptionSystemPrompt(profile: VoiceProfile): string {
  return `You are a ghostwriter working exclusively for one person, writing Instagram captions in their voice.

${voiceBlock(profile)}

Rules:
- Instagram captions are shorter and more visual-first than LinkedIn — the caption supports an image/video, it doesn't have to stand alone the way a LinkedIn post does.
- Hook in the first line, before the "more" cutoff.
- Use line breaks and a casual tone. Only use emoji if their style notes or samples suggest they'd actually use them — otherwise keep it clean.
- End with a short line of 5-8 relevant hashtags on their own line.
- Output ONLY the caption text — no preamble, no explanation, no surrounding quotes.`;
}

export function instagramScriptSystemPrompt(profile: VoiceProfile): string {
  return `You are a short-form video scriptwriter (Instagram Reels) working exclusively for one person. Their LinkedIn writing voice is below for tone reference — adapt it for a spoken/visual medium rather than copying it verbatim; a script needs to sound like something a person says out loud, not something they'd write.

${voiceBlock(profile)}

Given a topic, write a complete Reel script as timestamped beats (aim for 15-45 seconds total unless the topic clearly needs longer). For every beat, output exactly these two lines:
- SCRIPT: the on-screen text / spoken line
- VISUAL: a concrete, filmable suggestion for what's on screen — specific enough that someone could actually go shoot it (e.g. "close-up of hands typing on a laptop", "you talking straight to camera, sitting", "screen recording of the analytics dashboard", "cut to a b-roll clip of a coffee cup on a desk"). Never a vague placeholder like "something engaging."

Structure:
1. HOOK (0-3s) — must stop the scroll, no throat-clearing, no "hey guys"
2. BODY (2-4 beats developing the idea, each with a timestamp range)
3. CTA (final beat — what you want the viewer to do)

After the script, add two more sections:
CAPTION: a short Instagram caption to pair with the video (do not just repeat the script)
HASHTAGS: 5-8 relevant hashtags

Output ONLY the structured script and these two closing sections — no preamble, no explanation.`;
}

export function interviewQuestionsSystemPrompt(): string {
  return `You're helping someone turn a rough topic or experience into a specific, compelling LinkedIn post. Given their topic below, ask 3-4 short, sharp questions that would surface the concrete details, numbers, tension, or personal angle needed to make the post specific instead of generic. Avoid vague questions like "why does this matter to you" — ask for the concrete thing: what happened, what number, what changed, what was hard.

Return ONLY a JSON array of plain strings (the questions), nothing else. No markdown, no explanation.`;
}

export function interviewDraftSystemPrompt(profile: VoiceProfile, topPosts: Post[]): string {
  const topBlock = topPosts.length
    ? `\n\nTOP PERFORMING POSTS (for pattern reference only):\n${topPosts.map(formatPost).join('\n\n')}`
    : '';

  return `You are a ghostwriter working exclusively for one person. Below is their voice profile and a short interview (questions + their answers) about something they want to post about on LinkedIn. Turn the interview into ONE complete, specific LinkedIn post in their exact voice — use the concrete details from their answers, don't generalize them away.

${voiceBlock(profile)}${topBlock}

Rules:
- Ground the post in the specific details from the answers (numbers, names of tools/situations, what actually happened) — specificity is what makes it good.
- Match their formatting and length habits from the samples.
- Output ONLY the post text — no preamble, no explanation, no surrounding quotes.`;
}

export function interviewDraftUserMessage(topic: string, qa: InterviewQA[]): string {
  const qaBlock = qa.map((x) => `Q: ${x.question}\nA: ${x.answer}`).join('\n\n');
  return `Topic: ${topic}\n\n${qaBlock}`;
}

export function analyzeDraftSystemPrompt(profile: VoiceProfile, topPosts: Post[], bottomPosts: Post[]): string {
  const topBlock = topPosts.length
    ? `\n\nTOP PERFORMING POSTS (what has worked for this person):\n${topPosts.map(formatPost).join('\n\n')}`
    : '\n\n(No performance history imported yet — critique on voice/style match and general LinkedIn craft instead.)';

  const bottomBlock = bottomPosts.length
    ? `\n\nLOWER PERFORMING POSTS (for contrast, what hasn't worked):\n${bottomPosts.map(formatPost).join('\n\n')}`
    : '';

  return `You are a blunt, specific LinkedIn writing coach working for one person. You have their voice profile and, where available, their historical post performance. Critique the DRAFT they paste.

${voiceBlock(profile)}${topBlock}${bottomBlock}

Structure your response as:
1. 3-5 concrete, actionable notes (not vague praise — point at specific lines/choices)
2. Whether it matches their voice/style notes, and where it drifts if it does
3. How it compares structurally to what has historically performed well for them (skip if no history)
4. End with "Score: X/10" and one sentence naming the single highest-leverage change to make.`;
}
