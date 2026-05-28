"use client"

import { motion } from "framer-motion"
import { Brain, Search, TrendingUp, Layers, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const FEATURES = [
  {
    icon: Brain,
    title: "Headline Intelligence",
    description:
      "Transform your headline into a magnetic professional statement that surfaces in top recruiter searches and attracts high-signal opportunities.",
    gradient: "from-violet-500/15 to-violet-600/5",
    accent: "violet" as const,
    stat: "3.8×",
    statLabel: "more profile views",
  },
  {
    icon: Search,
    title: "Recruiter SEO Engine",
    description:
      "Our semantic keyword model analyzes 10,000+ recruiter search patterns to position your profile exactly where the right people are looking.",
    gradient: "from-cyan-500/15 to-cyan-600/5",
    accent: "cyan" as const,
    stat: "Top 5%",
    statLabel: "search visibility",
  },
  {
    icon: TrendingUp,
    title: "Authority Score System",
    description:
      "Real-time scoring across 12 professional positioning dimensions. Know exactly where you stand and what to improve next.",
    gradient: "from-violet-500/12 to-cyan-500/8",
    accent: "violet" as const,
    stat: "12",
    statLabel: "scoring dimensions",
  },
  {
    icon: Layers,
    title: "Content Strategy Engine",
    description:
      "AI-generated posting frameworks, thought leadership angles, and engagement templates calibrated to your voice and audience.",
    gradient: "from-cyan-500/12 to-violet-500/8",
    accent: "cyan" as const,
    stat: "40+",
    statLabel: "content templates",
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
}

export function FeaturesSection() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
        <div className="absolute left-1/4 bottom-0 h-px w-1/2 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink-muted mb-4">
            What we optimize
          </span>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl tracking-tight mb-3">
            Every layer of your{" "}
            <span className="text-gradient-hero">professional presence</span>
          </h2>
          <p className="text-ink-muted max-w-xl mx-auto text-base leading-relaxed">
            We don&apos;t just optimize keywords. We rebuild the narrative architecture of how the world perceives you.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
        >
          {FEATURES.map((feature) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={cn(
                  "group relative rounded-2xl border border-white/[0.06] overflow-hidden",
                  "bg-gradient-to-br", feature.gradient,
                  "backdrop-blur-xl p-6",
                  "hover:border-white/[0.12] transition-[border-color,box-shadow] duration-300",
                  feature.accent === "violet"
                    ? "hover:shadow-[0_12px_40px_rgba(124,58,237,0.18)]"
                    : "hover:shadow-[0_12px_40px_rgba(6,182,212,0.15)]"
                )}
              >
                {/* Inner glow on hover */}
                <div className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                  "bg-gradient-to-br",
                  feature.accent === "violet"
                    ? "from-violet-500/8 to-transparent"
                    : "from-cyan-500/8 to-transparent"
                )} />

                <div className="relative z-10">
                  {/* Icon + stat row */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn(
                      "flex h-11 w-11 items-center justify-center rounded-xl border",
                      feature.accent === "violet"
                        ? "border-violet-500/20 bg-violet-500/12 text-violet-300"
                        : "border-cyan-500/20 bg-cyan-500/12 text-cyan-300"
                    )}>
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="text-right">
                      <p className={cn(
                        "text-2xl font-bold font-display tabular-nums",
                        feature.accent === "violet" ? "text-violet-light" : "text-cyan-light"
                      )}>
                        {feature.stat}
                      </p>
                      <p className="text-[10px] text-ink-muted">{feature.statLabel}</p>
                    </div>
                  </div>

                  <h3 className="text-base font-semibold text-ink mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    {feature.description}
                  </p>

                  {/* Learn more link */}
                  <div className={cn(
                    "mt-4 flex items-center gap-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 group-hover:translate-x-0 -translate-x-1 transition-all duration-300",
                    feature.accent === "violet" ? "text-violet-300" : "text-cyan-300"
                  )}>
                    Learn more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

