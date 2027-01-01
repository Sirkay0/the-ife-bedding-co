import { CategoryPage, categoryMetadata, type SearchParamsProp } from '@/components/shop/catalog-pages'

export function generateMetadata(props: SearchParamsProp) {
  return categoryMetadata('mattresses', props)
}

export default function Page({ searchParams }: SearchParamsProp) {
  return <CategoryPage category="mattresses" searchParams={searchParams} />
}
