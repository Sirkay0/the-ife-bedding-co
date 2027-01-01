import { SITE } from '@/config/site'

/** Builds a wa.me link, optionally with a pre-filled message. */
export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${SITE.contact.whatsapp}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
