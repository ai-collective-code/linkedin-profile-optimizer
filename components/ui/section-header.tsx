"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  align?: "left" | "center"
  size?: "sm" | "md" | "lg"
  className?: string
  accentColor?: "violet" | "cyan"
  actions?: React.ReactNode
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  size = "md",
  className,
  accentColor = "violet",
  actions,
}: SectionHeaderProps) {
  const titleSizeMap = {
    sm: "text-xl font-semibold",
    md: "text-2xl font-semibold",
    lg: "text-3xl font-bold",
  }

  const eyebrowColor = accentColor === "violet" ? "text-violet-light" : "text-cyan-light"
  const eyebrowBg = accentColor === "violet" ? "bg-violet-500/10 border-violet-500/20" : "bg-cyan-500/10 border-cyan-500/20"

  return (
    <motion.div
      className={cn(
        "flex items-start",
        align === "center" ? "flex-col items-center text-center" : "justify-between",
        className
      )}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
    >
      <div className={cn("space-y-1.5", align === "center" && "flex flex-col items-center")}>
        {eyebrow && (
          <span
            className={cn(
              "inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider",
              eyebrowColor,
              eyebrowBg
            )}
          >
            {eyebrow}
          </span>
        )}
        <h2 className={cn("text-ink leading-tight tracking-tight", titleSizeMap[size])}>
          {title}
        </h2>
        {description && (
          <p className="text-ink-muted text-sm leading-relaxed max-w-prose">
            {description}
          </p>
        )}
      </div>

      {actions && align !== "center" && (
        <div className="flex items-center gap-2 flex-shrink-0 mt-1">
          {actions}
        </div>
      )}
    </motion.div>
  )
}

