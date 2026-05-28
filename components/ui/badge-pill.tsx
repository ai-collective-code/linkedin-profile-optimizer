import { cn } from "@/lib/utils"

interface BadgePillProps {
  children: React.ReactNode
  variant?: "violet" | "cyan" | "silver" | "success" | "warning" | "error" | "neutral"
  size?: "xs" | "sm" | "md"
  dot?: boolean
  className?: string
}

const variantMap = {
  violet: "bg-violet-500/15 border-violet-500/25 text-violet-300",
  cyan: "bg-cyan-500/15 border-cyan-500/25 text-cyan-300",
  silver: "bg-white/[0.06] border-white/10 text-silver-light",
  success: "bg-emerald-500/15 border-emerald-500/25 text-emerald-300",
  warning: "bg-amber-500/15 border-amber-500/25 text-amber-300",
  error: "bg-red-500/15 border-red-500/25 text-red-300",
  neutral: "bg-white/[0.04] border-white/[0.06] text-ink-muted",
}

const dotMap = {
  violet: "bg-violet-400",
  cyan: "bg-cyan-400",
  silver: "bg-silver",
  success: "bg-emerald-400",
  warning: "bg-amber-400",
  error: "bg-red-400",
  neutral: "bg-ink-muted",
}

const sizeMap = {
  xs: "px-1.5 py-0.5 text-[10px] gap-1",
  sm: "px-2 py-0.5 text-[11px] gap-1.5",
  md: "px-2.5 py-1 text-xs gap-1.5",
}

export function BadgePill({
  children,
  variant = "neutral",
  size = "sm",
  dot = false,
  className,
}: BadgePillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border font-medium leading-none",
        variantMap[variant],
        sizeMap[size],
        className
      )}
    >
      {dot && (
        <span className={cn("rounded-full flex-shrink-0", dotMap[variant], size === "xs" ? "h-1.5 w-1.5" : "h-2 w-2")} />
      )}
      {children}
    </span>
  )
}
