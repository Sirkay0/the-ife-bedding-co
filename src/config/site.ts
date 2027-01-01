/**
 * Single source of truth for business details.
 * Change a value here and it updates everywhere (navbar, footer, checkout, WhatsApp links, metadata).
 */
export const SITE = {
  name: 'Sisi Oni Mattress',
  tagline: 'Premium Sleep, Nigerian Homes',
  description:
    'Orthopedic and semi-orthopedic mattresses, pillows and bedding from Green Earth, Prestige and Vono. Delivery across Nigeria.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_NG',
  contact: {
    // International format without "+", as wa.me requires.
    whatsapp: '2349037618972',
    whatsappDisplay: '+234 903 761 8972',
    email: 'kayodeolamilakan2019@gmail.com',
    hours: 'Open 24 hours',
    address: {
      street: 'No. 52 Jatula Street',
      area: 'Orimerunmu',
      state: 'Ogun State',
      country: 'Nigeria',
    },
  },
  socials: {
    instagram: 'https://www.instagram.com/sisi_oni_mattress',
    tiktok: 'https://www.tiktok.com/@sisionimattress',
    facebook: 'https://www.facebook.com/share/1HSbGr2u3Y/',
  },
  delivery: {
    summary:
      'Nationwide delivery. The delivery fee is not included in the price and is confirmed on WhatsApp.',
  },
} as const

export const ADDRESS_LINE = `${SITE.contact.address.street}, ${SITE.contact.address.area}, ${SITE.contact.address.state}`
