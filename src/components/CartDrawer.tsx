'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useCart } from '@/context/CartContext'
import { CoverImage } from '@/components/myImage'

// ─── Currency formatter ───────────────────────────────────────────────────────

const fmt = (n: number) =>
  '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 0 })

// ─── CartDrawer ───────────────────────────────────────────────────────────────

export default function CartDrawer() {
  const { items, isDrawerOpen, closeDrawer, updateQuantity, removeItem, totalItems, subtotal } =
    useCart()

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={closeDrawer}
        aria-hidden="true"
        className={`
          fixed inset-0 z-40 bg-deep-espresso/50 backdrop-blur-sm
          transition-opacity duration-300
          ${isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      />

      {/* Drawer panel */}
      <aside
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
        className={`
          fixed top-0 right-0 z-50 h-full w-full max-w-[420px]
          bg-cloud-dancer flex flex-col
          shadow-[-24px_0_64px_rgba(43,29,24,0.18)]
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#8C7A70]/20 shrink-0">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-baked-clay" />
            <span className="font-heading text-xl font-semibold text-deep-espresso tracking-tight">
              Your Cart
            </span>
            {totalItems > 0 && (
              <span className="bg-baked-clay text-cloud-dancer text-[11px] font-bold px-2 py-0.5 rounded-full">
                {totalItems}
              </span>
            )}
          </div>
          <button
            onClick={closeDrawer}
            className="p-2 rounded-full hover:bg-[#8C7A70]/10 text-warm-taupe hover:text-deep-espresso transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items list or empty state */}
        <div className="flex-1 overflow-y-auto">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-5 px-8 text-center">
              <div className="w-20 h-20 rounded-full bg-[#EFECE6] flex items-center justify-center">
                <ShoppingBag className="w-9 h-9 text-warm-taupe" />
              </div>
              <div>
                <p className="font-heading text-xl text-deep-espresso mb-1.5">Your cart is empty</p>
                <p className="text-sm text-warm-taupe">
                  Discover our collection of premium mattresses, pillows, and bedding.
                </p>
              </div>
              <button
                onClick={closeDrawer}
                className="px-6 py-3 bg-baked-clay text-cloud-dancer text-sm font-semibold rounded-full hover:bg-[#b05a43] transition-colors"
              >
                Shop Collections
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#8C7A70]/12 px-4 py-2">
              {items.map((item) => (
                <li key={item.variantId} className="py-4 flex gap-4">
                  {/* Product image */}
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 bg-[#EFECE6]">
                    <CoverImage
                      src={item.image}
                      fallbackSrc={item.fallbackImage}
                      alt={`${item.productName} (${item.sizeLabel})`}
                      sizes="80px"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-warm-taupe mb-0.5">
                      {item.brand}
                    </p>
                    <p className="text-sm font-semibold text-deep-espresso leading-snug mb-1 truncate">
                      {item.productName}
                    </p>
                    <p className="text-xs text-warm-taupe mb-0.5">
                      {item.sizeLabel} · {item.thickness}
                    </p>
                    <p className="text-sm font-bold text-baked-clay">{fmt(item.price)}</p>

                    {/* Qty controls */}
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1 bg-[#EFECE6] rounded-full px-1 py-0.5">
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          className="p-1 rounded-full hover:bg-[#8C7A70]/20 transition-colors text-deep-espresso"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-deep-espresso">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          className="p-1 rounded-full hover:bg-[#8C7A70]/20 transition-colors text-deep-espresso"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Line total */}
                      <span className="text-xs text-warm-taupe ml-auto">
                        {fmt(item.price * item.quantity)}
                      </span>

                      <button
                        onClick={() => removeItem(item.variantId)}
                        className="p-1.5 rounded-full text-warm-taupe hover:text-red-500 hover:bg-red-50 transition-colors"
                        aria-label={`Remove ${item.productName} from cart`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — subtotal + CTA */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-[#8C7A70]/20 px-6 py-5 space-y-3">
            {/* Trust strip */}
            <div className="flex items-center justify-center gap-3 py-2 bg-[#EFECE6]/60 rounded-xl text-[11px] text-warm-taupe font-medium">
              <span>🔒 Secure Order</span>
              <span className="w-px h-3 bg-[#8C7A70]/30" />
              <span>🚚 Nationwide Delivery</span>
              <span className="w-px h-3 bg-[#8C7A70]/30" />
              <span>💬 WhatsApp Checkout</span>
            </div>

            {/* Subtotal */}
            <div className="flex items-center justify-between">
              <span className="text-sm text-warm-taupe font-medium">Subtotal</span>
              <span className="font-heading text-xl font-bold text-deep-espresso">{fmt(subtotal)}</span>
            </div>
            <p className="text-xs text-warm-taupe/70">Delivery fee calculated at checkout</p>

            {/* Checkout CTA */}
            <Link
              href="/checkout"
              onClick={closeDrawer}
              className="
                flex items-center justify-center gap-2
                w-full py-4 rounded-full
                bg-baked-clay text-cloud-dancer
                font-semibold text-sm
                hover:bg-[#b05a43] transition-colors
                shadow-[0_4px_16px_rgba(200,107,83,0.32)]
              "
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>

            {/* Continue shopping */}
            <button
              onClick={closeDrawer}
              className="w-full text-center text-sm text-warm-taupe hover:text-baked-clay transition-colors py-1"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
