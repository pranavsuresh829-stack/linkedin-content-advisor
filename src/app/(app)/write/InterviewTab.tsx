'use client';

import { useState } from 'react';
import DraftOutput from '@/components/DraftOutput';
import { fetchJson } from '@/lib/fetchJson';
import { getTopPosts, getVoiceProfile } from '@/lib/localStore';

type Stage = 'topic' | 'questions' | 'draft';

export default function InterviewTab() {
  const [stage, setStage] = useState<Stage>('topic');
  const [topic, setTopic] = useState('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function askQuestions() {
    if (!topic.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ questions: string[] }>('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ step: 'questions', topic }),
      });
      setQuestions(data.questions);
      setAnswers(new Array(data.questions.length).fill(''));
      setStage('questions');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  async function writeDraft() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchJson<{ draft: string }>('/api/interview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          step: 'draft',
          topic,
          answers: questions.map((q, i) => ({ question: q, answer: answers[i] })),
          voiceProfile: getVoiceProfile(),
          topPosts: getTopPosts(5),
        }),
      });
      setDraft(data.draft);
      setStage('draft');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setStage('topic');
    setTopic('');
    setQuestions([]);
    setAnswers([]);
    setDraft('');
    setError(null);
  }

  return (
    <div className="space-y-4">
      {stage === 'topic' && (
        <>
          <div>
            <label className="mb-1 block text-sm font-medium text-twilight/80">What do you want to post about?</label>
            <textarea
              className="h-24 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
              placeholder="e.g. a project that shipped late and what I'd do differently"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            />
          </div>
          <button
            onClick={askQuestions}
            disabled={loading || !topic.trim()}
            className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? 'Thinking...' : 'Start interview'}
          </button>
        </>
      )}

      {stage === 'questions' && (
        <>
          <div className="space-y-4">
            {questions.map((q, i) => (
              <div key={i}>
                <label className="mb-1 block text-sm font-medium text-twilight/80">{q}</label>
                <textarea
                  className="h-20 w-full resize-y rounded-md border border-shadow-blue/40 bg-white p-3 text-sm text-twilight outline-none focus:border-lake"
                  value={answers[i]}
                  onChange={(e) => setAnswers((prev) => prev.map((a, j) => (j === i ? e.target.value : a)))}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={writeDraft}
              disabled={loading || answers.some((a) => !a.trim())}
              className="rounded-md bg-twilight px-4 py-2 text-sm font-medium text-glacier transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? 'Writing...' : 'Write the post'}
            </button>
            <button onClick={reset} className="rounded-md border border-shadow-blue/40 px-4 py-2 text-sm text-twilight hover:bg-twilight/5">
              Start over
            </button>
          </div>
        </>
      )}

      {stage === 'draft' && (
        <>
          <DraftOutput draft={draft} onChange={setDraft} />
          <button onClick={reset} className="rounded-md border border-shadow-blue/40 px-4 py-2 text-sm text-twilight hover:bg-twilight/5">
            Start a new interview
          </button>
        </>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
