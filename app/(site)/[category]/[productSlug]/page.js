import { notFound } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Button from '@/components/Button';
import Card from '@/components/Card';
import ProductGallery from '@/components/ProductGallery';
import { BUSINESS } from '@/lib/constants';
import { getProductBySlug, getRelatedProducts } from '@/lib/data';

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export async function generateMetadata({ params }) {
  const product = await getProductBySlug(params.category, params.productSlug);
  if (!product) return {};
  return {
    title: `${product.title}${product.brand ? ` - ${product.brand}` : ''}`,
    description:
      product.description?.slice(0, 155) ||
      `${product.title} available at ${BUSINESS.name}, Balasinor.`,
    openGraph: {
      images: product.images?.[0]?.url ? [product.images[0].url] : [],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const product = await getProductBySlug(params.category, params.productSlug);
  if (!product) notFound();

  const related = await getRelatedProducts(product.category._id, product._id, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: product.images?.map((i) => i.url) || [],
    description: product.description,
    brand: product.brand || undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  const enquireHref = `/contact?productId=${product._id}&product=${encodeURIComponent(product.title)}`;

  return (
    <Section className="pt-10">
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} videos={product.videos} title={product.title} />

        <div>
          {product.brand && <span className="text-sm font-medium text-ink-500">{product.brand}</span>}
          <h1 className="mt-1 font-display text-2xl font-bold text-ink-900 sm:text-3xl">{product.title}</h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold text-circuit-600">{formatPrice(product.price)}</span>
            <Badge tone={product.inStock ? 'success' : 'error'}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </Badge>
          </div>

          {product.description && (
            <p className="mt-5 text-sm leading-relaxed text-ink-700">{product.description}</p>
          )}

          <Button href={enquireHref} className="mt-6">
            <MessageCircle className="h-4 w-4" /> Enquire About This Product
          </Button>

          {product.specifications?.length > 0 && (
            <div className="mt-8">
              <h2 className="font-display text-base font-semibold text-ink-900">Specifications</h2>
              <table className="mt-3 w-full border-collapse overflow-hidden rounded-xl border border-border text-sm">
                <tbody>
                  {product.specifications.map((spec) => (
                    <tr key={spec.key} className="border-b border-border last:border-0 even:bg-surface">
                      <td className="w-1/3 px-4 py-2.5 font-medium text-ink-700">{spec.key}</td>
                      <td className="px-4 py-2.5 text-ink-900">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-16 border-t border-border pt-10">
          <h2 className="font-display text-xl font-bold text-ink-900">Related Products</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => (
              <Card key={p._id} product={p} categorySlug={product.category.slug} />
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
