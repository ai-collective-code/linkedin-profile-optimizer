"use client"

import { motion, useAnimation } from "framer-motion"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { type ButtonHTMLAttributes } from "react"

interface GlowButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "cyan"
  size?: "xs" | "sm" | "md" | "lg"
  href?: string
  icon?: React.ReactNode
  iconRight?: React.ReactNode
  loading?: boolean
}

const sizeMap = {
  xs: "h-7 px-2.5 text-[11px] gap-1.5 rounded-md",
  sm: "h-8 px-3.5 text-xs gap-1.5 rounded-lg",
  md: "h-10 px-5 text-sm gap-2 rounded-lg",
  lg: "h-12 px-7 text-sm gap-2.5 rounded-xl",
}

const variantStyles = {
  primary: {
    base: "bg-gradient-to-b from-violet-500 to-violet-600 text-white font-semibold border-violet-400/30 shadow-[0_0_20px_rgba(124,58,237,0.4),0_1px_0_rgba(255,255,255,0.12)_inset]",
    hover: "hover:from-violet-400 hover:to-violet-500 hover:shadow-[0_0_32px_rgba(124,58,237,0.6),0_1px_0_rgba(255,255,255,0.14)_inset]",
    shimmer: "rgba(255,255,255,0.13)",
  },
  secondary: {
    base: "bg-violet-500/10 border-violet-500/25 text-violet-300 font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
    hover: "hover:bg-violet-500/18 hover:border-violet-400/35 hover:text-violet-200",
    shimmer: "rgba(167,139,250,0.12)",
  },
  cyan: {
    base: "bg-gradient-to-b from-cyan-500 to-cyan-600 text-white font-semibold border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.35),0_1px_0_rgba(255,255,255,0.12)_inset]",
    hover: "hover:from-cyan-400 hover:to-cyan-500 hover:shadow-[0_0_32px_rgba(6,182,212,0.55)]",
    shimmer: "rgba(255,255,255,0.13)",
  },
  ghost: {
    base: "border-white/[0.09] bg-transparent text-ink-muted font-medium",
    hover: "hover:border-white/[0.15] hover:bg-white/[0.04] hover:text-ink-secondary",
    shimmer: "rgba(255,255,255,0.06)",
  },
}

interface CoreButtonProps extends GlowButtonProps {
  shimmerColor: string
}

function CoreButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconRight,
  loading = false,
  className,
  disabled,
  shimmerColor,
  onClick,
  type = "button",
  ...rest
}: CoreButtonProps) {
  const shimmerControls = useAnimation()
  const v = variantStyles[variant]

  function handleHoverStart() {
    if (disabled || loading) return
    shimmerControls.set({ x: "-110%" })
    shimmerControls.start({
      x: "210%",
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    })
  }

  return (
    <motion.button
      type={type as "button" | "submit" | "reset"}
      onClick={onClick}
      disabled={disabled || loading}
      onHoverStart={handleHoverStart}
      whileTap={disabled || loading ? {} : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={cn(
        "relative inline-flex items-center justify-center",
        "select-none font-medium border overflow-hidden",
        "transition-colors duration-150",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none",
        sizeMap[size],
        v.base,
        v.hover,
        className
      )}
    >
      {/* Shimmer sweep */}
      <motion.span
        aria-hidden
        animate={shimmerControls}
        className="pointer-events-none absolute inset-0"
        style={{
          background: `linear-gradient(105deg, transparent 35%, ${shimmerColor} 50%, transparent 65%)`,
          transform: "skewX(-15deg) translateX(-110%)",
        }}
      />

      {/* Content */}
      <span className="relative z-10 flex items-center gap-[inherit]">
        {loading ? (
          <span className="flex-shrink-0">
            <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </span>
        ) : (
          icon && <span className="flex-shrink-0">{icon}</span>
        )}
        <span>{children}</span>
        {!loading && iconRight && <span className="flex-shrink-0">{iconRight}</span>}
      </span>
    </motion.button>
  )
}

export function GlowButton({ href, variant = "primary", ...props }: GlowButtonProps) {
  const shimmerColor = variantStyles[variant].shimmer

  if (href) {
    return (
      <Link href={href} tabIndex={-1} className="inline-flex">
        <CoreButton {...props} variant={variant} shimmerColor={shimmerColor} />
      </Link>
    )
  }
  return <CoreButton {...props} variant={variant} shimmerColor={shimmerColor} />
}
