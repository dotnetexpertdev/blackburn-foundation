import type { Metadata } from 'next';
import { getAllPosts, getAllCategories } from '@/lib/posts';
import PageHeader from '@/components/PageHeader';
import PostCard from '@/components/PostCard';
import SearchForm from '@/components/SearchForm';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Stay updated with the latest news, stories, and updates from the Blackburn Foundation.',
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <>
      <PageHeader
        title="Blog"
        description="Stay updated with the latest news, stories, and updates from our foundation."
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="grid lg:grid-cols-4 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-3">
              {posts.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-8">
                  {posts.map((post) => (
                    <PostCard key={post.slug} post={post} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <h2 className="text-2xl font-bold mb-4">No Posts Found</h2>
                  <p className="text-neutral-600">
                    Check back soon for updates and news from the foundation.
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-8">
                {/* Search */}
                <div className="bg-neutral-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold mb-4">Search</h3>
                  <SearchForm placeholder="Search posts..." />
                </div>

                {/* Categories */}
                {categories.length > 0 && (
                  <div className="bg-neutral-50 rounded-xl p-6">
                    <h3 className="text-lg font-bold mb-4">Categories</h3>
                    <ul className="space-y-2">
                      {categories.map((category) => (
                        <li key={category}>
                          <Link
                            href={`/blog/category/${category.toLowerCase()}`}
                            className="text-neutral-600 hover:text-primary-600 transition-colors"
                          >
                            {category}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Newsletter */}
                <div className="bg-primary-50 rounded-xl p-6">
                  <h3 className="text-lg font-bold mb-2">Stay Updated</h3>
                  <p className="text-neutral-600 text-sm mb-4">
                    Subscribe to our newsletter for the latest updates.
                  </p>
                  <form className="space-y-3">
                    <input
                      type="email"
                      placeholder="Your email"
                      className="w-full px-4 py-2 rounded-lg border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                    <button type="submit" className="btn-primary w-full text-sm py-2">
                      Subscribe
                    </button>
                  </form>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
