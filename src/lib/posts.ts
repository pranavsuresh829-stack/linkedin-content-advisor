import { randomUUID } from 'crypto';
import type { Row } from '@libsql/client';
import { getDb } from './db';
import type { NewPost, Post } from './types';

function rowToPost(row: Row): Post {
  return {
    id: row.id as string,
    content: row.content as string | null,
    date_posted: row.date_posted as string,
    impressions: row.impressions as number | null,
    reactions: row.reactions as number | null,
    comments: row.comments as number | null,
    reposts: row.reposts as number | null,
    source: row.source as 'imported' | 'drafted',
    created_at: row.created_at as string,
  };
}

export async function getAllPosts(): Promise<Post[]> {
  const db = await getDb();
  const result = await db.execute('SELECT * FROM posts ORDER BY date_posted DESC');
  return result.rows.map(rowToPost);
}

export function engagement(p: Post): number {
  return (p.reactions ?? 0) + (p.comments ?? 0) + (p.reposts ?? 0);
}

export function engagementRate(p: Post): number | null {
  if (!p.impressions) return null;
  return engagement(p) / p.impressions;
}

export async function getTopPosts(limit = 5): Promise<Post[]> {
  const posts = await getAllPosts();
  return [...posts]
    .sort((a, b) => {
      const ra = engagementRate(a);
      const rb = engagementRate(b);
      if (ra !== null && rb !== null) return rb - ra;
      return engagement(b) - engagement(a);
    })
    .slice(0, limit);
}

export async function getBottomPosts(limit = 5): Promise<Post[]> {
  const posts = (await getAllPosts()).filter((p) => p.impressions || p.reactions || p.comments || p.reposts);
  return [...posts]
    .sort((a, b) => {
      const ra = engagementRate(a);
      const rb = engagementRate(b);
      if (ra !== null && rb !== null) return ra - rb;
      return engagement(a) - engagement(b);
    })
    .slice(0, limit);
}

export async function insertPost(post: NewPost): Promise<Post> {
  const db = await getDb();
  const id = randomUUID();
  await db.execute({
    sql: `INSERT INTO posts (id, content, date_posted, impressions, reactions, comments, reposts, source)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [id, post.content, post.date_posted, post.impressions, post.reactions, post.comments, post.reposts, post.source],
  });
  const result = await db.execute({ sql: 'SELECT * FROM posts WHERE id = ?', args: [id] });
  return rowToPost(result.rows[0]);
}

export async function insertPostsBulk(posts: NewPost[]): Promise<number> {
  if (posts.length === 0) return 0;
  const db = await getDb();
  const statements = posts.map((post) => ({
    sql: `INSERT INTO posts (id, content, date_posted, impressions, reactions, comments, reposts, source)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      randomUUID(),
      post.content,
      post.date_posted,
      post.impressions,
      post.reactions,
      post.comments,
      post.reposts,
      post.source,
    ],
  }));
  await db.batch(statements, 'write');
  return posts.length;
}
