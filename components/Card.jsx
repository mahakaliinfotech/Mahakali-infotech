import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Badge from '@/components/Badge';
import { getOptimizedMediaUrl } from '@/lib/cloudinary-client';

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
      className="card group relative flex h-full flex-col overflow-hidden hover:shadow-glow hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
        {image ? (
          <>
            <Image
              src={getOptimizedMediaUrl(image)}
              alt={`${product.title}${product.brand ? ` - ${product.brand}` : ''} - Mahakali Infotech`}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
            />
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-ink-300">
            <div className="h-10 w-10 rounded-xl bg-ink-100 flex items-center justify-center">
              <span className="text-xl">📦</span>
            </div>
            <span className="text-xs">No image yet</span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isFeatured && (
            <Badge tone="circuit" className="shadow-sm">
              ⭐ Featured
            </Badge>
          )}
          {!product.inStock && (
            <Badge tone="error" className="shadow-sm">
              Out of Stock
            </Badge>
          )}
        </div>

        {/* View arrow on hover */}
        <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-circuit-500 opacity-0 shadow-glow transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2">
          <ArrowRight className="h-4 w-4 text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        {product.brand && (
          <span className="text-xs font-semibold uppercase tracking-wide text-circuit-500">
            {product.brand}
          </span>
        )}
        <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-ink-900 group-hover:text-circuit-600 transition-colors duration-200">
          {product.title}
        </h3>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-border">
          <span className="font-display text-base font-bold text-ink-900">
            {formatPrice(product.price)}
          </span>
          <div className="flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${product.inStock ? 'bg-success-500' : 'bg-error-500'}`} />
            <span className={`text-xs font-medium ${product.inStock ? 'text-success-500' : 'text-error-500'}`}>
              {product.inStock ? 'In Stock' : 'Sold Out'}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom accent line on hover */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-circuit-500 to-electric-500 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
    </Link>
  );
}
