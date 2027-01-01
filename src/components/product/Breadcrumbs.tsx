import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export interface Crumb {
  name: string
  href?: string
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="scrollbar-hide mb-6 overflow-x-auto py-1 text-xs text-muted-foreground sm:mb-8"
    >
      <ol className="flex items-center gap-1.5 whitespace-nowrap">
        {items.map((item, index) => {
          const last = index === items.length - 1
          return (
            <li key={item.name} className="flex shrink-0 items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-primary">
                  {item.name}
                </Link>
              ) : (
                <span
                  aria-current={last ? 'page' : undefined}
                  className={last ? 'max-w-[200px] truncate font-medium text-foreground sm:max-w-none' : ''}
                >
                  {item.name}
                </span>
              )}
              {!last && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-40" aria-hidden="true" />}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
