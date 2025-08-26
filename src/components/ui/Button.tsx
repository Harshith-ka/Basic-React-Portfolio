import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  as?: "button" | "a"
  href?: string
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ as = "button", className, children, href, ...props }, ref) => {
    if (as === "a" && href) {
      return (
        <a
          href={href}
          className={cn(
            "inline-block font-semibold rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition",
            className
          )}
          download={props.download}
          aria-label={props["aria-label"]}
        >
          {children}
        </a>
      )
    }
    return (
      <button
        ref={ref}
        className={cn(
          "font-semibold rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition",
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)
Button.displayName = "Button"