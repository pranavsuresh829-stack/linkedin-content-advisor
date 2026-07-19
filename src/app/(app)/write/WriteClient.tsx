'use client';

import { useState } from 'react';
import clsx from 'clsx';
import VoiceMatchTab from './VoiceMatchTab';
import InterviewTab from './InterviewTab';
import AnalyzeTab from './AnalyzeTab';

const tabs = [
  { id: 'voice', label: 'Write in my voice' },
  { id: 'interview', label: 'Interview me' },
  { id: 'analyze', label: 'Analyze a draft' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function WriteClient() {
  const [active, setActive] = useState<TabId>('voice');

  return (
    <div>
      <div className="mb-6 flex gap-1 border-b border-shadow-blue/30">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={clsx(
              'border-b-2 px-3 py-2 text-sm font-medium transition-colors',
              active === tab.id
                ? 'border-lake text-twilight'
                : 'border-transparent text-twilight/45 hover:text-twilight'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {active === 'voice' && <VoiceMatchTab />}
      {active === 'interview' && <InterviewTab />}
      {active === 'analyze' && <AnalyzeTab />}
    </div>
  );
}
