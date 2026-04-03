import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getPostsByCategory, getAllCategories } from '@/lib/posts';
import PageHeader from '@/components/PageHeader';
import PostCard from '@/components/PostCard';

interface Props {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((category) => ({
    category: category.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const category = resolvedParams.category;
  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);

  return {
    title: `${formattedCategory} Posts`,
    description: `Browse all posts in the ${formattedCategory} category from the Blackburn Foundation.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const resolvedParams = await params;
  const category = resolvedParams.category;
  const posts = getPostsByCategory(category);

  if (posts.length === 0) {
    notFound();
  }

  const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <>
      <PageHeader
        title={`Category: ${formattedCategory}`}
        description={`Browse all ${posts.length} post${posts.length !== 1 ? 's' : ''} in this category.`}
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
