import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className, ...props }, ref) => {
  return (
    <div
      className={cn(
        "rounded-2xl shadow-lg bg-white/80 border border-gray-100",
        className
      )}
      ref={ref}
      {...props}
    />
  )
})
Card.displayName = "Card"