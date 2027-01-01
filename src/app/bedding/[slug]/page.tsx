import { notFound } from 'next/navigation'
import { productMetadata } from '@/components/product/product-metadata'
import { ProductPage } from '@/components/product/ProductPage'
import { getProduct, getProductParams } from '@/lib/catalog'

type Props = { params: Promise<{ slug: string }> }

// Unknown products return a real 404 instead of rendering on demand.
export const dynamicParams = false

// Bedding has no brand in its URL.
export function generateStaticParams() {
  return getProductParams('bedding').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const product = getProduct('bedding', slug)
  return product ? productMetadata(product) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const product = getProduct('bedding', slug)
  if (!product) notFound()
  return <ProductPage product={product} />
}
