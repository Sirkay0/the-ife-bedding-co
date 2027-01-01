'use client'

import { ShoppingBag } from 'lucide-react'
import { cartActions } from '@/stores/cart-store'

/** Adds a single-size product straight to the cart. Products with several sizes need a size first. */
export function QuickAddButton({ variantId, name }: { variantId: string; name: string }) {
  return (
    <button
      type="button"
      onClick={() => cartActions.add(variantId)}
      aria-label={`Add ${name} to cart`}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-deep-espresso/90 py-3 text-[12px] font-semibold tracking-wide text-cloud-dancer backdrop-blur-md transition-colors duration-150 hover:bg-deep-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      Add to Cart
    </button>
  )
}
