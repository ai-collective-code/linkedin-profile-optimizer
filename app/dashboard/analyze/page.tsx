"use client"

import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"
import { CheckCircle2, Zap } from "lucide-react"
import { GlowButton } from "@/components/ui/glow-button"
import { useProfileStore } from "@/lib/store/profile-store"
import { cn } from "@/lib/utils"

const STEP_LABELS = [
  "Parsing profile data",
  "Evaluating headline effectiveness",
  "Analyzing About section",
  "Scoring experience bullets",
  "Running SEO keyword audit",
  "Mapping content opportunities",
  "Building brand identity",
  "Designing networking roadmap",
  "Generating optimized copy",
  "Finalizing recommendations",
]

export default function AnalyzePage() {
  const router = useRouter()
  const {
    isAnalyzing,
    analysisProgress,
    analysisStep,
    result,
  } = useProfileStore()

  // If analysis already done (navigated here after completion), redirect
  useEffect(() => {
    if (!isAnalyzing && result) {
      router.replace("/dashboard/results")
    }
  }, [isAnalyzing, result, router])

  const completedCount = Math.floor((analysisProgress / 100) * STEP_LABELS.length)
  const currentStepLabel = analysisStep || STEP_LABELS[Math.min(completedCount, STEP_LABELS.length - 1)]
  const done = analysisProgress >= 100 && !isAnalyzing && result

  return (
    <div className="flex min-h-[calc(100vh-112px)] items-center justify-center">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
          className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]"
        />
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 w-full max-w-md px-4 text-center"
          >
            {/* Rotating ring */}
            <div className="relative mx-auto mb-10 h-32 w-32">
              <div className="absolute inset-0 rounded-full bg-violet-500/15 blur-2xl animate-[pulse-glow_2s_ease-in-out_infinite]" />

              <svg className="absolute inset-0 animate-[spin-slow_3s_linear_infinite]" viewBox="0 0 128 128">
                <defs>
                  <linearGradient id="ringGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <circle
                  cx="64" cy="64" r="58"
                  fill="none" stroke="url(#ringGrad1)" strokeWidth="2"
                  strokeDasharray="320 40" strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 4px rgba(139,92,246,0.8))" }}
                />
              </svg>

              <svg
                className="absolute inset-0 animate-[spin-slow_5s_linear_infinite] [animation-direction:reverse]"
                viewBox="0 0 128 128"
              >
                <defs>
                  <linearGradient id="ringGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <circle
                  cx="64" cy="64" r="48"
                  fill="none" stroke="url(#ringGrad2)" strokeWidth="1.5"
                  strokeDasharray="200 100" strokeLinecap="round"
                  opacity="0.6"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-14 w-14 rounded-full bg-gradient-to-br from-violet-500/30 to-cyan-500/20 border border-white/10 flex items-center justify-center">
                  <Zap className="h-6 w-6 text-violet-300" />
                </div>
              </div>
            </div>

            {/* Current step label */}
            <div className="h-7 overflow-hidden mb-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStepLabel}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  className="text-sm font-medium text-ink"
                >
                  {currentStepLabel}...
                </motion.p>
              </AnimatePresence>
            </div>

            <p className="text-xs text-ink-muted mb-8">
              AI analysis in progress — about 60 seconds remaining
            </p>

            {/* Progress bar */}
            <div className="relative mb-8">
              <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
                  animate={{ width: `${analysisProgress}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  style={{ boxShadow: "0 0 12px rgba(139,92,246,0.6)" }}
                />
              </div>
              <div className="mt-2 flex justify-between text-[10px] text-ink-muted">
                <span>Analyzing</span>
                <span className="tabular-nums font-medium text-violet-300">{analysisProgress}%</span>
              </div>
            </div>

            {/* Step checklist */}
            <div className="space-y-1.5 text-left">
              {STEP_LABELS.slice(0, Math.min(completedCount + 1, STEP_LABELS.length)).map((label, i) => {
                const isCompleted = i < completedCount
                const isCurrent = i === completedCount
                return (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="flex items-center gap-2.5"
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-3.5 w-3.5 flex-shrink-0 text-emerald-400" />
                    ) : isCurrent ? (
                      <div className="h-3.5 w-3.5 flex-shrink-0 rounded-full border-2 border-violet-500 border-t-transparent animate-spin" />
                    ) : (
                      <div className="h-3.5 w-3.5 flex-shrink-0 rounded-full border border-white/10" />
                    )}
                    <span className={cn(
                      "text-xs",
                      isCompleted ? "text-ink-muted line-through" : isCurrent ? "text-ink" : "text-ink-faint"
                    )}>
                      {label}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="relative z-10 w-full max-w-sm px-4 text-center"
          >
            <div className="relative mx-auto mb-6 h-20 w-20">
              <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-2xl" />
              <div className="relative h-20 w-20 rounded-full border border-emerald-500/30 bg-emerald-500/15 flex items-center justify-center">
                <CheckCircle2 className="h-9 w-9 text-emerald-400" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-ink mb-2">Analysis Complete</h2>
            <p className="text-sm text-ink-muted mb-8">
              Your profile has been analyzed across 10 dimensions. Your optimization report is ready.
            </p>

            {result && (
              <div className="grid grid-cols-3 gap-3 mb-8">
                {[
                  { label: "Profile Score", val: String(result.scores.overall), color: "violet" },
                  { label: "SEO Score", val: String(result.scores.seo), color: "cyan" },
                  { label: "Improvements", val: String(result.priorityImprovements?.length ?? 0), color: "violet" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-center">
                    <p className={`text-xl font-bold font-display ${m.color === "violet" ? "text-violet-light" : "text-cyan-light"}`}>
                      {m.val}
                    </p>
                    <p className="text-[10px] text-ink-muted mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            )}

            <GlowButton
              href="/dashboard/results"
              size="lg"
              className="w-full justify-center"
              iconRight={<Zap className="h-4 w-4" />}
            >
              View Full Report
            </GlowButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
