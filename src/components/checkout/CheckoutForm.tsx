'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import {
  buildOrderMessage,
  checkoutSchema,
  createOrderReference,
  NIGERIAN_STATES,
  type CheckoutInput,
  type CheckoutValues,
  type OrderLine,
} from '@/lib/checkout'
import { formatNaira } from '@/lib/format'
import { whatsappUrl } from '@/lib/whatsapp'

interface CheckoutFormProps {
  lines: OrderLine[]
  subtotal: number
  /** Called after the WhatsApp message has been built and opened. */
  onSent: (order: { reference: string; url: string }) => void
}

const inputClass = (hasError: boolean) =>
  `w-full rounded-xl border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-warm-taupe/60 focus-visible:ring-2 focus-visible:ring-primary/20 ${
    hasError ? 'border-red-500 focus:border-red-500' : 'border-border focus:border-primary'
  }`

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string
  label: string
  error?: string
  optional?: boolean
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-bold uppercase tracking-wider text-foreground">
        {label}{' '}
        {optional ? (
          <span className="font-normal normal-case text-warm-taupe">(Optional)</span>
        ) : (
          <span className="text-baked-clay" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export function CheckoutForm({ lines, subtotal, onSent }: CheckoutFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput, unknown, CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { fullName: '', phone: '', state: 'Lagos', city: '', streetAddress: '', orderNote: '' },
  })

  const submit = handleSubmit((customer) => {
    const reference = createOrderReference()
    const url = whatsappUrl(buildOrderMessage({ customer, lines, subtotal, reference }))
    // Some phones block pop-ups that open after validation, so the confirmation screen also has a button.
    window.open(url, '_blank', 'noopener,noreferrer')
    onSent({ reference, url })
  })

  const describe = (name: keyof CheckoutInput) => ({
    'aria-invalid': errors[name] ? (true as const) : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form
      onSubmit={submit}
      noValidate
      className="space-y-6 rounded-3xl border border-border bg-cloud-dancer p-6 shadow-sm sm:p-8 lg:col-span-7"
    >
      <h2 className="font-heading text-2xl font-semibold text-foreground">Delivery Information</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Field id="fullName" label="Full Name" error={errors.fullName?.message}>
            <input
              id="fullName"
              type="text"
              autoComplete="name"
              placeholder="e.g. Adebayo Ogunleye"
              className={inputClass(!!errors.fullName)}
              {...describe('fullName')}
              {...register('fullName')}
            />
          </Field>
        </div>

        <Field id="phone" label="Phone Number (WhatsApp)" error={errors.phone?.message}>
          <input
            id="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. 0803 123 4567"
            className={inputClass(!!errors.phone)}
            {...describe('phone')}
            {...register('phone')}
          />
        </Field>

        <Field id="state" label="State" error={errors.state?.message}>
          <select
            id="state"
            autoComplete="address-level1"
            className={inputClass(!!errors.state)}
            {...describe('state')}
            {...register('state')}
          >
            {NIGERIAN_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </Field>

        <div className="sm:col-span-2">
          <Field id="city" label="City / Area" error={errors.city?.message}>
            <input
              id="city"
              type="text"
              autoComplete="address-level2"
              placeholder="e.g. Lekki Phase 1, Ikeja GRA, Wuse II"
              className={inputClass(!!errors.city)}
              {...describe('city')}
              {...register('city')}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="streetAddress" label="Delivery Street Address" error={errors.streetAddress?.message}>
            <input
              id="streetAddress"
              type="text"
              autoComplete="street-address"
              placeholder="House number, street name, estate or nearest landmark"
              className={inputClass(!!errors.streetAddress)}
              {...describe('streetAddress')}
              {...register('streetAddress')}
            />
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field id="orderNote" label="Order Note" optional error={errors.orderNote?.message}>
            <textarea
              id="orderNote"
              rows={3}
              placeholder="Preferred delivery day, gate code, or any questions for our team..."
              className={`${inputClass(!!errors.orderNote)} resize-none`}
              {...describe('orderNote')}
              {...register('orderNote')}
            />
          </Field>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-4 text-sm font-semibold tracking-wide text-white shadow-[0_4px_20px_rgba(37,211,102,0.3)] transition-colors hover:bg-[#1fb857] disabled:opacity-60"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Complete Order via WhatsApp — {formatNaira(subtotal)}
        </button>
        <p className="text-center text-[11px] text-muted-foreground">
          No online payment is taken here. Our team confirms availability, the delivery fee and the
          delivery time with you on WhatsApp.
        </p>
      </div>
    </form>
  )
}
