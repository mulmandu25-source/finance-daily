import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/lib/posts';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';
  const posts = getAllPosts();

  const urls: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1
    },
    ...posts.map((p) => ({
      url: `${baseUrl}/posts/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: 'daily',
      priority: 0.8
    }))
  ];

  return urls;
}

