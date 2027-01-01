import { ChevronDown, Package } from 'lucide-react'
import Link from 'next/link'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { CartButton } from '@/components/layout/CartButton'
import { MobileMenu } from '@/components/layout/MobileMenu'
import { getNavItems, getQuickLinks, type NavItem } from '@/components/layout/nav-data'
import { NavSearch } from '@/components/layout/NavSearch'
import { ScrollState } from '@/components/layout/ScrollState'
import { buttonVariants } from '@/components/ui/button'
import { SITE } from '@/config/site'

const HEADER_ID = 'site-header'

/**
 * Desktop mega menu. It is pure CSS: it opens on hover AND when a link inside has keyboard focus,
 * and it stays open for a moment (delay-200) so the pointer can travel to it without closing it.
 */
function MegaMenu({ item }: { item: NavItem }) {
  return (
    <div className="invisible absolute left-1/2 top-[calc(100%+1px)] w-[620px] -translate-x-1/2 overflow-hidden rounded-2xl border border-warm-taupe/20 bg-cloud-dancer opacity-0 shadow-[0_24px_64px_rgba(43,29,24,0.14)] transition-[opacity,visibility] delay-200 duration-150 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:delay-0 group-hover:visible group-hover:opacity-100 group-hover:delay-0">
      {/* Top gradient accent */}
      <div className="h-[2px] bg-gradient-to-r from-baked-clay via-dusty-rose to-muted-sage" />

      <div
        className="grid gap-8 p-6"
        style={{ gridTemplateColumns: `repeat(${item.columns.length}, 1fr)` }}
      >
        {item.columns.map((column) => (
          <div key={column.heading}>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-warm-taupe">
              {column.heading}
            </p>
            <ul className="space-y-1.5">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group/link flex items-center justify-between rounded py-1 text-sm font-medium text-deep-espresso/80 transition-colors duration-150 hover:text-baked-clay focus-visible:text-baked-clay"
                  >
                    <span className="transition-transform duration-150 group-hover/link:translate-x-0.5">
                      {link.label}
                    </span>
                    {link.badge && (
                      <span className="rounded-full bg-baked-clay/10 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-baked-clay">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {item.note && (
        <div className="flex items-center gap-6 border-t border-warm-taupe/15 bg-muted/60 px-6 py-3">
          <span className="flex items-center gap-1.5 text-[11px] font-medium text-warm-taupe">
            <Package className="h-3.5 w-3.5 text-muted-sage" aria-hidden="true" />
            {item.note}
          </span>
        </div>
      )}
    </div>
  )
}

export function Navbar() {
  const items = getNavItems()
  const quickLinks = getQuickLinks()

  return (
    <>
      <AnnouncementBar />

      <header
        id={HEADER_ID}
        data-scrolled="false"
        className="group/header sticky top-0 z-30 w-full border-b border-warm-taupe/18 bg-cloud-dancer transition-all duration-300 data-[scrolled=true]:border-b-0 data-[scrolled=true]:bg-cloud-dancer/95 data-[scrolled=true]:shadow-[0_1px_0_rgba(140,122,112,0.18),0_8px_32px_rgba(43,29,24,0.08)] data-[scrolled=true]:backdrop-blur-lg"
      >
        <ScrollState targetId={HEADER_ID} />

        <div className="mx-auto max-w-[1320px] px-5 xl:px-8">
          {/* Main row */}
          <div className="flex h-[72px] items-center justify-between gap-3 sm:gap-6">
            {/* Brand wordmark */}
            <Link
              href="/"
              className="group flex min-w-0 flex-col leading-none"
              aria-label={`${SITE.name}: Home`}
            >
              <span className="font-heading text-[20px] font-semibold leading-[1.05] tracking-tight text-deep-espresso transition-colors duration-200 group-hover:text-baked-clay min-[380px]:text-[22px] md:text-[26px]">
                {SITE.name}
              </span>
              <span className="mt-0.5 hidden text-[10px] font-medium uppercase tracking-[0.22em] text-warm-taupe sm:block">
                {SITE.tagline}
              </span>
            </Link>

            {/* Desktop links */}
            <nav
              aria-label="Main navigation"
              className="hidden flex-1 items-center justify-center gap-0.5 lg:flex"
            >
              {items.map((item) => (
                <div key={item.label} className="group relative">
                  <Link
                    href={item.href}
                    className="relative inline-flex items-center gap-1 rounded-full px-4 py-2 text-[13.5px] font-medium text-deep-espresso/80 transition-all duration-150 hover:bg-warm-taupe/10 hover:text-deep-espresso group-focus-within:bg-baked-clay/8 group-focus-within:text-baked-clay group-hover:bg-baked-clay/8 group-hover:text-baked-clay"
                  >
                    {item.label}
                    <ChevronDown
                      className="h-3.5 w-3.5 text-warm-taupe transition-transform duration-200 group-focus-within:rotate-180 group-hover:rotate-180"
                      aria-hidden="true"
                    />
                    {/* Active underline */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-4 right-4 h-[2px] origin-left scale-x-0 rounded-full bg-baked-clay opacity-0 transition-all duration-200 group-focus-within:scale-x-100 group-focus-within:opacity-100 group-hover:scale-x-100 group-hover:opacity-100"
                    />
                  </Link>
                  <MegaMenu item={item} />
                </div>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex shrink-0 items-center gap-1">
              <NavSearch />
              <CartButton />
              <Link
                href="/shop"
                className={buttonVariants({
                  size: 'sm',
                  className:
                    'ml-2 hidden uppercase tracking-[0.1em] shadow-[0_2px_12px_rgba(200,107,83,0.28)] hover:shadow-[0_2px_12px_rgba(200,107,83,0.28)] xl:inline-flex',
                })}
              >
                Shop Now
              </Link>
              <MobileMenu items={items} />
            </div>
          </div>

          {/* Quick links: hide once the page is scrolled */}
          <div className="scrollbar-hide hidden max-h-10 items-center gap-5 overflow-x-auto pb-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-warm-taupe opacity-100 transition-all duration-300 group-data-[scrolled=true]/header:max-h-0 group-data-[scrolled=true]/header:overflow-hidden group-data-[scrolled=true]/header:pb-0 group-data-[scrolled=true]/header:opacity-0 lg:flex">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="shrink-0 transition-colors hover:text-baked-clay"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </header>
    </>
  )
}
