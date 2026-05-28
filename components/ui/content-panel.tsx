"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { BadgePill } from "./badge-pill"

interface ContentPanelProps {
  title: string
  children: React.ReactNode
  score?: number
  badge?: string
  badgeVariant?: "violet" | "cyan" | "success" | "warning" | "error" | "neutral"
  defaultOpen?: boolean
  icon?: React.ReactNode
  actions?: React.ReactNode
  className?: string
  collapsible?: boolean
}

export function ContentPanel({
  title,
  children,
  score,
  badge,
  badgeVariant = "violet",
  defaultOpen = true,
  icon,
  actions,
  className,
  collapsible = true,
}: ContentPanelProps) {
  const [open, setOpen] = useState(defaultOpen)

  const scoreColor = score !== undefined
    ? score >= 80 ? "text-emerald-400" : score >= 60 ? "text-violet-light" : "text-amber-400"
    : ""

  return (
    <motion.div
      layout="position"
      className={cn(
        "rounded-xl border border-white/[0.07] overflow-hidden",
        "bg-white/[0.025] backdrop-blur-xl",
        "shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_2px_16px_rgba(0,0,0,0.15)]",
        "transition-[border-color,box-shadow] duration-300",
        open && "border-white/[0.09]",
        className
      )}
    >
      {/* Header */}
      <button
        onClick={collapsible ? () => setOpen((v) => !v) : undefined}
        className={cn(
          "w-full flex items-center gap-3 px-4 py-3.5",
          "transition-colors duration-150",
          collapsible && "hover:bg-white/[0.025] cursor-pointer",
          !collapsible && "cursor-default"
        )}
      >
        {icon && (
          <span className="flex-shrink-0 text-ink-muted">{icon}</span>
        )}

        <div className="flex items-center gap-2.5 min-w-0 flex-1 text-left">
          <span className="text-sm font-semibold text-ink truncate">{title}</span>
          {badge && (
            <BadgePill variant={badgeVariant} size="xs">{badge}</BadgePill>
          )}
        </div>

        {score !== undefined && (
          <span className={cn("flex-shrink-0 text-sm font-bold tabular-nums font-display", scoreColor)}>
            {score}
          </span>
        )}

        {actions && (
          <div
            className="flex-shrink-0 flex items-center gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {actions}
          </div>
        )}

        {collapsible && (
          <motion.span
            animate={{ rotate: open ? 0 : -90 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="flex-shrink-0 text-ink-muted ml-1"
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        )}
      </button>

      {/* Content with smooth height animation */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.32, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
              opacity: { duration: 0.22, ease: "easeOut" },
            }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.05] px-4 pb-5 pt-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
