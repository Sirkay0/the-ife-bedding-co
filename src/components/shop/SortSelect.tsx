'use client'

import { ChevronDown } from 'lucide-react'
import { useShopNavigation } from '@/components/shop/use-shop-navigation'
import type { ShopParams } from '@/lib/shop-params'
import { SORT_LABEL, SORTS } from '@/lib/taxonomy'

/** A native <select>: the best experience on phones, and fully keyboard and screen-reader accessible. */
export function SortSelect({ params, basePath }: { params: ShopParams; basePath: string }) {
  const { current, navigate } = useShopNavigation(params, basePath)

  return (
    <div className="relative">
      <label htmlFor="sort-products" className="sr-only">
        Sort products
      </label>
      <select
        id="sort-products"
        value={current.sort}
        onChange={(event) => {
          const sort = SORTS.find((option) => option === event.target.value) ?? 'featured'
          navigate({ ...current, sort })
        }}
        className="appearance-none rounded-full border border-border bg-background py-2 pl-4 pr-9 text-[13px] font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {SORTS.map((option) => (
          <option key={option} value={option}>
            {SORT_LABEL[option]}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      />
    </div>
  )
}
