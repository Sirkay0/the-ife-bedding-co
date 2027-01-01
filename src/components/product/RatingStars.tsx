import { Star } from 'lucide-react'

/**
 * Only render this when a product has a REAL rating and review count.
 * (The site shows no ratings until real customer reviews exist.)
 */
export function RatingStars({ rating, count }: { rating: number; count: number }) {
  const filled = Math.round(rating)
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" role="img" aria-label={`Rated ${rating} out of 5`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Star
            key={index}
            className={`h-3 w-3 ${index < filled ? 'fill-primary text-primary' : 'fill-muted text-muted-foreground/40'}`}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className="text-[11px] font-medium text-muted-foreground">({count.toLocaleString()})</span>
    </div>
  )
}
