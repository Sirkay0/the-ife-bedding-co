import { z } from 'zod'
import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

export const CART_STORAGE_KEY = 'sisi-oni-cart'
export const MAX_LINE_QUANTITY = 20

/**
 * The cart only remembers WHICH variant and HOW MANY.
 * Name, price and photo always come from the catalog, so a price change can never leave a stale price in a customer's browser.
 */
const lineSchema = z.object({
  variantId: z.string().min(1),
  quantity: z.number().int().min(1).max(MAX_LINE_QUANTITY),
})
const persistedSchema = z.object({ lines: z.array(lineSchema) })

export type CartLine = z.infer<typeof lineSchema>

interface CartState {
  lines: CartLine[]
  isOpen: boolean
  add: (variantId: string, quantity?: number) => void
  setQuantity: (variantId: string, quantity: number) => void
  remove: (variantId: string) => void
  clear: () => void
  open: () => void
  close: () => void
}

function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) return 1
  return Math.min(MAX_LINE_QUANTITY, Math.max(1, Math.trunc(quantity)))
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,

      add: (variantId, quantity = 1) =>
        set((state) => {
          const exists = state.lines.some((line) => line.variantId === variantId)
          const lines = exists
            ? state.lines.map((line) =>
                line.variantId === variantId
                  ? { ...line, quantity: clampQuantity(line.quantity + quantity) }
                  : line,
              )
            : [...state.lines, { variantId, quantity: clampQuantity(quantity) }]
          return { lines, isOpen: true }
        }),

      setQuantity: (variantId, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((line) => line.variantId !== variantId)
              : state.lines.map((line) =>
                  line.variantId === variantId
                    ? { ...line, quantity: clampQuantity(quantity) }
                    : line,
                ),
        })),

      remove: (variantId) =>
        set((state) => ({ lines: state.lines.filter((line) => line.variantId !== variantId) })),

      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
    }),
    {
      name: CART_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // The server renders an empty cart. <CartHydrator /> loads the saved one after the page mounts,
      // which avoids a server/browser mismatch.
      skipHydration: true,
      partialize: (state) => ({ lines: state.lines }),
      // Never trust what is in storage: anything malformed is ignored.
      merge: (persisted, current) => {
        const parsed = persistedSchema.safeParse(persisted)
        return parsed.success ? { ...current, lines: parsed.data.lines } : current
      },
    },
  ),
)

/** Call these from anywhere (event handlers). They never cause re-renders by themselves. */
export const cartActions = {
  add: (variantId: string, quantity?: number) => useCartStore.getState().add(variantId, quantity),
  setQuantity: (variantId: string, quantity: number) =>
    useCartStore.getState().setQuantity(variantId, quantity),
  remove: (variantId: string) => useCartStore.getState().remove(variantId),
  clear: () => useCartStore.getState().clear(),
  open: () => useCartStore.getState().open(),
  close: () => useCartStore.getState().close(),
}
