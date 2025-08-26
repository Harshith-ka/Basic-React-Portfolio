import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, className, ...props }, ref) => (
    <label className="flex flex-col gap-1 font-medium text-gray-700">
      {label && <span>{label}</span>}
      <input
        ref={ref}
        className={cn(
          "block w-full rounded-xl border border-gray-300 p-3 text-gray-900 bg-white/80 shadow focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50 transition",
          className
        )}
        {...props}
      />
    </label>
  )
)
Input.displayName = "Input"