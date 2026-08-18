'use client';

import Card from '@/components/Card';

export default function Marquee({ products, categorySlug }) {
  const loop = [...products, ...products];

  return (
    <div className="group relative overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-paper to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-paper to-transparent" />

      <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
        {loop.map((product, i) => (
          <div key={`${product._id}-${i}`} className="w-56 shrink-0 sm:w-64">
            <Card product={product} categorySlug={categorySlug} />
          </div>
        ))}
      </div>
    </div>
  );
}
