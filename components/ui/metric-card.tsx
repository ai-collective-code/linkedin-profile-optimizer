"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { MetricData, AccentColor } from "@/types"

interface MetricCardProps extends MetricData {
  icon?: React.ReactNode
  accent?: AccentColor
  className?: string
  skeleton?: boolean
  index?: number
}

export function MetricCard({
  label,
  value,
  delta,
  trend = "neutral",
  subtext,
  icon,
  accent = "violet",
  className,
  skeleton = false,
  index = 0,
}: MetricCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-20px" })
  const trendConfig = {
    up: {
      icon: <TrendingUp className="h-3 w-3" />,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    down: {
      icon: <TrendingDown className="h-3 w-3" />,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
    neutral: {
      icon: <Minus className="h-3 w-3" />,
      color: "text-silver",
      bg: "bg-white/5",
    },
  }

  const accentMap = {
    violet: "text-violet-light",
    cyan: "text-cyan-light",
    silver: "text-silver-light",
  }

  if (skeleton) {
    return (
      <div className={cn("glass rounded-xl p-5", className)}>
        <div className="space-y-3">
          <div className="h-3 w-20 rounded shimmer bg-white/5" />
          <div className="h-8 w-16 rounded shimmer bg-white/5" />
          <div className="h-3 w-24 rounded shimmer bg-white/5" />
        </div>
      </div>
    )
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileHover={{ y: -3 }}
      transition={{
        default: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: index * 0.08 },
        y: { type: "spring", stiffness: 400, damping: 28 },
      }}
      className={cn(
        "glass rounded-xl p-5 cursor-default",
        "hover:border-white/10 hover:shadow-[0_12px_32px_rgba(0,0,0,0.35)] transition-all duration-200",
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-ink-muted uppercase tracking-wider truncate">
            {label}
          </p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className={cn("text-3xl font-semibold font-display tabular-nums leading-none", accentMap[accent])}>
              {value}
            </span>
            {delta && (
              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[10px] font-medium",
                  trendConfig[trend].color,
                  trendConfig[trend].bg
                )}
              >
                {trendConfig[trend].icon}
                {delta}
              </span>
            )}
          </div>
          {subtext && (
            <p className="mt-1.5 text-[11px] text-ink-muted leading-snug">{subtext}</p>
          )}
        </div>

        {icon && (
          <div className="flex-shrink-0 rounded-lg bg-white/[0.04] border border-white/[0.06] p-2.5">
            <span className="text-ink-muted">{icon}</span>
          </div>
        )}
      </div>
    </motion.div>
  )
}
