'use client'

import { useState } from 'react'
import { ProductImage } from '@/components/ProductImage'
import { FALLBACK_PRODUCT_IMAGE } from '@/lib/product-helpers'

interface ProductGalleryProps {
  images: string[]
  name: string
  caption: string
  subType: string
  warranty?: string
}

export function ProductGallery({ images, name, caption, subType, warranty }: ProductGalleryProps) {
  const photos = images.length > 0 ? [...new Set(images)] : [FALLBACK_PRODUCT_IMAGE]
  const [index, setIndex] = useState(0)

  return (
    <>
      {/* Main photo */}
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm sm:aspect-[16/11] sm:rounded-3xl">
        <ProductImage
          src={photos[index]}
          alt={`${name}, photo ${index + 1} of ${photos.length}`}
          sizes="(max-width: 1024px) 100vw, 60vw"
          preload
          className="transition-all duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
        />

        <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
          <span className="rounded-full bg-deep-espresso/90 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-cloud-dancer shadow-md backdrop-blur-md">
            {subType}
          </span>
          {warranty && (
            <span className="rounded-full bg-primary/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary-foreground shadow-sm backdrop-blur-md">
              {warranty}
            </span>
          )}
        </div>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-center justify-between">
          <span className="rounded-full border border-border/40 bg-cloud-dancer/85 px-3 py-1 text-xs font-medium text-deep-espresso backdrop-blur-md">
            {caption}
          </span>
          <span className="rounded-full bg-deep-espresso/70 px-2.5 py-1 font-mono text-[11px] text-cloud-dancer backdrop-blur-md">
            {index + 1} / {photos.length}
          </span>
        </div>
      </div>

      {/* Thumbnails */}
      {photos.length > 1 && (
        <ul className={`grid gap-2.5 sm:gap-4 ${photos.length >= 5 ? 'grid-cols-4 sm:grid-cols-5' : 'grid-cols-4'}`}>
          {photos.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-pressed={i === index}
                className={`relative aspect-[4/3] w-full overflow-hidden rounded-xl border-2 bg-muted transition-all ${
                  i === index
                    ? 'scale-[0.98] border-primary ring-2 ring-primary/20'
                    : 'border-transparent opacity-70 hover:border-border hover:opacity-100'
                }`}
              >
                <ProductImage src={src} alt="" sizes="120px" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
