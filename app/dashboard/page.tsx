"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import {
  Zap,
  ArrowRight,
  TrendingUp,
  UserCircle,
  BarChart3,
  Sparkles,
  Clock,
  CheckCircle2,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { ScoreWidget } from "@/components/ui/score-widget"
import { MetricCard } from "@/components/ui/metric-card"
import { GlowButton } from "@/components/ui/glow-button"
import { GlassCard } from "@/components/ui/glass-card"
import { BadgePill } from "@/components/ui/badge-pill"
import { RadarPlaceholder } from "@/components/ui/radar-placeholder"

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

const QUICK_ACTIONS = [
  {
    icon: UserCircle,
    title: "Set Up Profile",
    description: "Import your LinkedIn profile to begin",
    href: "/dashboard/profile",
    color: "violet" as const,
    step: 1,
    done: false,
  },
  {
    icon: Zap,
    title: "Run AI Analysis",
    description: "Get your full optimization report",
    href: "/dashboard/analyze",
    color: "cyan" as const,
    step: 2,
    done: false,
  },
  {
    icon: BarChart3,
    title: "Review Results",
    description: "See all recommendations",
    href: "/dashboard/results",
    color: "violet" as const,
    step: 3,
    done: false,
  },
]

const RECENT_ACTIVITY = [
  { icon: CheckCircle2, label: "Profile imported", time: "2 hours ago", color: "emerald" },
  { icon: Sparkles, label: "AI analysis complete", time: "1 hour ago", color: "violet" },
  { icon: TrendingUp, label: "Score improved by 12 points", time: "1 hour ago", color: "cyan" },
  { icon: Clock, label: "Content plan generated", time: "45 mins ago", color: "violet" },
]

