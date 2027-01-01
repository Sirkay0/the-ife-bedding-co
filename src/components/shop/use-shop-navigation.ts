'use client'

import { useRouter } from 'next/navigation'
import { useOptimistic, useTransition } from 'react'
import { shopHref, type ShopParams } from '@/lib/shop-params'

/**
 * Filters live in the URL. This hook changes the URL, and shows the change in the controls
 * immediately (optimistic) while the server renders the new results.
 * `basePath` is /shop or a category page; the category itself is encoded in the path.
 */
export function useShopNavigation(params: ShopParams, basePath: string) {
  const router = useRouter()
  const [current, setCurrent] = useOptimistic(params)
  const [pending, startTransition] = useTransition()

  const navigate = (next: ShopParams) => {
    startTransition(() => {
      setCurrent(next)
      router.replace(shopHref({ ...next, category: 'all' }, basePath), { scroll: false })
    })
  }

  return { current, navigate, pending }
}

export function toggle<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? list.filter((value) => value !== item) : [...list, item]
}
