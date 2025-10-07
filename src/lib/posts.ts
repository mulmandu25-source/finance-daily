import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO string
  summary?: string;
  externalUrl?: string;
  tags?: string[];
};

export type Post = PostMeta & { content: string };

const postsDir = path.join(process.cwd(), 'src', 'content', 'posts');

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs
    .readdirSync(postsDir)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((file) => file.replace(/\.(md|mdx)$/i, ''));
}

export function getPostBySlug(slug: string): Post | null {
  const mdxPath = path.join(postsDir, `${slug}.mdx`);
  const mdPath = path.join(postsDir, `${slug}.md`);
  const targetPath = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!targetPath) return null;

  const raw = fs.readFileSync(targetPath, 'utf8');
  const { data, content } = matter(raw);

  const meta: PostMeta = {
    slug,
    title: String(data.title || slug),
    date: new Date(String(data.date || Date.now())).toISOString(),
    summary: data.summary ? String(data.summary) : undefined,
    externalUrl: data.externalUrl ? String(data.externalUrl) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : undefined
  };

  return { ...meta, content };
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is Post => Boolean(p))
    .map(({ content, ...meta }) => meta)
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

