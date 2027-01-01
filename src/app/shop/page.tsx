import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'
import { CatalogView } from '@/components/shop/CatalogView'
import type { SearchParamsProp } from '@/components/shop/catalog-pages'
import { parseShopParams, shopHref } from '@/lib/shop-params'

export async function generateMetadata({ searchParams }: SearchParamsProp): Promise<Metadata> {
  const params = parseShopParams(await searchParams)
  const filtered =
    params.brand.length > 0 || params.type.length > 0 || params.q !== '' || params.sort !== 'featured'

  return {
    title: params.q ? `Search: ${params.q}` : 'All Products',
    description:
      'Browse every mattress, pillow and bedding product from Green Earth, Prestige and Vono. Delivered nationwide.',
    alternates: { canonical: '/shop' },
    robots: filtered ? { index: false, follow: true } : undefined,
  }
}

export default async function ShopPage({ searchParams }: SearchParamsProp) {
  const params = parseShopParams(await searchParams)

  // Old links such as /shop?category=pillows now live at /pillows.
  if (params.category !== 'all') {
    permanentRedirect(shopHref({ ...params, category: 'all' }, `/${params.category}`))
  }

  return (
    <CatalogView
      params={params}
      basePath="/shop"
      heading="Our Collections"
      intro="Green Earth, Prestige & Vono: every mattress, pillow and bedding piece we carry, in one place."
    />
  )
}
