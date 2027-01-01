'use client'

import { SlidersHorizontal, X } from 'lucide-react'
import { FilterPanel } from '@/components/shop/FilterPanel'
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import type { ShopParams } from '@/lib/shop-params'

/** Phones and tablets: filters open in a sheet from the bottom. Changes apply as you tick them. */
export function MobileFilters({ params, basePath }: { params: ShopParams; basePath: string }) {
  const activeCount = params.brand.length + params.type.length

  return (
    <Sheet>
      <SheetTrigger className="relative flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[13px] font-medium text-foreground transition-colors hover:border-foreground lg:hidden">
        <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
        Filters
        {activeCount > 0 && (
          <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-primary-foreground">
            <span className="sr-only">{activeCount} active filters</span>
            <span aria-hidden="true">{activeCount}</span>
          </span>
        )}
      </SheetTrigger>

      <SheetContent side="bottom" className="lg:hidden">
        <div className="flex shrink-0 justify-center pb-1 pt-3" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-border" />
        </div>

        <div className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4">
          <SheetTitle className="font-heading text-[18px] font-semibold text-deep-espresso">
            Filters
          </SheetTitle>
          <SheetClose
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Close filters"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </SheetClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <FilterPanel params={params} basePath={basePath} idPrefix="mobile" />
        </div>

        <div className="shrink-0 border-t border-border px-6 py-5">
          <SheetClose className="w-full rounded-full bg-primary py-3.5 text-[14px] font-semibold tracking-wide text-primary-foreground shadow-[0_4px_24px_rgba(200,107,83,0.28)] transition-colors hover:bg-primary/90">
            Show Results
          </SheetClose>
        </div>
      </SheetContent>
    </Sheet>
  )
}
