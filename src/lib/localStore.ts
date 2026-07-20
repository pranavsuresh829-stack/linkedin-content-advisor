import type { NewPost, Post, VoiceProfile } from './types';
import { engagement, engagementRate } from './engagement';

export { engagement, engagementRate };

const VOICE_KEY = 'cairn:voice_profile';
const POSTS_KEY = 'cairn:posts';

const EMPTY_PROFILE: VoiceProfile = { sample_posts: [], style_notes: '', updated_at: null };

function isBrowser(): boolean {
  return typeof window !== 'undefined';
}

export function getVoiceProfile(): VoiceProfile {
  if (!isBrowser()) return EMPTY_PROFILE;
  const raw = localStorage.getItem(VOICE_KEY);
  if (!raw) return EMPTY_PROFILE;
  try {
    return JSON.parse(raw) as VoiceProfile;
  } catch {
    return EMPTY_PROFILE;
  }
}

export function saveVoiceProfile(profile: { sample_posts: string[]; style_notes: string }): VoiceProfile {
  const full: VoiceProfile = { ...profile, updated_at: new Date().toISOString() };
  localStorage.setItem(VOICE_KEY, JSON.stringify(full));
  return full;
}

export function getAllPosts(): Post[] {
  if (!isBrowser()) return [];
  const raw = localStorage.getItem(POSTS_KEY);
  if (!raw) return [];
  try {
    const posts = JSON.parse(raw) as Post[];
    return [...posts].sort((a, b) => b.date_posted.localeCompare(a.date_posted));
  } catch {
    return [];
  }
}

function setAllPosts(posts: Post[]): void {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

export function getTopPosts(limit = 5): Post[] {
  return [...getAllPosts()]
    .sort((a, b) => {
      const ra = engagementRate(a);
      const rb = engagementRate(b);
      if (ra !== null && rb !== null) return rb - ra;
      return engagement(b) - engagement(a);
    })
    .slice(0, limit);
}

export function getBottomPosts(limit = 5): Post[] {
  const posts = getAllPosts().filter((p) => p.impressions || p.reactions || p.comments || p.reposts);
  return [...posts]
    .sort((a, b) => {
      const ra = engagementRate(a);
      const rb = engagementRate(b);
      if (ra !== null && rb !== null) return ra - rb;
      return engagement(a) - engagement(b);
    })
    .slice(0, limit);
}

export function insertPost(post: NewPost): Post {
  const newPost: Post = {
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    ...post,
  };
  setAllPosts([newPost, ...getAllPosts()]);
  return newPost;
}

export function insertPostsBulk(posts: NewPost[]): number {
  if (posts.length === 0) return 0;
  const newOnes: Post[] = posts.map((p) => ({
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
    ...p,
  }));
  setAllPosts([...newOnes, ...getAllPosts()]);
  return newOnes.length;
}

export function exportData(): string {
  return JSON.stringify({ voice_profile: getVoiceProfile(), posts: getAllPosts() }, null, 2);
}

export function importData(json: string): void {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Not a valid Cairn backup file');
  }
  if (parsed.voice_profile) {
    localStorage.setItem(VOICE_KEY, JSON.stringify(parsed.voice_profile));
  }
  if (Array.isArray(parsed.posts)) {
    localStorage.setItem(POSTS_KEY, JSON.stringify(parsed.posts));
  }
}
