'use client'

import { useEffect } from 'react'
import { CART_STORAGE_KEY, useCartStore } from '@/stores/cart-store'

/** Mount once in the root layout. Loads the saved cart and keeps browser tabs in sync. */
export function CartHydrator() {
  useEffect(() => {
    void useCartStore.persist.rehydrate()

    const onStorage = (event: StorageEvent) => {
      if (event.key === CART_STORAGE_KEY) void useCartStore.persist.rehydrate()
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return null
}
