"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, Sparkles, Zap } from "lucide-react"
import { GlowButton } from "@/components/ui/glow-button"

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

const ORBS = [
  { top: "18%", left: "7%", size: "h-2 w-2", color: "bg-violet-400", glow: "rgba(167,139,250,0.8)", duration: 4, delay: 0, distance: 18 },
  { top: "28%", right: "11%", size: "h-1.5 w-1.5", color: "bg-cyan-400", glow: "rgba(34,211,238,0.8)", duration: 3.5, delay: 1, distance: 14 },
  { bottom: "28%", left: "14%", size: "h-1 w-1", color: "bg-violet-300", glow: "rgba(196,181,253,0.7)", duration: 5, delay: 2, distance: 10 },
  { top: "55%", right: "6%", size: "h-1.5 w-1.5", color: "bg-violet-500", glow: "rgba(139,92,246,0.6)", duration: 4.5, delay: 0.7, distance: 12 },
  { bottom: "35%", right: "22%", size: "h-1 w-1", color: "bg-cyan-300", glow: "rgba(103,232,249,0.6)", duration: 6, delay: 1.5, distance: 8 },
]

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"])

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background gradient mesh */}
      <div className="pointer-events-none absolute inset-0">
        {/* Primary glow — animated */}
        <motion.div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-violet-600/10 blur-[130px]"
          animate={{ scale: [1, 1.12, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-1/4 bottom-1/3 h-96 w-96 rounded-full bg-cyan-500/7 blur-[110px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        <motion.div
          className="absolute left-1/4 bottom-1/4 h-72 w-72 rounded-full bg-violet-700/8 blur-[90px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.11, 0.06] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />

        {/* Aurora gradient — rotates slowly behind headline */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[800px] rounded-full opacity-[0.07]"
          style={{
            background: "conic-gradient(from 0deg at 50% 50%, #7C3AED, #06B6D4, #7C3AED, #8B5CF6, #22D3EE, #7C3AED)",
            filter: "blur(60px)",
          }}
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Radial fade over grid */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,transparent_30%,#0B1020_80%)]" />
      </div>

      {/* Floating orbs */}
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className={`pointer-events-none absolute ${orb.size} rounded-full ${orb.color}`}
          style={{
            top: orb.top,
            left: (orb as { left?: string }).left,
            right: (orb as { right?: string }).right,
            bottom: (orb as { bottom?: string }).bottom,
            boxShadow: `0 0 12px ${orb.glow}`,
          }}
          animate={{ y: [0, -orb.distance, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: orb.duration, repeat: Infinity, ease: "easeInOut", delay: orb.delay }}
        />
      ))}

      {/* Content */}
      <motion.div
        style={{ opacity, y }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Eyebrow badge */}
          <motion.div variants={itemVariants}>
            <motion.span
              className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-300 backdrop-blur-sm"
              whileHover={{ scale: 1.03, borderColor: "rgba(139,92,246,0.45)" }}
              transition={{ type: "spring", stiffness: 500, damping: 28 }}
            >
              <Sparkles className="h-3 w-3" />
              AI-Powered LinkedIn Optimization
              <span className="h-1 w-1 rounded-full bg-violet-400" />
              <motion.span
                animate={{ opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Now in Beta
              </motion.span>
            </motion.span>
          </motion.div>

          {/* Headline — each line staggers in */}
          <motion.h1
            variants={itemVariants}
            className="max-w-3xl text-[2.75rem] font-bold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <motion.span
              className="text-gradient-hero inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.15 }}
            >
              Transform Your LinkedIn
            </motion.span>
            <br />
            <motion.span
              className="text-ink inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.28 }}
            >
              Into a High-Authority
            </motion.span>
            <br />
            <motion.span
              className="text-gradient-violet inline-block"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.41 }}
            >
              AI Startup Profile
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base text-ink-muted leading-relaxed sm:text-lg"
          >
            AI-powered personal branding optimization for modern builders,{" "}
            engineers, operators, and creators. Rank higher. Signal stronger.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col items-center gap-3 sm:flex-row">
            <GlowButton
              href="/dashboard/profile"
              size="lg"
              icon={<Zap className="h-4 w-4" />}
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Start Optimizing
            </GlowButton>
            <GlowButton href="#preview" variant="ghost" size="lg">
              See how it works
            </GlowButton>
          </motion.div>

          {/* Social proof */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 pt-2">
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((l, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.5, x: -8 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.7 + i * 0.06 }}
                  className="h-7 w-7 rounded-full border-2 border-midnight bg-gradient-to-br from-violet-500/60 to-cyan-500/40 flex items-center justify-center"
                >
                  <span className="text-[9px] font-bold text-white">{l}</span>
                </motion.div>
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-ink-muted">
              <span className="text-violet-300 font-semibold">2,400+</span>
              <span>profiles optimized</span>
              <span className="h-1 w-1 rounded-full bg-ink-faint" />
              <span className="text-amber-400">★★★★★</span>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <motion.span
          className="text-[10px] uppercase tracking-widest text-ink-muted"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          Scroll
        </motion.span>
        <motion.div
          className="h-8 w-[1px] bg-gradient-to-b from-transparent via-ink-faint to-transparent"
          animate={{ scaleY: [0.6, 1, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>
    </section>
  )
}
