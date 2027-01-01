'use client'

import { Minus, Plus } from 'lucide-react'
import { MAX_LINE_QUANTITY } from '@/stores/cart-store'

const stepButton =
  'relative rounded-full p-1 text-deep-espresso transition-colors hover:bg-warm-taupe/20 disabled:opacity-40 disabled:hover:bg-transparent after:absolute after:-inset-1.5'

interface QuantityStepperProps {
  quantity: number
  /** Product name, used for screen-reader labels. */
  label: string
  onChange: (next: number) => void
}

/** The pill with − and +. Going below 1 asks the parent to remove the item. */
export function QuantityStepper({ quantity, label, onChange }: QuantityStepperProps) {
  return (
    <div className="flex items-center gap-1 rounded-full bg-muted px-1 py-0.5">
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        className={stepButton}
        aria-label={`Decrease quantity of ${label}`}
      >
        <Minus className="h-3 w-3" aria-hidden="true" />
      </button>
      <span className="w-5 text-center text-sm font-semibold text-deep-espresso" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= MAX_LINE_QUANTITY}
        className={stepButton}
        aria-label={`Increase quantity of ${label}`}
      >
        <Plus className="h-3 w-3" aria-hidden="true" />
      </button>
    </div>
  )
}
