import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MessageCircle, Phone, ChevronRight, Package } from 'lucide-react';
import Section from '@/components/Section';
import Badge from '@/components/Badge';
import Card from '@/components/Card';
import ProductGallery from '@/components/ProductGallery';
import Reveal from '@/components/Reveal';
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
  const title = `${product.title}${product.brand ? ` - ${product.brand}` : ''}`;
  const description =
    product.description?.slice(0, 155) ||
    `Buy ${product.title} from ${BUSINESS.name} in Balasinor, Gujarat. Genuine product with fast support.`;
  return {
    title: `${title} | ${BUSINESS.name}`,
    description,
    openGraph: {
      title,
      description,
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
    brand: product.brand ? { '@type': 'Brand', name: product.brand } : undefined,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: { '@type': 'Organization', name: BUSINESS.name },
    },
  };

  const enquireHref = `/contact?productId=${product._id}&product=${encodeURIComponent(product.title)}`;

  return (
    <>
      {/* eslint-disable-next-line react/no-danger */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumb */}
      <div className="border-b border-border bg-surface">
        <div className="container-shop py-3">
          <nav className="flex items-center gap-1.5 text-xs text-ink-500 flex-wrap">
            <Link href="/" className="hover:text-circuit-500 transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <Link href={`/${product.category.slug}`} className="hover:text-circuit-500 transition-colors capitalize">
              {product.category.name}
            </Link>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="text-ink-900 font-medium truncate max-w-[200px]">{product.title}</span>
          </nav>
        </div>
      </div>

      <Section className="py-8 sm:py-12">
        <Reveal>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Gallery */}
            <ProductGallery images={product.images} videos={product.videos} title={product.title} />

            {/* Details */}
            <div>
              {product.brand && (
                <span className="text-xs font-semibold uppercase tracking-widest text-circuit-500">
                  {product.brand}
                </span>
              )}
              <h1 className="mt-1.5 font-display text-2xl font-bold leading-snug text-ink-900 sm:text-3xl">
                {product.title}
              </h1>

              {/* Price + Stock */}
              <div className="mt-4 flex items-center gap-3">
                <span className="font-display text-3xl font-bold gradient-text">
                  {formatPrice(product.price)}
                </span>
                <Badge tone={product.inStock ? 'success' : 'error'}>
                  {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
                </Badge>
              </div>

              {product.description && (
                <p className="mt-5 text-sm leading-relaxed text-ink-700 border-t border-border pt-5">
                  {product.description}
                </p>
              )}

              {/* CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={enquireHref}
                  className="btn-primary flex-1 justify-center sm:flex-none"
                  id="product-enquire-btn"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire About This
                </Link>
                <a
                  href={`tel:${BUSINESS.phones[0]}`}
                  className="btn border border-border bg-paper text-ink-900 hover:bg-surface flex-1 justify-center sm:flex-none hover:-translate-y-0.5"
                  id="product-call-btn"
                >
                  <Phone className="h-4 w-4 text-circuit-500" />
                  Call Now
                </a>
              </div>

              {/* Specs */}
              {product.specifications?.length > 0 && (
                <div className="mt-8 border-t border-border pt-6">
                  <h2 className="font-display text-base font-semibold text-ink-900 mb-4">
                    Specifications
                  </h2>
                  <div className="overflow-hidden rounded-xl border border-border">
                    <table className="w-full border-collapse text-sm">
                      <tbody>
                        {product.specifications.map((spec, i) => (
                          <tr key={spec.key} className={`border-b border-border last:border-0 ${i % 2 === 0 ? 'bg-paper' : 'bg-surface'}`}>
                            <td className="w-2/5 px-4 py-3 font-medium text-ink-600">{spec.key}</td>
                            <td className="px-4 py-3 text-ink-900">{spec.value}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Delivery note */}
              <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3">
                <Package className="h-4 w-4 shrink-0 text-circuit-500" />
                <p className="text-xs text-ink-500">
                  Available at our shop in{' '}
                  <span className="font-semibold text-ink-700">Balasinor, Gujarat</span>.
                  Call to check availability before visiting.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-border pt-10">
            <Reveal>
              <div className="mb-6 flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-ink-900">Related Products</h2>
                <Link
                  href={`/${product.category.slug}`}
                  className="text-sm font-semibold text-circuit-500 hover:text-circuit-600 transition-colors"
                >
                  View all →
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {related.map((p, i) => (
                <Reveal key={p._id} delay={i * 0.06}>
                  <Card product={p} categorySlug={product.category.slug} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </Section>
    </>
  );
}
