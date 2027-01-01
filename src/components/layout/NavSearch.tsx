'use client'

import { Search, X } from 'lucide-react'
import Form from 'next/form'
import { useEffect, useRef, useState } from 'react'

/** A plain GET form: submitting goes to /shop?q=... and the shop page does the searching. */
export function NavSearch() {
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full p-2.5 text-warm-taupe transition-all hover:bg-warm-taupe/10 hover:text-deep-espresso"
        aria-label="Open search"
      >
        <Search className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>
    )
  }

  return (
    // Below lg the search bar covers the whole header row, so it can never push the page wider.
    <Form
      action="/shop"
      role="search"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      className="max-lg:absolute max-lg:inset-x-0 max-lg:top-0 max-lg:z-10 max-lg:flex max-lg:h-[72px] max-lg:items-center max-lg:bg-cloud-dancer max-lg:px-5"
    >
      <div className="flex w-full items-center gap-2 rounded-full border border-warm-taupe/40 bg-white/80 px-4 py-1.5 shadow-sm backdrop-blur focus-within:border-baked-clay/60 lg:w-auto">
        <Search className="h-3.5 w-3.5 shrink-0 text-warm-taupe" aria-hidden="true" />
        <input
          ref={inputRef}
          type="search"
          name="q"
          maxLength={80}
          autoComplete="off"
          placeholder="Search products…"
          aria-label="Search products"
          className="min-w-0 flex-1 border-none bg-transparent text-sm text-deep-espresso outline-none placeholder:text-warm-taupe/60 lg:w-44 lg:flex-none"
        />
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="shrink-0 text-warm-taupe transition-colors hover:text-deep-espresso"
          aria-label="Close search"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </Form>
  )
}
