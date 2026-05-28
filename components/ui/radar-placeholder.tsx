"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface RadarDataPoint {
  label: string
  value: number
}

interface RadarPlaceholderProps {
  data?: RadarDataPoint[]
  size?: number
  color?: "violet" | "cyan"
  className?: string
  animated?: boolean
}

const DEFAULT_DATA: RadarDataPoint[] = [
  { label: "Headline", value: 78 },
  { label: "Keywords", value: 64 },
  { label: "About", value: 55 },
  { label: "Experience", value: 82 },
  { label: "Network", value: 47 },
  { label: "Content", value: 69 },
]

function polarToCart(cx: number, cy: number, r: number, angle: number) {
  const rad = (angle - 90) * (Math.PI / 180)
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function buildPolygon(cx: number, cy: number, points: number[], maxR: number) {
  const n = points.length
  return points
    .map((v, i) => {
      const r = (v / 100) * maxR
      const angle = (360 / n) * i
      const { x, y } = polarToCart(cx, cy, r, angle)
      return `${x},${y}`
    })
    .join(" ")
}

export function RadarPlaceholder({
  data = DEFAULT_DATA,
  size = 220,
  color = "violet",
  className,
  animated = true,
}: RadarPlaceholderProps) {
  const cx = size / 2
  const cy = size / 2
  const maxR = size * 0.38
  const n = data.length
  const rings = [0.25, 0.5, 0.75, 1.0]

  const strokeColor = color === "violet" ? "#8B5CF6" : "#22D3EE"
  const fillColor = color === "violet" ? "rgba(139,92,246,0.12)" : "rgba(34,211,238,0.12)"
  const dotColor = color === "violet" ? "#A78BFA" : "#67E8F9"

  const axes = Array.from({ length: n }, (_, i) => {
    const angle = (360 / n) * i
    const end = polarToCart(cx, cy, maxR, angle)
    return end
  })

  const polygon = buildPolygon(cx, cy, data.map((d) => d.value), maxR)

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {/* Ring grid */}
        {rings.map((r, ri) => {
          const pts = Array.from({ length: n }, (_, i) => {
            const angle = (360 / n) * i
            const { x, y } = polarToCart(cx, cy, maxR * r, angle)
            return `${x},${y}`
          }).join(" ")
          return (
            <polygon
              key={ri}
              points={pts}
              fill="none"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth={1}
            />
          )
        })}

        {/* Axes */}
        {axes.map((end, i) => (
          <line
            key={i}
            x1={cx}
            y1={cy}
            x2={end.x}
            y2={end.y}
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
          />
        ))}

        {/* Data polygon */}
        <motion.polygon
          points={polygon}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth={1.5}
          strokeLinejoin="round"
          filter={`drop-shadow(0 0 6px ${strokeColor})`}
          initial={animated ? { opacity: 0, scale: 0.3 } : undefined}
          animate={animated ? { opacity: 1, scale: 1 } : undefined}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.2 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        />

        {/* Data points */}
        {data.map((d, i) => {
          const angle = (360 / n) * i
          const { x, y } = polarToCart(cx, cy, (d.value / 100) * maxR, angle)
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r={3}
              fill={dotColor}
              filter={`drop-shadow(0 0 4px ${dotColor})`}
              initial={animated ? { opacity: 0, scale: 0 } : undefined}
              animate={animated ? { opacity: 1, scale: 1 } : undefined}
              transition={{ duration: 0.4, delay: 0.6 + i * 0.04 }}
            />
          )
        })}

        {/* Labels */}
        {data.map((d, i) => {
          const angle = (360 / n) * i
          const { x, y } = polarToCart(cx, cy, maxR + 18, angle)
          return (
            <text
              key={i}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="fill-ink-muted"
              style={{ fontSize: 10, fontFamily: "var(--font-sans)" }}
            >
              {d.label}
            </text>
          )
        })}
      </svg>
    </div>
  )
}

