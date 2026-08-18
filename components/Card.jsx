import Image from 'next/image';
import Link from 'next/link';
import Badge from '@/components/Badge';

function formatPrice(price) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export default function Card({ product, categorySlug }) {
  const image = product.images?.[0]?.url;
  const catSlug = categorySlug || product.category?.slug;

  return (
    <Link
      href={catSlug ? `/${catSlug}/${product.slug}` : '#'}
      className="card group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {image ? (
          <Image
            src={image}
            alt={`${product.title}${product.brand ? ` - ${product.brand}` : ''} - Mahakali Infotech`}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-ink-500">
            No image yet
          </div>
        )}
        {product.isFeatured && (
          <Badge tone="circuit" className="absolute left-3 top-3">
            Featured
          </Badge>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {product.brand && <span className="text-xs font-medium text-ink-500">{product.brand}</span>}
        <h3 className="line-clamp-2 font-display text-sm font-semibold text-ink-900">{product.title}</h3>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-base font-bold text-circuit-600">{formatPrice(product.price)}</span>
          <Badge tone={product.inStock ? 'success' : 'error'}>
            {product.inStock ? 'In Stock' : 'Out of Stock'}
          </Badge>
        </div>
      </div>
    </Link>
  );
}
