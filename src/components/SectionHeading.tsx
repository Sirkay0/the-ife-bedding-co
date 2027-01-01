import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface SectionHeadingProps {
  /** Used by the section's aria-labelledby. */
  id: string
  eyebrow: string
  /** Plain text before the underlined word, e.g. "Shop by ". */
  before?: string
  /** The underlined word. */
  highlight: string
  /** Optional link on the right (hidden on phones, where the section shows its own full-width button). */
  action?: { href: string; label: string }
}

export function SectionHeading({ id, eyebrow, before, highlight, action }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-14">
      <div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2
          id={id}
          className="font-heading text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground sm:text-[38px] lg:text-[44px]"
        >
          {before}
          <span className="relative inline-block before:absolute before:-bottom-1 before:left-0 before:h-[2px] before:w-full before:rounded-full before:bg-gradient-to-r before:from-primary before:to-accent">
            {highlight}
          </span>
        </h2>
      </div>

      {action && (
        <Link
          href={action.href}
          className="hidden shrink-0 items-center gap-2 border-b border-transparent pb-0.5 text-[13px] font-semibold text-muted-foreground transition-colors duration-150 hover:border-foreground hover:text-foreground sm:inline-flex"
        >
          {action.label}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
