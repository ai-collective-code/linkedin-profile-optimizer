"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Tab {
  id: string
  label: string
  icon?: React.ReactNode
  badge?: string | number
}

interface AnimatedTabsProps {
  tabs: Tab[]
  defaultTab?: string
  onChange?: (id: string) => void
  variant?: "pills" | "underline" | "glass"
  size?: "sm" | "md"
  className?: string
}

export function AnimatedTabs({
  tabs,
  defaultTab,
  onChange,
  variant = "pills",
  size = "md",
  className,
}: AnimatedTabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id)

  function handleChange(id: string) {
    setActive(id)
    onChange?.(id)
  }

  const sizeMap = {
    sm: "px-3 py-1.5 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
  }

  if (variant === "underline") {
    return (
      <div className={cn("flex border-b border-white/[0.07]", className)}>
        {tabs.map((tab) => {
          const isActive = active === tab.id
          return (
            <button
              key={tab.id}
              onClick={() => handleChange(tab.id)}
              className={cn(
                "relative flex items-center pb-3 pt-1 font-medium transition-all duration-200",
                sizeMap[size],
                isActive ? "text-ink" : "text-ink-muted hover:text-ink-secondary"
              )}
            >
              {tab.icon}
              {tab.label}
              {tab.badge !== undefined && (
                <span className="ml-1.5 rounded-full bg-violet-500/20 border border-violet-500/25 px-1.5 py-0.5 text-[10px] font-medium text-violet-300 leading-none">
                  {tab.badge}
                </span>
              )}
              {isActive && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute inset-x-2 bottom-0 h-[2px] rounded-full"
                  style={{
                    background: "linear-gradient(90deg, #7C3AED, #8B5CF6, #22D3EE)",
                    boxShadow: "0 0 8px rgba(139,92,246,0.6)",
                  }}
                  transition={{ type: "spring", stiffness: 500, damping: 38, mass: 0.8 }}
                />
              )}
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div
      className={cn(
        "inline-flex rounded-xl p-1",
        variant === "glass"
          ? "bg-white/[0.04] border border-white/[0.08] backdrop-blur-xl"
          : "bg-white/[0.03] border border-white/[0.06]",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = active === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => handleChange(tab.id)}
            className={cn(
              "relative flex items-center rounded-lg font-medium transition-colors duration-200",
              sizeMap[size],
              isActive ? "text-ink" : "text-ink-muted hover:text-ink-secondary"
            )}
          >
            {isActive && (
              <motion.div
                layoutId="tab-bg"
                className="absolute inset-0 rounded-lg"
                style={{
                  background: "rgba(255,255,255,0.07)",
                  borderWidth: 1,
                  borderStyle: "solid",
                  borderColor: "rgba(255,255,255,0.09)",
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 2px 8px rgba(0,0,0,0.2)",
                }}
                transition={{ type: "spring", stiffness: 500, damping: 38, mass: 0.8 }}
              />
            )}
            <span className="relative flex items-center gap-2 z-10">
              {tab.icon}
              {tab.label}
              {tab.badge !== undefined && (
                <span className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-medium leading-none",
                  isActive
                    ? "bg-violet-500/25 text-violet-300 border border-violet-500/30"
                    : "bg-white/[0.06] text-ink-muted border border-white/[0.08]"
                )}>
                  {tab.badge}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
