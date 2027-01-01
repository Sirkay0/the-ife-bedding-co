import type { Metadata } from 'next'
import { CatalogView } from '@/components/shop/CatalogView'
import { CATEGORY_COPY } from '@/components/shop/category-copy'
import { parseShopParams, type RawSearchParams } from '@/lib/shop-params'
import type { Category } from '@/types/product'

export type SearchParamsProp = { searchParams: Promise<RawSearchParams> }

const isFiltered = (params: ReturnType<typeof parseShopParams>) =>
  params.brand.length > 0 || params.type.length > 0 || params.q !== '' || params.sort !== 'featured'

/** Filtered and sorted URLs are not indexed: they would be near-duplicates of the main page. */
export async function categoryMetadata(
  category: Category,
  { searchParams }: SearchParamsProp,
): Promise<Metadata> {
  const params = parseShopParams(await searchParams)
  const copy = CATEGORY_COPY[category]
  return {
    title: copy.title,
    description: copy.description,
    alternates: { canonical: `/${category}` },
    robots: isFiltered(params) ? { index: false, follow: true } : undefined,
  }
}

export async function CategoryPage({
  category,
  searchParams,
}: SearchParamsProp & { category: Category }) {
  // The category comes from the page, never from the URL.
  const params = { ...parseShopParams(await searchParams), category }
  const copy = CATEGORY_COPY[category]
  return (
    <CatalogView
      params={params}
      basePath={`/${category}`}
      heading={copy.heading}
      intro={copy.intro}
    />
  )
}
