import Link from 'next/link';
import SearchForm from '@/components/SearchForm';

export default function NotFound() {
  return (
    <section className="section-padding">
      <div className="container-narrow text-center">
        <div className="mb-8">
          <span className="text-8xl md:text-9xl font-bold text-primary-100">404</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Oops! That page can&apos;t be found.
        </h1>
        <p className="text-lg text-neutral-600 mb-8 max-w-md mx-auto">
          It looks like nothing was found at this location. Maybe try one of the links below or a search?
        </p>

        <div className="max-w-md mx-auto mb-12">
          <SearchForm placeholder="Search our site..." />
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <Link
            href="/"
            className="bg-neutral-50 hover:bg-neutral-100 rounded-xl p-6 transition-colors"
          >
            <svg className="w-8 h-8 text-primary-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="font-medium">Home</span>
          </Link>
          <Link
            href="/about"
            className="bg-neutral-50 hover:bg-neutral-100 rounded-xl p-6 transition-colors"
          >
            <svg className="w-8 h-8 text-primary-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">About Us</span>
          </Link>
          <Link
            href="/blog"
            className="bg-neutral-50 hover:bg-neutral-100 rounded-xl p-6 transition-colors"
          >
            <svg className="w-8 h-8 text-primary-600 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <span className="font-medium">Blog</span>
          </Link>
        </div>

        <div className="mt-12">
          <Link href="/contact" className="btn-primary">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
