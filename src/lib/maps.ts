import { ADDRESS_LINE, SITE } from '@/config/site'

/** Opens the showroom in Google Maps. */
export const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${ADDRESS_LINE}, ${SITE.contact.address.country}`,
)}`
