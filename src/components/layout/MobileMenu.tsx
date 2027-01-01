'use client'

import { ArrowRight, ChevronDown, Menu, Phone, Sparkles, X } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import type { NavItem } from '@/components/layout/nav-data'
import { Sheet, SheetClose, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { SITE } from '@/config/site'
import { whatsappUrl } from '@/lib/whatsapp'

export function MobileMenu({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="ml-1 rounded-full p-2.5 text-warm-taupe transition-all hover:bg-warm-taupe/10 hover:text-deep-espresso lg:hidden"
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={open}
      >
        <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-[340px] max-w-full lg:hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-warm-taupe/20 px-6 py-5">
            <SheetTitle className="font-heading text-xl font-semibold tracking-tight text-deep-espresso">
              {SITE.name}
            </SheetTitle>
            <SheetClose
              className="rounded-full p-2 text-warm-taupe transition-colors hover:bg-warm-taupe/10 hover:text-deep-espresso"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </SheetClose>
          </div>

          {/* Links. <details name="..."> is a native accordion: only one section is open at a time. */}
          <nav aria-label="Mobile navigation" className="flex-1 space-y-1 overflow-y-auto px-4 py-4">
            {items.map((item) => (
              <details key={item.label} name="mobile-nav" className="group/item">
                <summary className="flex w-full cursor-pointer list-none items-center justify-between rounded-xl px-4 py-3.5 text-sm font-semibold text-deep-espresso transition-colors hover:bg-warm-taupe/10 [&::-webkit-details-marker]:hidden">
                  {item.label}
                  <ChevronDown
                    className="h-4 w-4 text-warm-taupe transition-transform duration-200 group-open/item:rotate-180"
                    aria-hidden="true"
                  />
                </summary>

                <div className="mb-2 ml-4 mt-1 space-y-3 border-l-2 border-warm-taupe/20 pl-4">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="flex items-center gap-2 py-1.5 text-sm font-semibold text-baked-clay"
                  >
                    View all {item.label}
                  </Link>
                  {item.columns.map((column) => (
                    <div key={column.heading}>
                      <p className="mb-1.5 text-[10px] font-bold uppercase tracking-widest text-warm-taupe">
                        {column.heading}
                      </p>
                      {column.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={close}
                          className="flex items-center gap-2 py-1.5 text-sm font-medium text-deep-espresso/80 transition-colors hover:text-baked-clay"
                        >
                          <ArrowRight className="h-3 w-3 text-baked-clay opacity-60" aria-hidden="true" />
                          {link.label}
                          {link.badge && (
                            <span className="rounded-full bg-baked-clay/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-baked-clay">
                              {link.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </details>
            ))}
          </nav>

          {/* Footer actions */}
          <div className="space-y-3 border-t border-warm-taupe/20 px-6 py-6">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 text-sm font-medium text-warm-taupe transition-colors hover:text-deep-espresso"
            >
              <Phone className="h-4 w-4" aria-hidden="true" /> Customer Support
            </a>
            <Link
              href="/shop"
              onClick={close}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-baked-clay py-3.5 text-sm font-semibold text-cloud-dancer transition-colors hover:bg-baked-clay-dark"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" /> Shop All Collections
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
