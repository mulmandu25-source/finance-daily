import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPostSlugs, getPostBySlug } from '@/lib/posts';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export default function PostPage({ params }: Params) {
  const post = getPostBySlug(params.slug);
  if (!post) return notFound();

  const { title, date, externalUrl, content } = post;

  return (
    <article className="prose prose-zinc max-w-none">
      <header className="mb-6">
        <h1 className="mb-2">{title}</h1>
        <div className="text-sm text-gray-500">{new Date(date).toLocaleDateString()}</div>
        {externalUrl && (
          <div className="mt-4">
            <a
              href={externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-gray-50"
            >
              Read original ↗
            </a>
          </div>
        )}
      </header>
      <MDXRemote source={content} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />
      <div className="mt-8">
        <Link href="/" className="text-sm text-gray-600 hover:underline">
          ← Back to home
        </Link>
      </div>
    </article>
  );
}

