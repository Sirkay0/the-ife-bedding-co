'use client'

import { ArrowRight, MessageCircle, ShoppingBag, Truck, X } from 'lucide-react'
import Link from 'next/link'
import { CartLineItem } from '@/components/cart/CartLineItem'
import { Sheet, SheetClose, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { formatNaira } from '@/lib/format'
import { useCart, useCartOpen } from '@/hooks/use-cart'
import { cartActions } from '@/stores/cart-store'

export function CartDrawer() {
  const isOpen = useCartOpen()
  const { items, count, subtotal, hydrated } = useCart()

  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? cartActions.open() : cartActions.close())}>
      <SheetContent className="w-full max-w-[420px]">
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-warm-taupe/20 px-6 py-5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-baked-clay" aria-hidden="true" />
            <SheetTitle className="font-heading text-xl font-semibold tracking-tight text-deep-espresso">
              Your Cart
            </SheetTitle>
            {count > 0 && (
              <span className="rounded-full bg-baked-clay px-2 py-0.5 text-[11px] font-bold text-cloud-dancer">
                {count}
              </span>
            )}
          </div>
          <SheetClose
            className="rounded-full p-2 text-warm-taupe transition-colors hover:bg-warm-taupe/10 hover:text-deep-espresso"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </SheetClose>
        </div>

        {/* Items, or the empty state. Nothing is shown until the saved cart has loaded. */}
        <div className="flex-1 overflow-y-auto">
          {!hydrated ? null : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-5 px-8 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-9 w-9 text-warm-taupe" aria-hidden="true" />
              </div>
              <div>
                <p className="mb-1.5 font-heading text-xl text-deep-espresso">Your cart is empty</p>
                <p className="text-sm text-warm-taupe">
                  Discover our collection of premium mattresses, pillows, and bedding.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={cartActions.close}
                className="rounded-full bg-baked-clay px-6 py-3 text-sm font-semibold text-cloud-dancer transition-colors hover:bg-baked-clay-dark"
              >
                Shop Collections
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-warm-taupe/12 px-4 py-2">
              {items.map((item) => (
                <CartLineItem key={item.variantId} item={item} />
              ))}
            </ul>
          )}
        </div>

        {/* Footer: subtotal and checkout */}
        {hydrated && items.length > 0 && (
          <div className="shrink-0 space-y-3 border-t border-warm-taupe/20 px-6 py-5">
            <div className="flex items-center justify-center gap-3 rounded-xl bg-muted/60 py-2 text-[11px] font-medium text-warm-taupe">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-3.5 w-3.5" aria-hidden="true" />
                Nationwide Delivery
              </span>
              <span className="h-3 w-px bg-warm-taupe/30" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5">
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Checkout
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-warm-taupe">Subtotal</span>
              <span className="font-heading text-xl font-bold text-deep-espresso">
                {formatNaira(subtotal)}
              </span>
            </div>
            <p className="text-xs text-warm-taupe/70">
              Delivery fee is not included. It is confirmed on WhatsApp.
            </p>

            <Link
              href="/checkout"
              onClick={cartActions.close}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-baked-clay py-4 text-sm font-semibold text-cloud-dancer shadow-[0_4px_16px_rgba(200,107,83,0.32)] transition-colors hover:bg-baked-clay-dark"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <SheetClose className="w-full py-1 text-center text-sm text-warm-taupe transition-colors hover:text-baked-clay">
              Continue Shopping
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  )
}
