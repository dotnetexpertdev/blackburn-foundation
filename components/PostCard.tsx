import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import type { Post } from '@/lib/posts';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="card group">
      {post.featuredImage && (
        <Link href={`/blog/${post.slug}`} className="block relative aspect-[16/10] overflow-hidden">
          <Image
            src={post.featuredImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </Link>
      )}
      <div className="p-6">
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {post.categories.map((category) => (
              <Link
                key={category}
                href={`/blog/category/${category.toLowerCase()}`}
                className="text-xs font-medium text-primary-600 bg-primary-50 px-2 py-1 rounded-full hover:bg-primary-100 transition-colors"
              >
                {category}
              </Link>
            ))}
          </div>
        )}
        <h3 className="text-xl font-bold mb-3 leading-tight">
          <Link
            href={`/blog/${post.slug}`}
            className="text-neutral-900 hover:text-primary-600 transition-colors"
          >
            {post.title}
          </Link>
        </h3>
        <p className="text-neutral-600 mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between text-sm text-neutral-500">
          <div className="flex items-center gap-3">
            {post.author && (
              <>
                <span className="font-medium text-neutral-700">{post.author}</span>
                <span>&middot;</span>
              </>
            )}
            <time dateTime={post.date}>
              {format(new Date(post.date), 'MMM d, yyyy')}
            </time>
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="text-primary-600 font-medium hover:text-primary-700 transition-colors"
          >
            Read more &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
