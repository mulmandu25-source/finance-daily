import Link from 'next/link';
import { getAllPosts } from '@/lib/posts';

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-semibold">Latest</h1>
        <p className="text-gray-600 mt-1">Daily curated finance news with summaries and commentary.</p>
      </section>

      <ul className="divide-y">
        {posts.map((post) => (
          <li key={post.slug} className="py-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-medium">
                  <Link href={`/posts/${post.slug}`} className="hover:underline">
                    {post.title}
                  </Link>
                </h2>
                {post.summary && <p className="text-gray-600 mt-1">{post.summary}</p>}
              </div>
              <div className="text-sm text-gray-500 whitespace-nowrap">{new Date(post.date).toLocaleDateString()}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

