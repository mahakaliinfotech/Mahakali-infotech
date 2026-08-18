'use client';

import { useState } from 'react';
import Image from 'next/image';
import clsx from 'clsx';

export default function ProductGallery({ images, videos = [], title }) {
  const media = [
    ...images.map((m) => ({ type: 'image', ...m })),
    ...videos.map((m) => ({ type: 'video', ...m })),
  ];
  const [active, setActive] = useState(0);
  const current = media[active];

  if (media.length === 0) {
    return (
      <div className="flex aspect-square w-full items-center justify-center rounded-2xl border border-dashed border-border bg-surface text-sm text-ink-500">
        No photos yet
      </div>
    );
  }

  return (
    <div>
      <div className="group relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-surface">
        {current.type === 'image' ? (
          <Image
            src={current.url}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain transition duration-300 group-hover:scale-105"
            priority
          />
        ) : (
          // eslint-disable-next-line jsx-a11y/media-has-caption
          <video src={current.url} controls className="h-full w-full object-contain" />
        )}
      </div>

      {media.length > 1 && (
        <div className="mt-3 flex gap-2 overflow-x-auto">
          {media.map((m, i) => (
            <button
              key={m.public_id}
              type="button"
              onClick={() => setActive(i)}
              className={clsx(
                'relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border',
                i === active ? 'border-circuit-500' : 'border-border'
              )}
            >
              {m.type === 'image' ? (
                <Image src={m.url} alt="" fill sizes="64px" className="object-cover" />
              ) : (
                <span className="flex h-full w-full items-center justify-center bg-ink-900 text-xs text-white">▶</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
