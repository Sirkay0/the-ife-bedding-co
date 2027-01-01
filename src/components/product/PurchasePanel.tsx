'use client'

import { MessageCircle, Minus, Plus, ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { SITE } from '@/config/site'
import { formatNaira } from '@/lib/format'
import { defaultVariant, groupBySize, variantForSize, variantLabel } from '@/lib/variants'
import { whatsappUrl } from '@/lib/whatsapp'
import { cartActions, MAX_LINE_QUANTITY } from '@/stores/cart-store'
import type { Product } from '@/types/product'

const optionBase =
  'rounded-xl border border-border bg-cloud-dancer transition-all hover:border-foreground/40 peer-checked:border-primary peer-checked:bg-primary/5 peer-checked:ring-1 peer-checked:ring-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2'

const stepButton =
  'flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-30 disabled:hover:bg-transparent'

/**
 * Everything that depends on the chosen size: price, size and thickness pickers, quantity,
 * add to cart, the WhatsApp enquiry and the sticky bar on phones.
 * Mount it with key={product.id} so a different product starts fresh.
 */
export function PurchasePanel({ product }: { product: Product }) {
  const groups = groupBySize(product.variants)
  const [variantId, setVariantId] = useState(() => defaultVariant(product)?.id ?? '')
  const [quantity, setQuantity] = useState(1)

  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0]
  if (!variant) return null

  const group = groups.find((item) => item.sizeLabel === variant.sizeLabel) ?? groups[0]
  const total = variant.price * quantity

  const addToCart = () => cartActions.add(variant.id, quantity)

  const enquiry = whatsappUrl(
    `Hello ${SITE.name}! I am inquiring about the ${product.name} (${variant.dimensions}, ${variant.thickness}) priced at ${formatNaira(variant.price)}.`,
  )

  return (
    <>
      {/* Price */}
      <div className="flex flex-col gap-1.5 rounded-2xl border border-border bg-muted/40 p-4 sm:p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <span
            className="font-sans text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            aria-live="polite"
          >
            {formatNaira(variant.price)}
          </span>
          <span className="text-xs font-semibold text-primary">{variantLabel(variant)}</span>
        </div>
        <p className="text-xs text-muted-foreground">{SITE.delivery.summary}</p>
      </div>

      {/* Size */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span id="size-label" className="font-bold uppercase tracking-wider text-muted-foreground">
            1. Select Size:
          </span>
          <span className="font-semibold text-foreground">{group.dimensions}</span>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="size-label"
          className={`grid gap-2.5 ${groups.length === 1 ? 'grid-cols-1' : 'grid-cols-2 sm:grid-cols-3'}`}
        >
          {groups.map((item) => {
            const cheapest = Math.min(...item.variants.map((v) => v.price))
            return (
              <label key={item.sizeLabel} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="size"
                  value={item.sizeLabel}
                  checked={item.sizeLabel === variant.sizeLabel}
                  onChange={() => {
                    const next = variantForSize(groups, item.sizeLabel, variant.thickness)
                    if (next) setVariantId(next.id)
                  }}
                  className="peer sr-only"
                />
                <span className={`flex h-full flex-col justify-between p-3 text-left ${optionBase}`}>
                  <span>
                    <span className="block text-sm font-semibold text-foreground">{item.sizeLabel}</span>
                    <span className="mt-0.5 block text-[11px] text-muted-foreground">{item.dimensions}</span>
                  </span>
                  <span className="mt-2 block text-[11px] font-semibold text-primary">
                    {item.variants.length > 1 ? `From ${formatNaira(cheapest)}` : formatNaira(cheapest)}
                  </span>
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Thickness */}
      {group.variants.length > 1 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span
              id="thickness-label"
              className="font-bold uppercase tracking-wider text-muted-foreground"
            >
              2. Select Thickness / Option:
            </span>
            <span className="font-semibold text-foreground">{variant.thickness}</span>
          </div>

          <div
            role="radiogroup"
            aria-labelledby="thickness-label"
            className="grid grid-cols-3 gap-2 sm:grid-cols-4"
          >
            {group.variants.map((item) => (
              <label key={item.id} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="thickness"
                  value={item.id}
                  checked={item.id === variant.id}
                  onChange={() => setVariantId(item.id)}
                  className="peer sr-only"
                />
                <span className={`block px-2 py-3 text-center ${optionBase}`}>
                  <span className="block text-xs font-bold text-foreground sm:text-sm">{item.thickness}</span>
                  <span className="mt-0.5 block text-[10px] font-medium text-muted-foreground">
                    {formatNaira(item.price)}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Quantity and add to cart */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-xl border border-border bg-cloud-dancer p-1">
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
              disabled={quantity <= 1}
              className={stepButton}
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="w-10 text-center font-mono text-sm font-bold text-foreground" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((current) => Math.min(MAX_LINE_QUANTITY, current + 1))}
              disabled={quantity >= MAX_LINE_QUANTITY}
              className={stepButton}
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={addToCart}
            className="flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:shadow-lg active:scale-[0.99]"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Add to Cart — {formatNaira(total)}
          </button>
        </div>

        <a
          href={enquiry}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-4 py-3 text-xs font-semibold text-deep-espresso transition-colors hover:bg-[#25D366]/20"
        >
          <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
          Ask about sizes and delivery on WhatsApp
        </a>
      </div>

      {/* Sticky bar on phones. data-sticky-cta lifts the floating WhatsApp button above it. */}
      <div
        data-sticky-cta
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-cloud-dancer/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-8px_24px_rgba(43,29,24,0.08)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto flex max-w-[500px] items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-sans text-lg font-bold leading-none text-foreground">
              {formatNaira(variant.price)}
            </span>
            <span className="mt-1 text-[10px] font-semibold text-primary">{variantLabel(variant)}</span>
          </div>
          <button
            type="button"
            onClick={addToCart}
            className="flex max-w-[240px] flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-xs font-semibold tracking-wide text-primary-foreground shadow-md"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Add to Cart
          </button>
        </div>
      </div>
    </>
  )
}
