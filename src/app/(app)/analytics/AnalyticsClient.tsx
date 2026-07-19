'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Bar,
  BarChart,
} from 'recharts';
import ImportCsv from './ImportCsv';
import { fetchJson } from '@/lib/fetchJson';
import type { Post } from '@/lib/types';

function engagement(p: Post) {
  return (p.reactions ?? 0) + (p.comments ?? 0) + (p.reposts ?? 0);
}

function engagementRate(p: Post) {
  return p.impressions ? engagement(p) / p.impressions : null;
}

function weekKey(dateStr: string) {
  const d = new Date(dateStr);
  const onejan = new Date(d.getFullYear(), 0, 1);
  const week = Math.ceil(((d.getTime() - onejan.getTime()) / 86400000 + onejan.getDay() + 1) / 7);
  return `${d.getFullYear()}-W${String(week).padStart(2, '0')}`;
}

export default function AnalyticsClient() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function load() {
    setLoading(true);
    setError(null);
    fetchJson<Post[]>('/api/posts')
      .then(setPosts)
      .catch((e) => setError(e instanceof Error ? e.message : 'Failed to load posts'))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const timeSeries = useMemo(() => {
    return [...posts]
      .filter((p) => p.impressions !== null || p.reactions !== null)
      .sort((a, b) => a.date_posted.localeCompare(b.date_posted))
      .map((p) => ({
        date: p.date_posted,
        engagement: engagement(p),
        impressions: p.impressions ?? 0,
      }));
  }, [posts]);

  const topPosts = useMemo(() => {
    return [...posts]
      .filter((p) => p.impressions || p.reactions || p.comments || p.reposts)
      .sort((a, b) => {
        const ra = engagementRate(a);
        const rb = engagementRate(b);
        if (ra !== null && rb !== null) return rb - ra;
        return engagement(b) - engagement(a);
      })
      .slice(0, 8);
  }, [posts]);

  const cadence = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of posts) {
      const key = weekKey(p.date_posted);
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return [...counts.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([week, count]) => ({ week, count }));
  }, [posts]);

  return (
    <div className="space-y-8">
      <ImportCsv onImported={load} />

      {error && <p className="text-sm text-red-600">{error}</p>}

      {loading ? (
        <p className="text-sm text-twilight/50">Loading...</p>
      ) : posts.length === 0 ? (
        <p className="text-sm text-twilight/50">No posts yet. Import a CSV export, or save a draft from the Write tab.</p>
      ) : (
        <>
          <section>
            <h2 className="mb-3 font-display text-base font-medium text-twilight">Engagement over time</h2>
            {timeSeries.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={timeSeries}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#5B4B7A1A" />
                  <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#5B4B7A99' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#5B4B7A99' }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="engagement" stroke="#3E7C8A" strokeWidth={2} dot={false} name="Engagement" />
                  <Line type="monotone" dataKey="impressions" stroke="#F2A65A" strokeWidth={2} dot={false} name="Impressions" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-sm text-twilight/50">No posts with metrics yet.</p>
            )}
          </section>

          <section>
            <h2 className="mb-3 font-display text-base font-medium text-twilight">Posting cadence (per week)</h2>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={cadence}>
                <CartesianGrid strokeDasharray="3 3" stroke="#5B4B7A1A" />
                <XAxis dataKey="week" tick={{ fontSize: 10, fill: '#5B4B7A99' }} />
                <YAxis tick={{ fontSize: 11, fill: '#5B4B7A99' }} allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#5B4B7A" radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </section>

          <section>
            <h2 className="mb-3 font-display text-base font-medium text-twilight">Top posts by engagement rate</h2>
            <div className="overflow-x-auto rounded-md border border-shadow-blue/40 bg-white">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-shadow-blue/30 text-xs uppercase text-twilight/50">
                  <tr>
                    <th className="px-3 py-2">Date</th>
                    <th className="px-3 py-2">Post</th>
                    <th className="px-3 py-2">Impressions</th>
                    <th className="px-3 py-2">Engagement</th>
                    <th className="px-3 py-2">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {topPosts.map((p) => (
                    <tr key={p.id} className="border-b border-shadow-blue/15 last:border-0">
                      <td className="px-3 py-2 whitespace-nowrap text-twilight/70">{p.date_posted}</td>
                      <td className="max-w-xs truncate px-3 py-2 text-twilight">
                        {p.content ?? <span className="text-twilight/30">(no text stored)</span>}
                      </td>
                      <td className="px-3 py-2 text-twilight/70">{p.impressions ?? '—'}</td>
                      <td className="px-3 py-2 text-twilight/70">{engagement(p)}</td>
                      <td className="px-3 py-2 text-twilight/70">
                        {engagementRate(p) !== null ? `${(engagementRate(p)! * 100).toFixed(2)}%` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
