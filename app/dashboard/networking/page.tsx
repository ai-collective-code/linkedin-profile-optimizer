"use client"

import { motion } from "framer-motion"
import { Network, Users, MessageSquare, Target } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { GlassCard } from "@/components/ui/glass-card"
import { GlowButton } from "@/components/ui/glow-button"
import { BadgePill } from "@/components/ui/badge-pill"

const NETWORKING_MODULES = [
  { icon: Users, title: "Target Personas", desc: "Who to connect with based on your goals", count: "12 personas", color: "violet" as const },
  { icon: MessageSquare, title: "Outreach Templates", desc: "Personalized connection messages", count: "8 templates", color: "cyan" as const },
  { icon: Target, title: "Company Targeting", desc: "AI startups and companies aligned with your profile", count: "24 companies", color: "violet" as const },
]

export default function NetworkingPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Strategic Networking"
        title="Networking Roadmap"
        description="AI-curated connection strategy, outreach templates, and target company map for your goals."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {NETWORKING_MODULES.map((mod, i) => {
          const Icon = mod.icon
          return (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            >
              <GlassCard hover glow={mod.color} className="p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] mb-3">
                  <Icon className={`h-5 w-5 ${mod.color === "violet" ? "text-violet-300" : "text-cyan-300"}`} />
                </div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-semibold text-ink">{mod.title}</h3>
                  <BadgePill variant={mod.color} size="xs">{mod.count}</BadgePill>
                </div>
                <p className="text-xs text-ink-muted">{mod.desc}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>

      <GlassCard className="p-8 sm:p-10 flex flex-col items-center text-center gap-4">
        <motion.div
          animate={{ rotate: [0, 6, -6, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Network className="h-10 w-10 text-ink-muted" />
        </motion.div>
        <p className="text-base font-semibold text-ink">Full Networking Strategy Unlocks After Analysis</p>
        <p className="text-sm text-ink-muted max-w-sm">
          Complete your AI analysis to get personalized networking targets matched to your goals.
        </p>
        <GlowButton href="/dashboard/analyze" size="sm">Run Analysis</GlowButton>
      </GlassCard>
    </div>
  )
}
