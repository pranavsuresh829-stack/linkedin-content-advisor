'use client';

import { useState } from 'react';
import clsx from 'clsx';
import CaptionsTab from './CaptionsTab';
import ScriptTab from './ScriptTab';

const tabs = [
  { id: 'caption', label: 'Captions' },
  { id: 'script', label: 'Video script' },
] as const;

type TabId = (typeof tabs)[number]['id'];

export default function InstagramClient() {
  const [active, setActive] = useState<TabId>('caption');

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

      {active === 'caption' && <CaptionsTab />}
      {active === 'script' && <ScriptTab />}
    </div>
  );
}
