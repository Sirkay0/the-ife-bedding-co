import { z } from 'zod'
import { BRANDS, SHOP_CATEGORIES, SORTS, SUB_TYPES } from '@/lib/taxonomy'

/** The shape Next.js gives a page for `searchParams`. */
export type RawSearchParams = Record<string, string | string[] | undefined>

/** Accepts "?x=a", "?x=a&x=b" or nothing, and keeps only values from the allowed list. */
function listOf<const T extends readonly [string, ...string[]]>(allowed: T) {
  return z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((value) => (value === undefined ? [] : Array.isArray(value) ? value : [value]))
    .transform((values) =>
      values.filter((value): value is T[number] => (allowed as readonly string[]).includes(value)),
    )
}

/** Anything invalid in the URL quietly falls back to a safe default. Nothing can crash the page. */
export const shopParamsSchema = z.object({
  category: z.enum(SHOP_CATEGORIES).catch('all'),
  brand: listOf(BRANDS).catch([]),
  type: listOf(SUB_TYPES).catch([]),
  sort: z.enum(SORTS).catch('featured'),
  q: z.string().trim().max(80).catch(''),
})

export type ShopParams = z.infer<typeof shopParamsSchema>

export function parseShopParams(raw: RawSearchParams): ShopParams {
  return shopParamsSchema.parse(raw)
}

/** Builds a clean URL, leaving out anything that is just the default. */
export function shopHref(params: Partial<ShopParams> = {}, basePath = '/shop'): string {
  const search = new URLSearchParams()
  if (params.category && params.category !== 'all') search.set('category', params.category)
  for (const brand of params.brand ?? []) search.append('brand', brand)
  for (const type of params.type ?? []) search.append('type', type)
  if (params.sort && params.sort !== 'featured') search.set('sort', params.sort)
  if (params.q) search.set('q', params.q)
  const query = search.toString()
  return query ? `${basePath}?${query}` : basePath
}
