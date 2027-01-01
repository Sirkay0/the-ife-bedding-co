import { FaWhatsapp } from 'react-icons/fa6'
import { SITE } from '@/config/site'
import { whatsappUrl } from '@/lib/whatsapp'

/**
 * Pages with a sticky bottom "Add to cart" bar mark it with `data-sticky-cta`.
 * The CSS :has() rule below then lifts this button above that bar on small screens.
 */
export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappUrl(`Hello ${SITE.name}! I'd like to enquire about your mattresses and bedding.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-6 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.40)] transition-all duration-300 ease-out hover:scale-110 hover:shadow-[0_12px_32px_rgba(37,211,102,0.58)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 max-lg:[body:has([data-sticky-cta])_&]:bottom-24"
    >
      {/* Ripple pulse */}
      <span
        aria-hidden="true"
        className="absolute inset-0 animate-wa-ping rounded-full bg-[#25D366] opacity-0"
      />

      <FaWhatsapp className="relative z-10 h-7 w-7 drop-shadow-sm" aria-hidden="true" />

      {/* Tooltip */}
      <span className="pointer-events-none absolute right-[calc(100%+12px)] translate-x-2 whitespace-nowrap rounded-full bg-deep-espresso px-3 py-1.5 text-[12px] font-semibold text-cloud-dancer opacity-0 shadow-md transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
        Chat with us
      </span>
    </a>
  )
}
