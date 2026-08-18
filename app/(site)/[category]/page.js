import { notFound } from 'next/navigation';
import { Filter, SlidersHorizontal } from 'lucide-react';
import Section from '@/components/Section';
import Card from '@/components/Card';
import Reveal from '@/components/Reveal';
import { CATEGORIES, getCategoryBySlug, BUSINESS } from '@/lib/constants';
import { getProductsByCategorySlug } from '@/lib/data';

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }) {
  const cat = getCategoryBySlug(params.category);
  if (!cat) return {};
  return {
    title: `${cat.name} in Balasinor | ${BUSINESS.name}`,
    description: `${cat.description} Buy genuine ${cat.name} from ${BUSINESS.name} in Balasinor, Gujarat. Fast support & CCTV installation available.`,
    openGraph: {
      title: `${cat.name} — ${BUSINESS.name}`,
      description: cat.description,
    },
  };
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default async function CategoryPage({ params, searchParams }) {
  console.log('CategoryPage params:', params);
  const catMeta = getCategoryBySlug(params.category);
  if (!catMeta) {
    console.log('Category not found for slug:', params.category);
    notFound();
  }

  const sort = searchParams?.sort || 'newest';
  const brand = searchParams?.brand || '';
  const page = parseInt(searchParams?.page || '1', 10);

  const { products, brands } = await getProductsByCategorySlug(params.category, { sort, brand });
  const Icon = catMeta.icon;

  // Paginate products
  const itemsPerPage = 8;
  const totalProducts = products.length;
  const totalPages = Math.ceil(totalProducts / itemsPerPage);
  const currentPage = Math.min(Math.max(page, 1), totalPages || 1);
  const paginatedProducts = products.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <>
      {/* Hero banner */}
      <div className="relative overflow-hidden border-b border-border hero-bg grid-bg">
        <div className="container-shop py-10 sm:py-14">
          <Reveal>
            <div className="flex items-center gap-2 text-xs text-ink-500 mb-3">
              <a href="/" className="hover:text-circuit-500 transition-colors">Home</a>
              <span>/</span>
              <span className="text-ink-900 font-medium">{catMeta.name}</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-circuit-500 to-electric-500 shadow-glow">
                <Icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-ink-900 sm:text-3xl lg:text-4xl">
                  {catMeta.name}
                </h1>
                <p className="mt-1 text-sm text-ink-500 max-w-xl">{catMeta.description}</p>
              </div>
            </div>

            {/* Product count */}
            <div className="mt-4 flex items-center gap-2">
              <span className="chip-glow">
                {totalProducts} product{totalProducts !== 1 ? 's' : ''} found
              </span>
              {brand && (
                <span className="chip">
                  Brand: {brand}
                  <a href={`/${catMeta.slug}?sort=${sort}`} className="ml-1 text-circuit-500 hover:text-circuit-600">×</a>
                </span>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-16 z-30 border-b border-border bg-paper/95 backdrop-blur-md">
        <div className="container-shop py-3">
          <form className="flex flex-wrap items-center gap-2" method="get">
            <div className="flex items-center gap-1.5 text-xs font-medium text-ink-500 mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter:
            </div>

            {brands.length > 0 && (
              <select
                name="brand"
                defaultValue={brand}
                className="h-8 rounded-lg border border-border bg-paper px-3 text-xs font-medium text-ink-900 focus:border-circuit-500 focus:outline-none focus:ring-2 focus:ring-circuit-100 transition-all"
              >
                <option value="">All Brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            )}

            <select
              name="sort"
              defaultValue={sort}
              className="h-8 rounded-lg border border-border bg-paper px-3 text-xs font-medium text-ink-900 focus:border-circuit-500 focus:outline-none focus:ring-2 focus:ring-circuit-100 transition-all"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            <button
              type="submit"
              className="flex h-8 items-center gap-1.5 rounded-lg bg-circuit-500 px-3 text-xs font-semibold text-white shadow-glow transition-all hover:bg-circuit-600 hover:shadow-glow-lg"
            >
              <Filter className="h-3 w-3" />
              Apply
            </button>
          </form>
        </div>
      </div>

      <Section className="py-8 sm:py-10">
        {paginatedProducts.length > 0 ? (
          <div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-4">
              {paginatedProducts.map((product, i) => (
                <Reveal key={product._id} delay={Math.min(i * 0.04, 0.24)}>
                  <Card product={product} categorySlug={catMeta.slug} />
                </Reveal>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="mt-10 flex justify-center items-center gap-2 border-t border-border pt-6">
                {currentPage > 1 && (
                  <a
                    href={`/${catMeta.slug}?sort=${sort}&brand=${brand}&page=${currentPage - 1}`}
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
                    href={`/${catMeta.slug}?sort=${sort}&brand=${brand}&page=${currentPage + 1}`}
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
            <div className="flex flex-col items-center gap-5 rounded-3xl border border-dashed border-border bg-surface py-20 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-circuit-50">
                <Icon className="h-8 w-8 text-circuit-400" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-ink-900">
                  No products yet
                </p>
                <p className="mt-2 text-sm text-ink-500 max-w-sm">
                  {catMeta.name} products will appear here soon. Call us to ask directly —
                </p>
                <a
                  href={`tel:${BUSINESS.phones[0]}`}
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-circuit-500 px-4 py-2 text-sm font-semibold text-white shadow-glow hover:bg-circuit-600 transition-all"
                >
                  📞 {BUSINESS.phones[0]}
                </a>
              </div>
            </div>
          </Reveal>
        )}
      </Section>
    </>
  );
}
