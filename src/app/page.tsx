import { BestSellers } from '@/components/home/BestSellers'
import { BrandNarrative } from '@/components/home/BrandNarrative'
import { CategoryGrid } from '@/components/home/CategoryGrid'
import { Hero } from '@/components/home/Hero'
import { JsonLd } from '@/components/seo/JsonLd'
import { SITE } from '@/config/site'

const WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
]

// Helps Google show the business in search results and maps.
const businessData = {
  '@context': 'https://schema.org',
  '@type': 'FurnitureStore',
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  image: `${SITE.url}/hero-bedroom.jpg`,
  telephone: `+${SITE.contact.whatsapp}`,
  email: SITE.contact.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.contact.address.street,
    addressLocality: SITE.contact.address.area,
    addressRegion: SITE.contact.address.state,
    addressCountry: 'NG',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: WEEK,
    opens: '00:00',
    closes: '23:59',
  },
  sameAs: Object.values(SITE.socials),
}

export default function HomePage() {
  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-none">
      <JsonLd data={businessData} />
      <Hero />
      <CategoryGrid />
      <BestSellers />
      <BrandNarrative />
    </main>
  )
}

