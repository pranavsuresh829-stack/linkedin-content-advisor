import { randomUUID } from 'crypto';
import db from './db';
import type { NewPost, Post } from './types';

export function getAllPosts(): Post[] {
  return db.prepare('SELECT * FROM posts ORDER BY date_posted DESC').all() as Post[];
}

export function engagement(p: Post): number {
  return (p.reactions ?? 0) + (p.comments ?? 0) + (p.reposts ?? 0);
}

export function engagementRate(p: Post): number | null {
  if (!p.impressions) return null;
  return engagement(p) / p.impressions;
}

export function getTopPosts(limit = 5): Post[] {
  const posts = getAllPosts();
  return [...posts]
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
  const id = randomUUID();
  db.prepare(
    `INSERT INTO posts (id, content, date_posted, impressions, reactions, comments, reposts, source)
     VALUES (@id, @content, @date_posted, @impressions, @reactions, @comments, @reposts, @source)`
  ).run({ id, ...post });
  return db.prepare('SELECT * FROM posts WHERE id = ?').get(id) as Post;
}

export function insertPostsBulk(posts: NewPost[]): number {
  const insert = db.prepare(
    `INSERT INTO posts (id, content, date_posted, impressions, reactions, comments, reposts, source)
     VALUES (@id, @content, @date_posted, @impressions, @reactions, @comments, @reposts, @source)`
  );
  const insertMany = db.transaction((rows: NewPost[]) => {
    for (const row of rows) {
      insert.run({ id: randomUUID(), ...row });
    }
  });
  insertMany(posts);
  return posts.length;
}
