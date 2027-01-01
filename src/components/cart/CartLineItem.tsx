'use client'

import { Trash2 } from 'lucide-react'
import Link from 'next/link'
import { QuantityStepper } from '@/components/cart/QuantityStepper'
import { ProductImage } from '@/components/ProductImage'
import { formatNaira } from '@/lib/format'
import type { CartItem } from '@/hooks/use-cart'
import { cartActions } from '@/stores/cart-store'

export function CartLineItem({ item }: { item: CartItem }) {
  const { product, variant, quantity, variantId } = item

  return (
    <li className="flex gap-4 py-4">
      <Link
        href={item.href}
        onClick={cartActions.close}
        tabIndex={-1}
        aria-hidden="true"
        className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted"
      >
        <ProductImage src={item.image} alt="" sizes="80px" />
      </Link>

      <div className="min-w-0 flex-1">
        <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-warm-taupe">
          {product.brand}
        </p>
        <p className="mb-1 truncate text-sm font-semibold leading-snug text-deep-espresso">
          <Link href={item.href} onClick={cartActions.close}>
            {product.name}
          </Link>
        </p>
        <p className="mb-0.5 text-xs text-warm-taupe">
          {variant.sizeLabel} · {variant.thickness}
        </p>
        <p className="text-sm font-bold text-baked-clay">{formatNaira(variant.price)}</p>

        <div className="mt-2 flex items-center gap-3">
          <QuantityStepper
            quantity={quantity}
            label={product.name}
            onChange={(next) => cartActions.setQuantity(variantId, next)}
          />

          <span className="ml-auto text-xs text-warm-taupe">{formatNaira(item.lineTotal)}</span>

          <button
            type="button"
            onClick={() => cartActions.remove(variantId)}
            className="relative rounded-full p-1.5 text-warm-taupe transition-colors hover:bg-red-50 hover:text-red-500 after:absolute after:-inset-1"
            aria-label={`Remove ${product.name} from cart`}
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  )
}
