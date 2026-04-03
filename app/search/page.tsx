import type { Metadata } from 'next';
import { searchPosts } from '@/lib/posts';
import PageHeader from '@/components/PageHeader';
import PostCard from '@/components/PostCard';
import SearchForm from '@/components/SearchForm';

interface Props {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const query = params.q;

  return {
    title: query ? `Search Results for: ${query}` : 'Search',
    description: 'Search the Blackburn Foundation website for posts, news, and updates.',
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const params = await searchParams;
  const query = params.q || '';
  const results = query ? searchPosts(query) : [];

  return (
    <>
      <PageHeader
        title={query ? `Search Results for: "${query}"` : 'Search'}
        description={
          query
            ? `Found ${results.length} result${results.length !== 1 ? 's' : ''}`
            : 'Search our website for posts, news, and updates.'
        }
      />

      <section className="section-padding">
        <div className="container-wide">
          <div className="max-w-2xl mx-auto mb-12">
            <SearchForm placeholder="Search posts..." className="w-full" />
          </div>

          {query ? (
            results.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {results.map((post) => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <svg
                  className="w-16 h-16 text-neutral-300 mx-auto mb-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <h2 className="text-2xl font-bold mb-4">Nothing Found</h2>
                <p className="text-neutral-600 max-w-md mx-auto mb-8">
                  Sorry, but nothing matched your search terms. Please try again with some different keywords.
                </p>
              </div>
            )
          ) : (
            <div className="text-center py-16">
              <svg
                className="w-16 h-16 text-neutral-300 mx-auto mb-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <h2 className="text-2xl font-bold mb-4">Start Searching</h2>
              <p className="text-neutral-600 max-w-md mx-auto">
                Enter a search term above to find posts, news, and updates from the Blackburn Foundation.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
