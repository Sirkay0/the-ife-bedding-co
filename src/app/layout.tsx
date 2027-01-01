import type { Metadata, Viewport } from 'next'
import { DM_Sans, Playfair_Display } from 'next/font/google'
import './globals.css'
import { CartDrawer } from '@/components/cart/CartDrawer'
import { CartHydrator } from '@/components/cart/CartHydrator'
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp'
import { Footer } from '@/components/layout/Footer'
import { Navbar } from '@/components/layout/Navbar'
import { SITE } from '@/config/site'
import { cn } from '@/lib/utils'

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Luxury Bedding, Mattresses & Pillows`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    siteName: SITE.name,
    type: 'website',
    locale: SITE.locale,
  },
}

export const viewport: Viewport = {
  themeColor: '#F7F5F0',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn('h-full antialiased', dmSans.variable, playfair.variable)}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-deep-espresso focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cloud-dancer"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
        <FloatingWhatsApp />
        <CartDrawer />
        <CartHydrator />
      </body>
    </html>
  )
}
