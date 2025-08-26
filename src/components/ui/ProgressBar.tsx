import { cn } from '@/lib/utils'

interface ProgressBarProps {
  value: number
  className?: string
}

export const ProgressBar = ({ value, className }: ProgressBarProps) => (
  <div className={cn("w-full h-3 bg-gray-200 rounded-xl overflow-hidden", className)}>
    <div
      className="h-3 rounded-xl transition-all duration-700"
      style={{
        width: `${value}%`,
        background: "linear-gradient(90deg, #2563eb 60%, #38bdf8 100%)",
      }}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      role="progressbar"
    />
  </div>
)