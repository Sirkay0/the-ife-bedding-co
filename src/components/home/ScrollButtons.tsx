'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'

const arrowButton =
  'flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all hover:border-foreground hover:text-foreground'

/** Previous / next buttons for a horizontally scrolling list. Pass the list's id. */
export function ScrollButtons({ targetId }: { targetId: string }) {
  const scroll = (direction: -1 | 1) => {
    const list = document.getElementById(targetId)
    if (!list) return
    const cardWidth = list.querySelector('li')?.clientWidth ?? 280
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    list.scrollBy({
      left: direction * (cardWidth + 16),
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <>
      <button type="button" onClick={() => scroll(-1)} aria-label="Previous products" className={arrowButton}>
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => scroll(1)} aria-label="Next products" className={arrowButton}>
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  )
}
