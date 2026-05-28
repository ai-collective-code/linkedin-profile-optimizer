"use client"

import { motion } from "framer-motion"
import { FileText, ArrowRight } from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { GlassCard } from "@/components/ui/glass-card"
import { GlowButton } from "@/components/ui/glow-button"
import { BadgePill } from "@/components/ui/badge-pill"

const CONTENT_TYPES = [
  { title: "Thought Leadership", count: "8 ideas", desc: "Position yourself as an AI/tech authority", color: "violet" as const },
  { title: "Proof of Work", count: "6 ideas", desc: "Showcase projects and real outcomes", color: "cyan" as const },
  { title: "Career Narrative", count: "5 ideas", desc: "Articulate your professional journey", color: "violet" as const },
  { title: "Engagement Builders", count: "4 ideas", desc: "Posts designed for conversation", color: "cyan" as const },
]

export default function ContentPage() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="AI-Generated"
        title="Content Strategy"
        description="Personalized content frameworks, post ideas, and templates calibrated to your voice and audience."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {CONTENT_TYPES.map((type, i) => (
          <motion.div
            key={type.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <GlassCard hover glow={i % 2 === 0 ? "violet" : "cyan"} className="p-5 cursor-pointer">
              <div className="flex items-start justify-between mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04]">
                  <FileText className={`h-5 w-5 ${type.color === "violet" ? "text-violet-300" : "text-cyan-300"}`} />
                </div>
                <BadgePill variant={type.color} size="xs">{type.count}</BadgePill>
              </div>
              <h3 className="text-sm font-semibold text-ink mb-1">{type.title}</h3>
              <p className="text-xs text-ink-muted mb-4">{type.desc}</p>
              <div className="flex items-center gap-1 text-xs font-medium text-violet-300">
                Generate content <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      <GlassCard className="p-8 sm:p-10 flex flex-col items-center text-center gap-4">
        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <FileText className="h-10 w-10 text-ink-muted" />
        </motion.div>
        <p className="text-base font-semibold text-ink">30-Day Content Calendar</p>
        <p className="text-sm text-ink-muted max-w-xs">
          Complete your profile analysis first to unlock your personalized content calendar.
        </p>
        <GlowButton href="/dashboard/analyze" size="sm">Run Analysis First</GlowButton>
      </GlassCard>
    </div>
  )
}

