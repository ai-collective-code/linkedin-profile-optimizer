"use client"

import { motion, type HTMLMotionProps } from "framer-motion"
import { cn } from "@/lib/utils"
import { forwardRef, type ReactNode } from "react"

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children?: ReactNode
  glow?: "violet" | "cyan" | "none"
  hover?: boolean
  elevated?: boolean
}

const glowBase = {
  violet: "shadow-[0_0_0_1px_rgba(139,92,246,0.14),0_0_28px_rgba(124,58,237,0.1)] border-violet-500/[0.18]",
  cyan: "shadow-[0_0_0_1px_rgba(34,211,238,0.14),0_0_28px_rgba(6,182,212,0.1)] border-cyan-500/[0.18]",
  none: "",
}

const glowHover = {
  violet: {
    boxShadow: "0 0 0 1px rgba(139,92,246,0.28), 0 8px 40px rgba(124,58,237,0.22), 0 0 0 rgba(0,0,0,0)",
    borderColor: "rgba(139,92,246,0.32)",
  },
  cyan: {
    boxShadow: "0 0 0 1px rgba(34,211,238,0.28), 0 8px 40px rgba(6,182,212,0.22), 0 0 0 rgba(0,0,0,0)",
    borderColor: "rgba(34,211,238,0.32)",
  },
  none: {
    boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 8px 32px rgba(0,0,0,0.35)",
    borderColor: "rgba(255,255,255,0.12)",
  },
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className, glow = "none", hover = false, elevated = false, ...props }, ref) => {
    return (
      <motion.div
        ref={ref}
        className={cn(
          "relative rounded-xl border",
          elevated ? "bg-white/[0.045] border-white/[0.09]" : "bg-white/[0.025] border-white/[0.07]",
          "backdrop-blur-2xl",
          "shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_4px_20px_rgba(0,0,0,0.2)]",
          glowBase[glow],
          hover && "cursor-pointer",
          className
        )}
        whileHover={
          hover
            ? { y: -3, ...glowHover[glow], transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }
            : glow !== "none"
              ? { ...glowHover[glow], transition: { duration: 0.25, ease: "easeOut" } }
              : undefined
        }
        transition={{ type: "spring", stiffness: 400, damping: 28 }}
        {...props}
      >
        {/* Top edge highlight */}
        <div className="pointer-events-none absolute inset-x-4 top-0 h-px rounded-t-xl bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />
        {children}
      </motion.div>
    )
  }
)
GlassCard.displayName = "GlassCard"
