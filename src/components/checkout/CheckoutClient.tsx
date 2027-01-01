'use client'

import { ArrowRight, CheckCircle2, MessageCircle, ShoppingBag } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { CheckoutForm } from '@/components/checkout/CheckoutForm'
import { OrderSummary } from '@/components/checkout/OrderSummary'
import { buttonVariants } from '@/components/ui/button'
import { useCart } from '@/hooks/use-cart'
import type { OrderLine } from '@/lib/checkout'
import { cartActions } from '@/stores/cart-store'

type SentOrder = { reference: string; url: string }

function CheckoutSkeleton() {
  return (
    <div
      className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12"
      aria-busy="true"
      aria-label="Loading your cart"
      role="status"
    >
      <div className="h-[520px] animate-pulse rounded-3xl bg-muted/60 lg:col-span-7" />
      <div className="h-[380px] animate-pulse rounded-3xl bg-muted/60 lg:col-span-5" />
    </div>
  )
}

function EmptyCart() {
  return (
    <div className="mx-auto max-w-[520px] space-y-5 rounded-3xl border border-border bg-cloud-dancer px-8 py-16 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <ShoppingBag className="h-7 w-7 text-warm-taupe" aria-hidden="true" />
      </div>
      <div>
        <h2 className="mb-2 font-heading text-2xl font-semibold text-foreground">
          Your shopping bag is empty
        </h2>
        <p className="text-sm text-muted-foreground">
          Add a mattress, pillow, or bedding set from our catalog to order via WhatsApp.
        </p>
      </div>
      <Link href="/shop" className={buttonVariants({ size: 'lg' })}>
        Explore Our Collections <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

function SentCard({
  order,
  onEdit,
  onClear,
}: {
  order: SentOrder
  onEdit: () => void
  onClear: () => void
}) {
  return (
    <div
      role="status"
      className="space-y-5 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 lg:col-span-7"
    >
      <div className="flex items-start gap-3">
        <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
        <div className="space-y-1 text-emerald-900">
          <h2 className="font-heading text-2xl font-semibold">Your order summary is ready</h2>
          <p className="text-sm">
            Reference <span className="font-bold">{order.reference}</span>. Your order is only placed once you
            press <strong>Send</strong> in WhatsApp.
          </p>
        </div>
      </div>

      <a
        href={order.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(37,211,102,0.3)] transition-colors hover:bg-[#1fb857]"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        Open WhatsApp to send your order
      </a>

      <p className="text-xs text-emerald-900/80">
        If WhatsApp didn’t open on its own, use the button above. Our team will reply to confirm
        availability, the delivery fee and the delivery time.
      </p>

      <div className="flex flex-col gap-3 border-t border-emerald-200 pt-5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <button type="button" onClick={onEdit} className="font-semibold text-emerald-900 underline underline-offset-4">
          Edit my details
        </button>
        <button type="button" onClick={onClear} className="font-semibold text-emerald-900 underline underline-offset-4">
          I’ve sent it. Clear my cart
        </button>
      </div>
    </div>
  )
}

function Thanks({ reference }: { reference: string }) {
  return (
    <div role="status" className="mx-auto max-w-[520px] space-y-5 rounded-3xl border border-border bg-cloud-dancer px-8 py-16 text-center">
      <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
      <h2 className="font-heading text-2xl font-semibold text-foreground">Thank you!</h2>
      <p className="text-sm text-muted-foreground">
        Your cart has been cleared. If you have any question about order{' '}
        <span className="font-semibold text-foreground">{reference}</span>, message us on WhatsApp.
      </p>
      <Link href="/shop" className={buttonVariants({ size: 'lg' })}>
        Continue Shopping
      </Link>
    </div>
  )
}

export function CheckoutClient() {
  const { items, count, subtotal, hydrated } = useCart()
  const [sent, setSent] = useState<SentOrder | null>(null)
  const [cleared, setCleared] = useState(false)

  if (!hydrated) return <CheckoutSkeleton />
  if (cleared && sent) return <Thanks reference={sent.reference} />
  if (items.length === 0) return <EmptyCart />

  const lines: OrderLine[] = items.map((item) => ({
    brand: item.product.brand,
    name: item.product.name,
    dimensions: item.variant.dimensions,
    thickness: item.variant.thickness,
    quantity: item.quantity,
    unitPrice: item.variant.price,
    lineTotal: item.lineTotal,
  }))

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
      {sent ? (
        <SentCard
          order={sent}
          onEdit={() => setSent(null)}
          onClear={() => {
            setCleared(true)
            cartActions.clear()
          }}
        />
      ) : (
        <CheckoutForm lines={lines} subtotal={subtotal} onSent={setSent} />
      )}
      <OrderSummary items={items} count={count} subtotal={subtotal} />
    </div>
  )
}
