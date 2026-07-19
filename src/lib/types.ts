export interface Post {
  id: string;
  content: string | null;
  date_posted: string; // ISO date, e.g. 2026-07-19
  impressions: number | null;
  reactions: number | null;
  comments: number | null;
  reposts: number | null;
  source: 'imported' | 'drafted';
  created_at: string;
}

export type NewPost = Omit<Post, 'id' | 'created_at'>;

export interface VoiceProfile {
  sample_posts: string[];
  style_notes: string;
  updated_at: string | null;
}

export interface InterviewQA {
  question: string;
  answer: string;
}
