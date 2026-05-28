"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles, Zap, Shield, Clock } from "lucide-react"
import { GlowButton } from "@/components/ui/glow-button"

const TRUST_ITEMS = [
  { icon: Zap, text: "Results in under 2 minutes" },
  { icon: Shield, text: "No data stored or shared" },
  { icon: Clock, text: "Free to start, no card required" },
]

export function CTASection() {
  return (
    <section className="relative py-28 px-4 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-600/6 to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute left-1/4 bottom-0 h-px w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="flex flex-col items-center gap-6"
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-500/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold text-violet-300">
            <Sparkles className="h-3 w-3" />
            Start your transformation
          </span>

          {/* Headline */}
          <h2 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl leading-tight">
            Your next opportunity is{" "}
            <span className="text-gradient-hero">
              searching for you
            </span>
          </h2>

          <p className="text-base text-ink-muted max-w-lg leading-relaxed">
            Join thousands of builders who&apos;ve transformed their LinkedIn into a
            high-authority signal that attracts the right opportunities automatically.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <GlowButton
              href="/dashboard/profile"
              size="lg"
              icon={<Sparkles className="h-4 w-4" />}
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              Optimize My LinkedIn
            </GlowButton>
            <GlowButton href="/dashboard" variant="ghost" size="lg">
              Explore Dashboard
            </GlowButton>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-5 pt-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.text} className="flex items-center gap-2 text-xs text-ink-muted">
                  <Icon className="h-3.5 w-3.5 text-violet-400" />
                  {item.text}
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

