'use client'

import { useState } from 'react'
import Link from 'next/link'
import { CoverImage } from '@/components/myImage'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from 'lucide-react'
import Navbar from '@/components/homepage/navbar'
import { useCart } from '@/context/CartContext'

// ─── Constants ────────────────────────────────────────────────────────────────

const WHATSAPP_NUMBER = '2349037618972'

const NIGERIAN_STATES = [
  'Lagos',
  'FCT Abuja',
  'Ogun',
  'Oyo',
  'Osun',
  'Ondo',
  'Ekiti',
  'Rivers',
  'Anambra',
  'Enugu',
  'Delta',
  'Edo',
  'Kaduna',
  'Kano',
  'Kwara',
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Ebonyi',
  'Gombe',
  'Imo',
  'Jigawa',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Nasarawa',
  'Niger',
  'Plateau',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
]

function fmt(n: number) {
  return '₦' + n.toLocaleString('en-NG')
}

interface CustomerForm {
  fullName: string
  phone: string
  state: string
  city: string
  streetAddress: string
  orderNote: string
}

type FormErrors = Partial<Record<keyof CustomerForm, string>>

// ─── Checkout Page ────────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const { items, subtotal, totalItems, updateQuantity, removeItem } = useCart()

  const [form, setForm] = useState<CustomerForm>({
    fullName: '',
    phone: '',
    state: 'Lagos',
    city: '',
    streetAddress: '',
    orderNote: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)

  const updateField = (field: keyof CustomerForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): boolean => {
    const next: FormErrors = {}
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.'
    }
    const cleanPhone = form.phone.replace(/[\s()-]/g, '')
    if (!cleanPhone || cleanPhone.length < 10) {
      next.phone = 'Please enter a valid Nigerian phone number (e.g. 0801 234 5678).'
    }
    if (!form.state.trim()) {
      next.state = 'Please select your delivery state.'
    }
    if (!form.city.trim()) {
      next.city = 'Please enter your city or area (e.g. Lekki, Ikeja, Wuse II).'
    }
    if (!form.streetAddress.trim() || form.streetAddress.trim().length < 5) {
      next.streetAddress = 'Please enter a detailed delivery street address.'
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const buildWhatsAppMessage = () => {
    const lines = [
      'Hello The Ife Bedding Co.! 🛏️',
      '',
      '*NEW ORDER REQUEST*',
      `Customer: ${form.fullName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Delivery Location: ${form.streetAddress.trim()}, ${form.city.trim()}, ${form.state.trim()} State`,
      '',
      '*Order Items:*',
      ...items.map((item, idx) => {
        const lineTotal = item.price * item.quantity
        return [
          `${idx + 1}. ${item.brand} — ${item.productName}`,
          `   Size: ${item.dimensions} | Option: ${item.thickness}`,
          `   Qty: ${item.quantity} × ${fmt(item.price)} = ${fmt(lineTotal)}`,
        ].join('\n')
      }),
      '',
      `*Subtotal (${totalItems} ${totalItems === 1 ? 'item' : 'items'}): ${fmt(subtotal)}*`,
    ]

    if (form.orderNote.trim()) {
      lines.push('', `Order Note: ${form.orderNote.trim()}`)
    }

    lines.push('', 'Please confirm availability and delivery timeline. Thank you!')
    return lines.join('\n')
  }

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault()
    if (items.length === 0) return
    if (!validate()) return

    const message = buildWhatsAppMessage()
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    setSubmittedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="max-w-[1280px] mx-auto px-5 xl:px-8 py-10 lg:py-14">
        {/* Back link */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground hover:text-primary transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Collections
        </Link>

        {/* Page Title */}
        <div className="mb-10 pb-6 border-b border-border">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground mb-2">
            The Ife Bedding Co.
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-foreground leading-[1.1]">
            Complete Your{' '}
            <span className="
              relative inline-block
              before:absolute before:-bottom-1 before:left-0 before:w-full before:h-[2px]
              before:bg-gradient-to-r before:from-primary before:to-accent
              before:rounded-full
            ">
              Order
            </span>
          </h1>
          <p className="text-sm text-muted-foreground mt-3 max-w-[540px]">
            Review your selected bedding items and enter your delivery details. Your itemized order summary will open directly in WhatsApp for instant confirmation.
          </p>
        </div>

        {/* Empty cart state */}
        {items.length === 0 ? (
          <div className="max-w-[520px] mx-auto py-16 text-center space-y-5 bg-cloud-dancer border border-border rounded-3xl px-8">
            <div className="w-16 h-16 rounded-full bg-[#EFECE6] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-7 h-7 text-warm-taupe" />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-foreground mb-2">
                Your shopping bag is empty
              </h2>
              <p className="text-sm text-muted-foreground">
                Add a mattress, pillow, or bedding set from our catalog to proceed with WhatsApp checkout.
              </p>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-baked-clay text-cloud-dancer text-sm font-semibold hover:bg-[#b05a43] transition-colors shadow-[0_4px_16px_rgba(200,107,83,0.28)]"
            >
              Explore Our Collections <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* ── LEFT COLUMN: Customer Delivery Form (7 cols) ── */}
            <form
              onSubmit={handleCompleteOrder}
              noValidate
              className="lg:col-span-7 bg-cloud-dancer border border-border rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm"
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary mb-1">
                  Step 1 of 1
                </p>
                <h2 className="font-heading text-2xl font-semibold text-foreground">
                  Delivery Information
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Full Name <span className="text-baked-clay">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Adebayo Ogunleye"
                    className={`w-full px-4 py-3 rounded-xl bg-background border text-sm text-foreground placeholder:text-warm-taupe/60 outline-none transition-colors ${
                      errors.fullName ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.fullName}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Phone Number (WhatsApp) <span className="text-baked-clay">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className={`w-full px-4 py-3 rounded-xl bg-background border text-sm text-foreground placeholder:text-warm-taupe/60 outline-none transition-colors ${
                      errors.phone ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.phone}</p>
                  )}
                </div>

                {/* State */}
                <div>
                  <label htmlFor="state" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    State <span className="text-baked-clay">*</span>
                  </label>
                  <select
                    id="state"
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl bg-background border text-sm text-foreground outline-none transition-colors ${
                      errors.state ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
                    }`}
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.state}</p>
                  )}
                </div>

                {/* City / Area */}
                <div className="sm:col-span-2">
                  <label htmlFor="city" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    City / Area <span className="text-baked-clay">*</span>
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="e.g. Lekki Phase 1, Ikeja GRA, Wuse II"
                    className={`w-full px-4 py-3 rounded-xl bg-background border text-sm text-foreground placeholder:text-warm-taupe/60 outline-none transition-colors ${
                      errors.city ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.city}</p>
                  )}
                </div>

                {/* Delivery Street Address */}
                <div className="sm:col-span-2">
                  <label htmlFor="streetAddress" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Delivery Street Address <span className="text-baked-clay">*</span>
                  </label>
                  <input
                    id="streetAddress"
                    type="text"
                    value={form.streetAddress}
                    onChange={(e) => updateField('streetAddress', e.target.value)}
                    placeholder="House number, street name, estate or nearest landmark"
                    className={`w-full px-4 py-3 rounded-xl bg-background border text-sm text-foreground placeholder:text-warm-taupe/60 outline-none transition-colors ${
                      errors.streetAddress ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
                    }`}
                  />
                  {errors.streetAddress && (
                    <p className="text-xs text-red-600 mt-1.5 font-medium">{errors.streetAddress}</p>
                  )}
                </div>

                {/* Optional Order Note */}
                <div className="sm:col-span-2">
                  <label htmlFor="orderNote" className="block text-xs font-bold uppercase tracking-wider text-foreground mb-2">
                    Order Note <span className="text-warm-taupe font-normal normal-case">(Optional)</span>
                  </label>
                  <textarea
                    id="orderNote"
                    rows={3}
                    value={form.orderNote}
                    onChange={(e) => updateField('orderNote', e.target.value)}
                    placeholder="Preferred delivery day, gate code, or any questions for our sleep team..."
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary text-sm text-foreground placeholder:text-warm-taupe/60 outline-none transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 space-y-3">
                <button
                  type="submit"
                  className="
                    w-full flex items-center justify-center gap-2.5
                    py-4 px-6 rounded-full
                    bg-[#25D366] hover:bg-[#1fb857] text-white
                    font-semibold text-sm tracking-wide
                    transition-colors shadow-[0_4px_20px_rgba(37,211,102,0.3)]
                  "
                >
                  <MessageCircle className="w-4 h-4" />
                  Complete Order via WhatsApp — {fmt(subtotal)}
                </button>

                <p className="text-[11px] text-center text-muted-foreground">
                  No online payment required yet. Confirm dispatch and delivery options directly with our team on WhatsApp.
                </p>
              </div>

              {/* Post-submit fallback link if popup blocker interfered */}
              {submittedUrl && (
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs text-emerald-900 space-y-1">
                    <p className="font-bold">Your WhatsApp order summary is ready!</p>
                    <p>
                      If WhatsApp did not open automatically,{' '}
                      <a
                        href={submittedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold hover:text-emerald-950"
                      >
                        click here to send your order on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                </div>
              )}
            </form>

            {/* ── RIGHT COLUMN: Order Summary (5 cols) ── */}
            <aside className="lg:col-span-5 bg-cloud-dancer border border-border rounded-3xl p-6 sm:p-7 space-y-6 lg:sticky lg:top-24 shadow-sm">
              <div className="flex items-center justify-between pb-4 border-b border-border">
                <h2 className="font-heading text-xl font-semibold text-foreground"> 
                  Order Summary
                </h2>
                <span className="text-xs font-semibold text-muted-foreground">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'}
                </span>
              </div>

              {/* Line items */}
              <ul className="divide-y divide-border/70 max-h-[420px] overflow-y-auto pr-1">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity
                  return (
                    <li key={item.variantId} className="py-4 first:pt-0 last:pb-0 flex gap-3.5">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-[#EFECE6] border border-border/50">
                        <CoverImage
                          src={item.image}
                          fallbackSrc={item.fallbackImage}
                          alt={`${item.productName} (${item.sizeLabel})`}
                          sizes="64px"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-warm-taupe">
                          {item.brand}
                        </p>
                        <p className="text-sm font-semibold text-foreground truncate">
                          {item.productName}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {item.dimensions} · {item.thickness}
                        </p>

                        <div className="flex items-center justify-between gap-2 mt-2.5">
                          <div className="flex items-center gap-1 bg-[#EFECE6] rounded-full px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                              className="p-1 rounded-full hover:bg-[#8C7A70]/20 text-deep-espresso transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-5 text-center text-xs font-semibold text-deep-espresso">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                              className="p-1 rounded-full hover:bg-[#8C7A70]/20 text-deep-espresso transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold text-foreground">
                              {fmt(lineTotal)}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeItem(item.variantId)}
                              className="p-1 rounded-full text-warm-taupe hover:text-red-500 transition-colors"
                              aria-label={`Remove ${item.productName}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ul>

              {/* Totals */}
              <div className="pt-4 border-t border-border space-y-2.5">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-foreground">{fmt(subtotal)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>Delivery</span>
                  <span className="font-medium text-emerald-700">Confirmed on WhatsApp</span>
                </div>
                <div className="flex items-baseline justify-between pt-3 border-t border-border">
                  <span className="text-sm font-semibold text-foreground">Grand Subtotal</span>
                  <span className="font-heading text-2xl font-bold text-deep-espresso">
                    {fmt(subtotal)}
                  </span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-2 pt-2 text-center border-t border-border/60">
                <div className="flex flex-col items-center gap-1 pt-2">
                  <Truck className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-semibold text-foreground">Lagos &amp; Abuja</span>
                </div>
                <div className="flex flex-col items-center gap-1 pt-2 border-x border-border/60">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-semibold text-foreground">100% Genuine</span>
                </div>
                <div className="flex flex-col items-center gap-1 pt-2">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[10px] font-semibold text-foreground">Nationwide</span>
                </div>
              </div>
            </aside>

          </div>
        )}
      </main>
    </div>
  )
}
