'use client'

import { Dialog } from '@base-ui/react/dialog'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

/**
 * A slide-in panel (drawer) built on Base UI's Dialog.
 * It already handles: focus trap, Escape to close, click outside to close, locking page scroll,
 * hiding the rest of the page from screen readers, and returning focus when it closes.
 */
const Sheet = Dialog.Root
const SheetTrigger = Dialog.Trigger
const SheetClose = Dialog.Close
const SheetTitle = Dialog.Title
const SheetDescription = Dialog.Description

const sideClasses = {
  right:
    'top-0 right-0 h-full shadow-[-24px_0_64px_rgba(43,29,24,0.18)] data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full',
  bottom:
    'inset-x-0 bottom-0 max-h-[82svh] rounded-t-3xl shadow-[0_-24px_64px_rgba(43,29,24,0.18)] data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full',
} as const

type SheetContentProps = ComponentProps<typeof Dialog.Popup> & {
  side?: keyof typeof sideClasses
}

function SheetContent({ side = 'right', className, children, ...props }: SheetContentProps) {
  return (
    <Dialog.Portal>
      <Dialog.Backdrop className="fixed inset-0 z-40 bg-deep-espresso/50 backdrop-blur-sm transition-opacity duration-300 data-[starting-style]:opacity-0 data-[ending-style]:opacity-0" />
      <Dialog.Popup
        className={cn(
          'fixed z-50 flex flex-col bg-background outline-none transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
          sideClasses[side],
          className,
        )}
        {...props}
      >
        {children}
      </Dialog.Popup>
    </Dialog.Portal>
  )
}

export { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger }
