import { notFound } from 'next/navigation'
import { productMetadata } from '@/components/product/product-metadata'
import { ProductPage } from '@/components/product/ProductPage'
import { getProduct, getProductParams } from '@/lib/catalog'

type Props = { params: Promise<{ brand: string; slug: string }> }

// Unknown products return a real 404 instead of rendering on demand.
export const dynamicParams = false

export function generateStaticParams() {
  return getProductParams('mattresses')
}

export async function generateMetadata({ params }: Props) {
  const { brand, slug } = await params
  const product = getProduct('mattresses', slug, brand)
  return product ? productMetadata(product) : {}
}

export default async function Page({ params }: Props) {
  const { brand, slug } = await params
  const product = getProduct('mattresses', slug, brand)
  if (!product) notFound()
  return <ProductPage product={product} />
}
