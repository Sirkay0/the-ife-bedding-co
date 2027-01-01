import type { Product, ProductVariant } from '@/types/product'

export interface SizeGroup {
  sizeLabel: string
  dimensions: string
  variants: ProductVariant[]
}

/** Groups variants by size ("6×6 ft"), keeping the order they are declared in. */
export function groupBySize(variants: ProductVariant[]): SizeGroup[] {
  const groups = new Map<string, SizeGroup>()
  for (const variant of variants) {
    const group = groups.get(variant.sizeLabel)
    if (group) group.variants.push(variant)
    else
      groups.set(variant.sizeLabel, {
        sizeLabel: variant.sizeLabel,
        dimensions: variant.dimensions,
        variants: [variant],
      })
  }
  return [...groups.values()]
}

/** The size selected when a product page opens: 6×6 ft if the product has it, otherwise the first. */
export function defaultVariant(product: Product): ProductVariant {
  return (
    product.variants.find((variant) => variant.sizeLabel.startsWith('6×6')) ?? product.variants[0]
  )
}

/** When the customer picks a new size, keep their thickness if that size offers it. */
export function variantForSize(
  groups: SizeGroup[],
  sizeLabel: string,
  currentThickness: string,
): ProductVariant | undefined {
  const group = groups.find((item) => item.sizeLabel === sizeLabel)
  return group?.variants.find((variant) => variant.thickness === currentThickness) ?? group?.variants[0]
}

/** "10-Year Manufacturer Warranty." -> "10-Year Warranty". Falls back to a generic label. */
export function warrantyLabel(product: Product): string {
  const match = product.warrantyInfo?.match(/(\d+)-(year|month)/i)
  if (!match) return 'Manufacturer Warranty'
  const unit = match[2].toLowerCase() === 'year' ? 'Year' : 'Month'
  return `${match[1]}-${unit} Warranty`
}

/** "6×6 ft · 10 inches". Pillows have "Standard" for both, so it is shown once. */
export function variantLabel(variant: ProductVariant): string {
  return variant.sizeLabel === variant.thickness
    ? variant.sizeLabel
    : `${variant.sizeLabel} · ${variant.thickness}`
}
