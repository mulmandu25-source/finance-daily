import { NextResponse } from 'next/server';
import { getAllPosts, getPostBySlug } from '@/lib/posts';

export const dynamic = 'force-static';

export async function GET() {
  const site = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const posts = getAllPosts().slice(0, 50);

  const items = posts
    .map((meta) => {
      const post = getPostBySlug(meta.slug);
      if (!post) return '';
      const link = `${site}/posts/${post.slug}`;
      return `\n    <item>\n      <title><![CDATA[${post.title}]]></title>\n      <link>${link}</link>\n      <guid>${link}</guid>\n      <pubDate>${new Date(post.date).toUTCString()}</pubDate>\n      <description><![CDATA[${post.summary || ''}]]></description>\n    </item>`;
    })
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>\n<rss version="2.0">\n  <channel>\n    <title>Finance Daily</title>\n    <link>${site}</link>\n    <description>Daily curated finance news with summaries and commentary.</description>${items}\n  </channel>\n</rss>`;

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

