import Image, { type ImageProps } from 'next/image'
import { cn } from '@/lib/utils'

type ProductImageProps = Omit<ImageProps, 'src' | 'alt' | 'fill'> & {
  src?: string | null
  alt: string
  /** "cover" crops to fill the box. "contain" shows the whole image. */
  fit?: 'cover' | 'contain'
}

/**
 * Fills its parent, so the parent must be `relative` and have a size (e.g. `aspect-[4/5]`).
 * Add `preload` ONLY to the single largest image at the top of a page. Everything else loads lazily.
 */
export function ProductImage({
  src,
  alt,
  fit = 'cover',
  className,
  sizes = '(max-width: 768px) 100vw, 33vw',
  ...props
}: ProductImageProps) {
  if (!src) return <ImagePlaceholder />

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      className={cn(fit === 'cover' ? 'object-cover' : 'object-contain', className)}
      {...props}
    />
  )
}

function ImagePlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-muted"
    >
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-40">
        <rect x="6" y="28" width="36" height="10" rx="2" className="fill-warm-taupe" />
        <rect x="6" y="20" width="36" height="10" rx="2" className="fill-[#C8B4AC]" />
        <rect x="8" y="14" width="10" height="8" rx="2" className="fill-warm-taupe" />
        <rect x="30" y="14" width="10" height="8" rx="2" className="fill-warm-taupe" />
        <rect x="6" y="38" width="4" height="4" rx="1" className="fill-warm-taupe" />
        <rect x="38" y="38" width="4" height="4" rx="1" className="fill-warm-taupe" />
      </svg>
      <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-warm-taupe">
        Photo Coming Soon
      </span>
    </div>
  )
}