export default function DashboardPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Welcome header */}
      <motion.div variants={itemVariants} className="flex items-start justify-between">
        <div>
          <p className="text-sm text-ink-muted mb-1">Welcome back</p>
          <h1 className="text-2xl font-bold text-ink font-display tracking-tight">
            Your Identity Dashboard
          </h1>
        </div>
        <GlowButton
          href="/dashboard/analyze"
          size="sm"
          icon={<Zap className="h-3.5 w-3.5" />}
          className="flex-shrink-0"
        >
          Run Analysis
        </GlowButton>
      </motion.div>

      {/* Hero score card */}
      <motion.div variants={itemVariants}>
        <GlassCard glow="violet" className="p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
            {/* Score + label */}
            <div className="flex items-center gap-6">
              <ScoreWidget score={84} size="lg" color="violet" label="Authority" />
              <div>
                <BadgePill variant="success" dot size="sm" className="mb-2">
                  Analysis complete
                </BadgePill>
                <h2 className="text-lg font-semibold text-ink">Profile Authority Score</h2>
                <p className="text-sm text-ink-muted mt-0.5">
                  Your profile ranks in the{" "}
                  <span className="text-violet-light font-medium">top 16%</span> of your industry
                </p>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-400">
                  <TrendingUp className="h-3.5 w-3.5" />
                  +12 points since last analysis
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="hidden lg:block w-px self-stretch bg-white/[0.06]" />

            {/* Dimension scores */}
            <div className="flex-1 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {[
                { label: "Headline", score: 76, color: "violet" as const },
                { label: "About", score: 62, color: "cyan" as const },
                { label: "SEO", score: 88, color: "violet" as const },
                { label: "Experience", score: 79, color: "cyan" as const },
                { label: "Visual", score: 55, color: "violet" as const },
                { label: "Network", score: 47, color: "cyan" as const },
              ].map((s) => (
                <div key={s.label} className="flex flex-col items-center gap-1">
                  <ScoreWidget score={s.score} size="sm" color={s.color} showLabel={false} animated={false} />
                  <span className="text-[10px] text-ink-muted">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Radar */}
            <div className="hidden xl:block flex-shrink-0">
              <RadarPlaceholder size={160} color="violet" />
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Metrics row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <MetricCard
          label="Recruiter Visibility"
          value="Top 8%"
          delta="+14%"
          trend="up"
          subtext="vs. industry avg"
          accent="violet"
          icon={<TrendingUp className="h-4 w-4" />}
          index={0}
        />
        <MetricCard
          label="Keyword Match"
          value="62%"
          delta="+23 pts"
          trend="up"
          subtext="Target role alignment"
          accent="cyan"
          index={1}
        />
        <MetricCard
          label="Profile Views"
          value="3.8×"
          subtext="Post-optimization lift"
          accent="violet"
          index={2}
        />
        <MetricCard
          label="Open Items"
          value="14"
          subtext="Actionable improvements"
          accent="cyan"
          index={3}
        />
      </div>

      {/* 2-col grid: Quick actions + Activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Quick action workflow */}
        <motion.div variants={itemVariants} className="lg:col-span-2">
          <GlassCard className="p-5 h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-ink">Getting Started</h3>
              <BadgePill variant="violet" size="xs">3 steps</BadgePill>
            </div>

            <div className="space-y-2">
              {QUICK_ACTIONS.map((action, i) => {
                const Icon = action.icon
                return (
                  <Link key={action.href} href={action.href}>
                    <motion.div
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.35 + i * 0.1 }}
                      className="group flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 hover:border-white/10 hover:bg-white/[0.04] transition-all cursor-pointer"
                      whileHover={{ x: 3 }}
                    >
                      <div className="relative flex-shrink-0">
                        <div className={`h-10 w-10 rounded-xl flex items-center justify-center border ${
                          action.color === "violet"
                            ? "border-violet-500/25 bg-violet-500/12 text-violet-300"
                            : "border-cyan-500/25 bg-cyan-500/12 text-cyan-300"
                        }`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="absolute -top-1.5 -right-1.5 h-4 w-4 rounded-full bg-midnight border border-white/10 flex items-center justify-center">
                          <span className="text-[9px] font-bold text-ink-muted">{i + 1}</span>
                        </div>
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-ink">{action.title}</p>
                        <p className="text-xs text-ink-muted">{action.description}</p>
                      </div>

                      <ArrowRight className="h-4 w-4 text-ink-muted group-hover:text-ink-secondary group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                    </motion.div>
                  </Link>
                )
              })}
            </div>
          </GlassCard>
        </motion.div>

        {/* Recent activity */}
        <motion.div variants={itemVariants}>
          <GlassCard className="p-5 h-full">
            <h3 className="text-sm font-semibold text-ink mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {RECENT_ACTIVITY.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.4 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <div className={`flex-shrink-0 mt-0.5 h-6 w-6 rounded-full flex items-center justify-center ${
                      item.color === "violet" ? "bg-violet-500/15 text-violet-300" :
                      item.color === "cyan" ? "bg-cyan-500/15 text-cyan-300" :
                      "bg-emerald-500/15 text-emerald-400"
                    }`}>
                      <Icon className="h-3 w-3" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-ink leading-tight">{item.label}</p>
                      <p className="text-[10px] text-ink-muted mt-0.5">{item.time}</p>
                    </div>
                  </motion.div>
                )
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-white/[0.05]">
              <Link href="/dashboard/results">
                <div className="flex items-center gap-1.5 text-xs text-violet-300 hover:text-violet-200 transition-colors">
                  <span>View full report</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>

      {/* Bottom CTA banner */}
      <motion.div variants={itemVariants}>
        <div className="relative overflow-hidden rounded-xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 via-violet-500/5 to-cyan-500/8 p-5">
          <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-cyan-500/10 to-transparent" />
          <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-4 w-4 text-violet-300" />
                <span className="text-sm font-semibold text-ink">Upgrade to Pro</span>
              </div>
              <p className="text-xs text-ink-muted">
                Unlock unlimited analyses, content generation, and priority coaching.
              </p>
            </div>
            <GlowButton size="sm" className="flex-shrink-0">
              Upgrade Plan
            </GlowButton>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

