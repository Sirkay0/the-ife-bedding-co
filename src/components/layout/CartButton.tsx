'use client'

import { ShoppingBag } from 'lucide-react'
import { useCart } from '@/hooks/use-cart'
import { cartActions } from '@/stores/cart-store'

export function CartButton() {
  const { count, hydrated } = useCart()
  const visibleCount = hydrated ? count : 0

  return (
    <button
      type="button"
      onClick={cartActions.open}
      className="relative rounded-full p-2.5 text-warm-taupe transition-all hover:bg-warm-taupe/10 hover:text-deep-espresso"
      aria-label={`Shopping bag, ${visibleCount} ${visibleCount === 1 ? 'item' : 'items'}`}
    >
      <ShoppingBag className="h-[18px] w-[18px]" aria-hidden="true" />
      {visibleCount > 0 && (
        <span
          className="absolute right-1 top-1 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-baked-clay px-[3px] text-[9px] font-bold text-cloud-dancer ring-2 ring-cloud-dancer"
          aria-hidden="true"
        >
          {visibleCount}
        </span>
      )}
    </button>
  )
}
