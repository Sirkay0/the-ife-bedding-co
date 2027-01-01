'use client'

import { MessageCircle, ShieldCheck, Trash2, Truck } from 'lucide-react'
import Link from 'next/link'
import { QuantityStepper } from '@/components/cart/QuantityStepper'
import { ProductImage } from '@/components/ProductImage'
import type { CartItem } from '@/hooks/use-cart'
import { formatNaira } from '@/lib/format'
import { variantLabel } from '@/lib/variants'
import { cartActions } from '@/stores/cart-store'

export function OrderSummary({
  items,
  count,
  subtotal,
}: {
  items: CartItem[]
  count: number
  subtotal: number
}) {
  return (
    <aside
      aria-label="Order summary"
      className="space-y-6 rounded-3xl border border-border bg-cloud-dancer p-6 shadow-sm sm:p-7 lg:sticky lg:top-24 lg:col-span-5"
    >
      <div className="flex items-center justify-between border-b border-border pb-4">
        <h2 className="font-heading text-xl font-semibold text-foreground">Order Summary</h2>
        <span className="text-xs font-semibold text-muted-foreground">
          {count} {count === 1 ? 'item' : 'items'}
        </span>
      </div>

      <ul className="max-h-[420px] divide-y divide-border/70 overflow-y-auto pr-1">
        {items.map((item) => (
          <li key={item.variantId} className="flex gap-3.5 py-4 first:pt-0 last:pb-0">
            <Link
              href={item.href}
              tabIndex={-1}
              aria-hidden="true"
              className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border/50 bg-muted"
            >
              <ProductImage src={item.image} alt="" sizes="64px" />
            </Link>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-warm-taupe">
                {item.product.brand}
              </p>
              <p className="truncate text-sm font-semibold text-foreground">
                <Link href={item.href}>{item.product.name}</Link>
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">{variantLabel(item.variant)}</p>

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <QuantityStepper
                  quantity={item.quantity}
                  label={item.product.name}
                  onChange={(next) => cartActions.setQuantity(item.variantId, next)}
                />
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">{formatNaira(item.lineTotal)}</span>
                  <button
                    type="button"
                    onClick={() => cartActions.remove(item.variantId)}
                    className="relative rounded-full p-1 text-warm-taupe transition-colors hover:text-red-500 after:absolute after:-inset-1.5"
                    aria-label={`Remove ${item.product.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <dl className="space-y-2.5 border-t border-border pt-4">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <dt>Delivery</dt>
          <dd className="font-medium text-emerald-700">Confirmed on WhatsApp</dd>
        </div>
        <div className="flex items-baseline justify-between border-t border-border pt-3">
          <dt className="text-sm font-semibold text-foreground">Subtotal</dt>
          <dd className="font-heading text-2xl font-bold text-deep-espresso">{formatNaira(subtotal)}</dd>
        </div>
      </dl>

      <ul className="grid grid-cols-3 gap-2 border-t border-border/60 pt-2 text-center">
        <li className="flex flex-col items-center gap-1 pt-2">
          <Truck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold text-foreground">Nationwide</span>
        </li>
        <li className="flex flex-col items-center gap-1 border-x border-border/60 pt-2">
          <ShieldCheck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold text-foreground">Genuine Brands</span>
        </li>
        <li className="flex flex-col items-center gap-1 pt-2">
          <MessageCircle className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
          <span className="text-[10px] font-semibold text-foreground">WhatsApp</span>
        </li>
      </ul>
    </aside>
  )
}
