import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostsByTag, getAllTags } from '@/lib/posts';
import PageHeader from '@/components/PageHeader';
import PostCard from '@/components/PostCard';

interface Props {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  const tags = getAllTags();
  return tags.map((tag) => ({
    tag: tag.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const tag = resolvedParams.tag;

  return {
    title: `Posts Tagged: ${tag}`,
    description: `Browse all posts tagged with "${tag}" from the Blackburn Foundation.`,
  };
}

export default async function TagPage({ params }: Props) {
  const resolvedParams = await params;
  const tag = resolvedParams.tag;
  const posts = getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <PageHeader
        title={`Tag: #${tag}`}
        description={`Browse all ${posts.length} post${posts.length !== 1 ? 's' : ''} with this tag.`}
        breadcrumb={{ label: 'Blog', href: '/blog' }}
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
