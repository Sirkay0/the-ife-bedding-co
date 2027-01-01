import { cn } from '@/lib/utils'
import type { ProductBadge as ProductBadgeData } from '@/types/product'

const STYLES: Record<ProductBadgeData['variant'], string> = {
  new: 'bg-muted-sage/20 text-muted-sage border-muted-sage/30',
  top: 'bg-primary/12 text-primary border-primary/25',
  sale: 'bg-accent/20 text-accent-foreground border-accent/30',
}

/** The small pill on a product photo ("Best Seller", "New"). Position it with `className`. */
export function ProductBadge({ badge, className }: { badge: ProductBadgeData; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm',
        STYLES[badge.variant],
        className,
      )}
    >
      {badge.label}
    </span>
  )
}
