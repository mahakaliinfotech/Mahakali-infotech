import { notFound } from 'next/navigation';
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
    title: cat.name,
    description: `${cat.description} Buy ${cat.name} from ${BUSINESS.name} in Balasinor, Gujarat.`,
  };
}

const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default async function CategoryPage({ params, searchParams }) {
  const catMeta = getCategoryBySlug(params.category);
  if (!catMeta) notFound();

  const sort = searchParams?.sort || 'newest';
  const brand = searchParams?.brand || '';

  const { products, brands } = await getProductsByCategorySlug(params.category, { sort, brand });
  const Icon = catMeta.icon;

  return (
    <Section className="pt-12">
      <Reveal>
        <div className="flex items-center gap-3">
          <Icon className="h-7 w-7 text-circuit-500" />
          <h1 className="font-display text-3xl font-bold text-ink-900">{catMeta.name}</h1>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-ink-500">{catMeta.description}</p>
      </Reveal>

      <form className="mt-8 flex flex-wrap items-center gap-3 border-b border-border pb-6" method="get">
        {brands.length > 0 && (
          <select name="brand" defaultValue={brand} className="input w-auto">
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        )}
        <select name="sort" defaultValue={sort} className="input w-auto">
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <button type="submit" className="btn-outline">Apply</button>
      </form>

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <Card key={product._id} product={product} categorySlug={catMeta.slug} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm text-ink-500">
            No products in {catMeta.name} yet — check back soon, or call us at {BUSINESS.phones[0]} to ask directly.
          </p>
        </div>
      )}
    </Section>
  );
}
