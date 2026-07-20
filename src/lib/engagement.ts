import type { Post } from './types';

export function engagement(p: Post): number {
  return (p.reactions ?? 0) + (p.comments ?? 0) + (p.reposts ?? 0);
}

export function engagementRate(p: Post): number | null {
  if (!p.impressions) return null;
  return engagement(p) / p.impressions;
}
