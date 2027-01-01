import { Button as ButtonPrimitive } from '@base-ui/react/button'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

/**
 * Pill-shaped buttons that match the site design.
 * For links, apply the same styles to a Next <Link>:
 *   <Link href="/shop" className={buttonVariants({ size: 'lg' })}>Shop</Link>
 */
const buttonStyles = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-transparent font-semibold tracking-wide whitespace-nowrap transition-all duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-[0_4px_24px_rgba(200,107,83,0.30)] hover:bg-primary/90 hover:shadow-[0_6px_32px_rgba(200,107,83,0.45)]',
        outline:
          'border-warm-taupe/40 font-medium text-foreground hover:border-foreground hover:bg-foreground/5',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'text-warm-taupe hover:bg-warm-taupe/10 hover:text-foreground',
        link: 'rounded-none text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: 'px-6 py-3 text-[13px]',
        sm: 'px-5 py-2.5 text-xs',
        lg: 'px-8 py-4 text-[14px]',
        icon: 'size-10',
        'icon-sm': 'size-9',
        'icon-lg': 'size-11',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

type ButtonStyleProps = VariantProps<typeof buttonStyles> & { className?: string }

/**
 * The button styles as a class string. Extra classes passed as `className` WIN over the defaults
 * (for example `hidden` over `inline-flex`, or `px-7` over `px-8`), because the result is merged with `cn`.
 */
function buttonVariants({ className, ...props }: ButtonStyleProps = {}) {
  return cn(buttonStyles(props), className)
}

function Button({
  className,
  variant,
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Button, buttonVariants }
