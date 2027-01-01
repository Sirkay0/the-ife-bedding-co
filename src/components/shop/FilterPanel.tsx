'use client'

import { Check } from 'lucide-react'
import { toggle, useShopNavigation } from '@/components/shop/use-shop-navigation'
import type { ShopParams } from '@/lib/shop-params'
import { BRANDS, SUB_TYPES_BY_CATEGORY } from '@/lib/taxonomy'

interface FilterPanelProps {
  params: ShopParams
  basePath: string
  /** Makes input ids unique when the panel appears twice (sidebar and mobile sheet). */
  idPrefix: string
}

function FilterCheckbox({
  id,
  label,
  checked,
  onChange,
}: {
  id: string
  label: string
  checked: boolean
  onChange: () => void
}) {
  return (
    <label htmlFor={id} className="group flex w-full cursor-pointer items-center gap-2.5 py-1.5">
      <input id={id} type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="flex h-4 w-4 shrink-0 items-center justify-center rounded border border-border bg-background text-primary-foreground transition-colors duration-150 group-hover:border-primary/50 peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2"
      >
        <Check className="h-2.5 w-2.5 stroke-[3] opacity-0 group-has-[input:checked]:opacity-100" />
      </span>
      <span
        className={`text-[13px] font-medium transition-colors ${checked ? 'text-foreground' : 'text-muted-foreground group-hover:text-foreground'}`}
      >
        {label}
      </span>
    </label>
  )
}

export function FilterPanel({ params, basePath, idPrefix }: FilterPanelProps) {
  const { current, navigate } = useShopNavigation(params, basePath)
  const types = SUB_TYPES_BY_CATEGORY[current.category]

  return (
    <div className="space-y-6">
      <fieldset>
        <legend className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Brand Line
        </legend>
        <div className="space-y-0.5">
          {BRANDS.map((brand) => (
            <FilterCheckbox
              key={brand}
              id={`${idPrefix}-brand-${brand}`}
              label={brand}
              checked={current.brand.includes(brand)}
              onChange={() => navigate({ ...current, brand: toggle(current.brand, brand) })}
            />
          ))}
        </div>
      </fieldset>

      <div className="h-px bg-border" aria-hidden="true" />

      <fieldset>
        <legend className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
          Type / Spec
        </legend>
        <div className="space-y-0.5">
          {types.map((type) => (
            <FilterCheckbox
              key={type}
              id={`${idPrefix}-type-${type}`}
              label={type}
              checked={current.type.includes(type)}
              onChange={() => navigate({ ...current, type: toggle(current.type, type) })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  )
}
