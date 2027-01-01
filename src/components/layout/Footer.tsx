import Link from 'next/link'
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa6'
import { ADDRESS_LINE, SITE } from '@/config/site'
import { MAP_URL } from '@/lib/maps'
import { shopHref } from '@/lib/shop-params'
import { BRANDS } from '@/lib/taxonomy'
import { whatsappUrl } from '@/lib/whatsapp'

const SHOP_LINKS = [
  { label: 'Mattresses', href: '/mattresses' },
  { label: 'Pillows', href: '/pillows' },
  { label: 'Bedding & Accessories', href: '/bedding' },
  { label: 'All Products', href: '/shop' },
]

const BRAND_LINKS = BRANDS.map((brand) => ({
  label: brand,
  href: shopHref({ brand: [brand] }),
}))

const SOCIALS = [
  { icon: FaInstagram, label: 'Instagram', href: SITE.socials.instagram },
  { icon: FaTiktok, label: 'TikTok', href: SITE.socials.tiktok },
  { icon: FaFacebookF, label: 'Facebook', href: SITE.socials.facebook },
  { icon: FaWhatsapp, label: 'WhatsApp', href: whatsappUrl() },
]

const CONTACT = [
  { label: 'WhatsApp', value: SITE.contact.whatsappDisplay, href: whatsappUrl() },
  { label: 'Email', value: SITE.contact.email, href: `mailto:${SITE.contact.email}` },
  { label: 'Hours', value: SITE.contact.hours, href: null },
  { label: 'Showroom', value: ADDRESS_LINE, href: MAP_URL },
]

const columnHeading = 'mb-5 text-[10.5px] font-bold uppercase tracking-[0.2em] text-warm-taupe'

function FooterLinkList({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-3">
      {links.map(({ label, href }) => (
        <li key={label}>
          <Link
            href={href}
            className="group/link inline-flex items-center text-[13.5px] font-medium text-cloud-dancer/65 transition-colors duration-150 hover:gap-1 hover:text-cloud-dancer"
          >
            <span
              className="block w-0 overflow-hidden text-baked-clay transition-all duration-200 group-hover/link:w-3"
              aria-hidden="true"
            >
              ›
            </span>
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function Footer() {
  return (
    <footer id="site-footer" className="mt-auto bg-deep-espresso text-cloud-dancer">
      {/* Main grid */}
      <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 lg:pb-16 lg:pt-20 xl:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Link href="/" className="group mb-4 inline-block" aria-label={`${SITE.name}: Home`}>
              <span className="font-heading text-[22px] font-semibold tracking-tight text-cloud-dancer transition-colors duration-200 group-hover:text-baked-clay">
                {SITE.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                {SITE.tagline}
              </span>
            </Link>

            <p className="mb-6 max-w-[300px] text-[14px] font-medium leading-[1.72] text-cloud-dancer/55">
              Orthopedic mattresses, pillows and bedding for the Nigerian home, delivered nationwide.
            </p>

            <div>
              <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.18em] text-warm-taupe">
                Ready to order?
              </p>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-baked-clay px-5 py-3 text-[12px] font-semibold text-cloud-dancer transition-colors duration-200 hover:bg-baked-clay-dark"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp
              </a>
            </div>
          </div>

          {/* Link columns */}
          <nav aria-label="Shop" className="lg:col-span-2">
            <p className={columnHeading}>Shop</p>
            <FooterLinkList links={SHOP_LINKS} />
          </nav>

          <nav aria-label="Brands" className="lg:col-span-2">
            <p className={columnHeading}>Brands</p>
            <FooterLinkList links={BRAND_LINKS} />
          </nav>

          {/* Contact */}
          <div className="sm:col-span-2 lg:col-span-4">
            <p className={columnHeading}>Contact</p>
            <ul className="space-y-4">
              {CONTACT.map(({ label, value, href }) => (
                <li key={label}>
                  <p className="mb-0.5 text-[10px] font-bold uppercase tracking-widest text-warm-taupe/70">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="text-[13px] font-medium text-cloud-dancer/65 transition-colors duration-150 hover:text-cloud-dancer"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-[13px] font-medium text-cloud-dancer/65">{value}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-cloud-dancer/8" />

      {/* Base bar */}
      <div className="mx-auto max-w-[1320px] px-5 py-5 xl:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="order-2 text-[11.5px] font-medium text-cloud-dancer/35 sm:order-1">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <div className="order-1 flex items-center gap-2 sm:order-2">
            {SOCIALS.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-cloud-dancer/12 text-cloud-dancer/45 transition-all duration-200 hover:border-cloud-dancer/30 hover:bg-cloud-dancer/6 hover:text-cloud-dancer"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
