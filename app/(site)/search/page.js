import { Search } from 'lucide-react';
import Section from '@/components/Section';
import Card from '@/components/Card';
import Reveal from '@/components/Reveal';
import { searchAllProductsPublic } from '@/lib/data';
import { BUSINESS } from '@/lib/constants';

export async function generateMetadata({ searchParams }) {
  const query = searchParams?.q || '';
  return {
    title: query ? `Search results for "${query}" | ${BUSINESS.name}` : `Search Products | ${BUSINESS.name}`,
    description: `Search our premium collection of Laptops, Printers, CCTV Cameras, and Trolley Speakers in Balasinor, Gujarat.`,
  };
}

export default async function SearchPage({ searchParams }) {
  const queryText = searchParams?.q || '';
  const page = parseInt(searchParams?.page || '1', 10);

  const matchedProducts = await searchAllProductsPublic(queryText);

  // Pagination parameters
  const itemsPerPage = 8;
  const totalProducts = matchedProducts.length;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const currentPage = Math.min(Math.max(page, 1), totalPages || 1);
  const paginatedProducts = matchedProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      {/* Header section with Search bar */}
      <div className="relative overflow-hidden border-b border-border hero-bg grid-bg">
        <div className="container-shop py-12 sm:py-16 text-center">
          <Reveal>
            <h1 className="font-display text-3xl font-extrabold text-ink-900 sm:text-4xl">
              Search Products
            </h1>
            <p className="mt-2 text-sm text-ink-500 max-w-md mx-auto">
              Find any laptop, printer, specifications, brand, price, or description instantly.
            </p>

            {/* Search Form */}
            <form action="/search" method="get" className="mt-6 max-w-md mx-auto relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-400" />
              <input
                type="text"
                name="q"
                defaultValue={queryText}
                placeholder="Search by name, specs, price, description..."
                className="w-full rounded-2xl border border-border bg-paper pl-12 pr-28 py-3.5 text-sm font-medium text-ink-900 placeholder-ink-400 focus:border-circuit-500 focus:outline-none focus:ring-4 focus:ring-circuit-500/10 shadow-sm transition-all"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-xl bg-circuit-500 px-5 py-2 text-xs font-semibold text-white shadow-glow hover:bg-circuit-600 transition-all"
              >
                Search
              </button>
            </form>

            {queryText && (
              <p className="mt-4 text-xs font-medium text-ink-500">
                Found <span className="chip-glow text-circuit-600">{totalProducts}</span> product{totalProducts !== 1 ? 's' : ''} matching &ldquo;{queryText}&rdquo;
              </p>
            )}
          </Reveal>
        </div>
      </div>

      <Section className="py-10">
        {paginatedProducts.length > 0 ? (
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-4">
              {paginatedProducts.map((product, i) => (
                <Reveal key={product._id} delay={Math.min(i * 0.04, 0.24)}>
                  <Card product={product} categorySlug={product.category?.slug || 'products'} />
                </Reveal>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center items-center gap-2 border-t border-border pt-6">
                {currentPage > 1 && (
                  <a
                    href={`/search?q=${encodeURIComponent(queryText)}&page=${currentPage - 1}`}
                    className="btn-outline px-3.5 py-1.5 text-xs bg-paper font-semibold hover:border-circuit-400 hover:text-circuit-600 transition-colors"
                  >
                    &larr; Previous
                  </a>
                )}
                <span className="text-xs font-semibold px-4 text-ink-600">
                  Page {currentPage} of {totalPages}
                </span>
                {currentPage < totalPages && (
                  <a
                    href={`/search?q=${encodeURIComponent(queryText)}&page=${currentPage + 1}`}
                    className="btn-outline px-3.5 py-1.5 text-xs bg-paper font-semibold hover:border-circuit-400 hover:text-circuit-600 transition-colors"
                  >
                    Next &rarr;
                  </a>
                )}
              </div>
            )}
          </div>
        ) : (
          <Reveal>
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-surface py-20 text-center max-w-xl mx-auto">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-circuit-50">
                <Search className="h-8 w-8 text-circuit-400" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-900">
                  {queryText ? 'No search results found' : 'Type to search'}
                </p>
                <p className="mt-2 text-sm text-ink-500">
                  {queryText 
                    ? `We couldn't find any products matching "${queryText}". Try using different terms, specs or brand names.`
                    : 'Search our stock database for laptops, printers, specifications, prices, brands or descriptions.'}
                </p>
              </div>
            </div>
          </Reveal>
        )}
      </Section>
    </>
  );
}
