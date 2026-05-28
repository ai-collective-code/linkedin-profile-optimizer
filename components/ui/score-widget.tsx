"use client"

import { motion, useMotionValue, useTransform, animate, useInView } from "framer-motion"
import { useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { getScoreLabel } from "@/lib/utils"

interface ScoreWidgetProps {
  score: number
  maxScore?: number
  label?: string
  size?: "sm" | "md" | "lg"
  color?: "violet" | "cyan" | "silver"
  animated?: boolean
  showLabel?: boolean
  className?: string
}

const colorMap = {
  violet: {
    stroke: "#8B5CF6",
    strokeHover: "#A78BFA",
    glow: "drop-shadow(0 0 10px rgba(139,92,246,0.75))",
    text: "text-violet-light",
    badge: "text-violet-300 bg-violet-500/[0.14] border-violet-500/25",
    track: "rgba(139,92,246,0.08)",
  },
  cyan: {
    stroke: "#22D3EE",
    strokeHover: "#67E8F9",
    glow: "drop-shadow(0 0 10px rgba(34,211,238,0.75))",
    text: "text-cyan-light",
    badge: "text-cyan-300 bg-cyan-500/[0.14] border-cyan-500/25",
    track: "rgba(34,211,238,0.08)",
  },
  silver: {
    stroke: "#94A3B8",
    strokeHover: "#CBD5E1",
    glow: "drop-shadow(0 0 7px rgba(148,163,184,0.55))",
    text: "text-silver",
    badge: "text-silver-light bg-white/[0.05] border-white/10",
    track: "rgba(148,163,184,0.08)",
  },
}

const sizeMap = {
  sm: { dim: 72, strokeWidth: 5, fontSize: "text-xl", labelSize: "text-[10px]" },
  md: { dim: 96, strokeWidth: 6, fontSize: "text-2xl", labelSize: "text-xs" },
  lg: { dim: 128, strokeWidth: 7, fontSize: "text-4xl", labelSize: "text-sm" },
}

export function ScoreWidget({
  score,
  maxScore = 100,
  label,
  size = "md",
  color = "violet",
  animated = true,
  showLabel = true,
  className,
}: ScoreWidgetProps) {
  const { dim, strokeWidth, fontSize, labelSize } = sizeMap[size]
  const { stroke, glow, text, badge, track } = colorMap[color]

  const radius = (dim - strokeWidth * 2) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = score / maxScore

  const motionValue = useMotionValue(0)
  const strokeDashoffset = useTransform(
    motionValue,
    [0, 1],
    [circumference, circumference * (1 - percentage)]
  )

  const countRef = useRef<HTMLSpanElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-20px" })

  useEffect(() => {
    if (!animated) {
      motionValue.set(1)
      return
    }
    if (!isInView) return

    const controls = animate(motionValue, 1, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: 0.2,
    })
    return controls.stop
  }, [score, animated, motionValue, isInView])

  useEffect(() => {
    return motionValue.on("change", (v) => {
      if (countRef.current) {
        countRef.current.textContent = Math.round(v * score).toString()
      }
    })
  }, [motionValue, score])

  return (
    <div ref={containerRef} className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative" style={{ width: dim, height: dim }}>
        <svg width={dim} height={dim} className="-rotate-90">
          {/* Track */}
          <circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none" stroke={track} strokeWidth={strokeWidth}
            style={{ filter: "none" }}
          />
          {/* Background track */}
          <circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth={strokeWidth}
          />
          {/* Progress arc */}
          <motion.circle
            cx={dim / 2} cy={dim / 2} r={radius}
            fill="none" stroke={stroke} strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{ strokeDashoffset, filter: glow }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn("font-display font-semibold leading-none tabular-nums", fontSize, text)}>
            <span ref={countRef}>{animated ? "0" : score}</span>
          </span>
          {showLabel && label && (
            <span className={cn("mt-0.5 text-ink-muted leading-tight text-center", labelSize)}>
              {label}
            </span>
          )}
        </div>
      </div>

      {showLabel && (
        <span className={cn(
          "inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium",
          badge
        )}>
          {getScoreLabel(score)}
        </span>
      )}
    </div>
  )
}
