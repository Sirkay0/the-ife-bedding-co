import { useMemo, useSyncExternalStore } from 'react'
import { getVariantById } from '@/lib/catalog'
import { productHref, productImage } from '@/lib/product-helpers'
import { useCartStore } from '@/stores/cart-store'
import type { Product, ProductVariant } from '@/types/product'

export interface CartItem {
  variantId: string
  quantity: number
  product: Product
  variant: ProductVariant
  href: string
  image: string
  lineTotal: number
}

// `true` once the saved cart has been loaded from the browser.
// Use it to show a skeleton instead of a flash of "Your cart is empty".
function subscribe(onChange: () => void) {
  return useCartStore.persist.onFinishHydration(onChange)
}
const getHydrated = () => useCartStore.persist.hasHydrated()
const getServerHydrated = () => false

export function useCartHydrated(): boolean {
  return useSyncExternalStore(subscribe, getHydrated, getServerHydrated)
}

export function useCart() {
  const lines = useCartStore((state) => state.lines)
  const hydrated = useCartHydrated()

  const items = useMemo<CartItem[]>(
    () =>
      lines.flatMap((line) => {
        const found = getVariantById(line.variantId)
        // A variant that no longer exists in the catalog is silently dropped.
        if (!found) return []
        return [
          {
            variantId: line.variantId,
            quantity: line.quantity,
            product: found.product,
            variant: found.variant,
            href: productHref(found.product),
            image: productImage(found.product),
            lineTotal: found.variant.price * line.quantity,
          },
        ]
      }),
    [lines],
  )

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const subtotal = items.reduce((total, item) => total + item.lineTotal, 0)

  return { items, count, subtotal, hydrated }
}

export function useCartOpen(): boolean {
  return useCartStore((state) => state.isOpen)
}
