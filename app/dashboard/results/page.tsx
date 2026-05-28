"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import {
  Type, AlignLeft, Search, Briefcase, Image, FileText, Network,
  RefreshCw, ArrowUpRight, Lightbulb,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { ScoreWidget } from "@/components/ui/score-widget"
import { MetricCard } from "@/components/ui/metric-card"
import { ContentPanel } from "@/components/ui/content-panel"
import { RadarPlaceholder } from "@/components/ui/radar-placeholder"
import { CopyButton } from "@/components/ui/copy-button"
import { BadgePill } from "@/components/ui/badge-pill"
import { GlowButton } from "@/components/ui/glow-button"
import { AnimatedTabs } from "@/components/ui/animated-tabs"
import { GlassCard } from "@/components/ui/glass-card"
import { cn } from "@/lib/utils"
import { useProfileStore } from "@/lib/store/profile-store"
import { useRegenerate } from "@/hooks/use-regenerate"
import type { GenerationType } from "@/lib/ai/types"

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
}

function RegenerateButton({ type, label }: { type: GenerationType; label?: string }) {
  const { regenerating } = useProfileStore()
  const { regenerate } = useRegenerate()
  const isLoading = !!regenerating[type]

  return (
    <button
      onClick={() => regenerate(type)}
      disabled={isLoading}
      className="inline-flex h-6 items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.04] px-2 text-[10px] text-ink-muted hover:text-ink-secondary disabled:opacity-50 transition-colors"
    >
      <RefreshCw className={cn("h-3 w-3", isLoading && "animate-spin")} />
      {label ?? "Regenerate"}
    </button>
  )
}

export default function ResultsPage() {
  const [activeTab, setActiveTab] = useState("overview")
  const router = useRouter()
  const { result, clearResult } = useProfileStore()

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "copy", label: "Copy Assets" },
    { id: "seo", label: "SEO Strategy" },
    { id: "content", label: "Content Plan" },
  ]

  if (!result) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-ink-muted">No analysis results found.</p>
          <GlowButton href="/dashboard/profile" variant="secondary" size="sm">
            Start Analysis
          </GlowButton>
        </div>
      </div>
    )
  }

  const { scores, priorityImprovements, headlines, about, seo, contentStrategy, brandIdentity, networkingStrategy, experienceOptimizations, executiveSummary } = result

  const radarData = [
    { label: "Headline", value: scores.headline },
    { label: "About", value: scores.about },
    { label: "SEO", value: scores.seo },
    { label: "Experience", value: scores.experience },
    { label: "Network", value: scores.network },
    { label: "Content", value: scores.content },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <SectionHeader
          eyebrow="Analysis Complete"
          title="Your Optimization Report"
          description={executiveSummary || "AI analysis across 10 professional positioning dimensions."}
          accentColor="violet"
        />
        <div className="flex items-center gap-2 mt-1 flex-shrink-0">
          <GlowButton
            onClick={() => { clearResult(); router.push("/dashboard/profile") }}
            variant="ghost"
            size="sm"
            icon={<RefreshCw className="h-3.5 w-3.5" />}
          >
            Re-analyze
          </GlowButton>
        </div>
      </div>

      <AnimatedTabs tabs={tabs} defaultTab="overview" onChange={setActiveTab} variant="underline" />

      {activeTab === "overview" && (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="space-y-5">
          {/* Hero score row */}
          <motion.div variants={itemVariants}>
            <GlassCard glow="violet" className="p-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
                <div className="flex-shrink-0 flex flex-col items-center gap-2">
                  <ScoreWidget score={scores.overall} size="lg" color="violet" label="Overall" />
                  <p className="text-xs text-ink-muted text-center">Profile Authority Score</p>
                </div>

                <div className="hidden sm:block w-px self-stretch bg-white/[0.06]" />
                <div className="sm:hidden h-px w-full bg-white/[0.06]" />

                <div className="flex-1 grid grid-cols-3 gap-4 sm:grid-cols-6">
                  {[
                    { key: "headline", label: "Headline", score: scores.headline, color: "violet" as const },
                    { key: "about", label: "About", score: scores.about, color: "cyan" as const },
                    { key: "seo", label: "SEO", score: scores.seo, color: "violet" as const },
                    { key: "experience", label: "Experience", score: scores.experience, color: "cyan" as const },
                    { key: "network", label: "Network", score: scores.network, color: "violet" as const },
                    { key: "content", label: "Content", score: scores.content, color: "cyan" as const },
                  ].map((s) => (
                    <div key={s.key} className="flex flex-col items-center gap-1">
                      <ScoreWidget score={s.score} size="sm" color={s.color} showLabel={false} animated={false} />
                      <span className="text-[10px] text-ink-muted">{s.label}</span>
                    </div>
                  ))}
                </div>

                <div className="hidden lg:block flex-shrink-0">
                  <RadarPlaceholder size={180} color="violet" data={radarData} />
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Key metrics row */}
          <motion.div variants={itemVariants}>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <MetricCard
                label="Headline Score"
                value={String(scores.headline)}
                trend={scores.headline >= 70 ? "up" : "down"}
                subtext="Profile headline"
                accent="violet"
              />
              <MetricCard
                label="SEO Score"
                value={String(scores.seo)}
                trend={scores.seo >= 70 ? "up" : "down"}
                subtext="Keyword discoverability"
                accent="cyan"
              />
              <MetricCard
                label="Keywords Found"
                value={String(seo?.keywords?.filter(k => k.category === "primary").length ?? 0)}
                subtext="Primary keywords"
                accent="violet"
              />
              <MetricCard
                label="Improvements"
                value={String(priorityImprovements?.length ?? 0)}
                subtext="Actionable suggestions"
                accent="cyan"
              />
            </div>
          </motion.div>

          {/* Priority improvements */}
          <motion.div variants={itemVariants}>
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-violet-300" />
                  <h3 className="text-sm font-semibold text-ink">High-Impact Improvements</h3>
                </div>
                <BadgePill variant="violet" size="xs">{priorityImprovements?.length ?? 0} total</BadgePill>
              </div>
              <div className="space-y-2">
                {(priorityImprovements ?? []).slice(0, 6).map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.06 }}
                    className="flex items-start gap-3 rounded-lg border border-white/[0.05] bg-white/[0.02] px-4 py-3"
                  >
                    <div className={cn(
                      "mt-0.5 h-2 w-2 flex-shrink-0 rounded-full",
                      item.impact === "high" ? "bg-violet-400" : item.impact === "medium" ? "bg-amber-400" : "bg-cyan-400"
                    )} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-ink mb-0.5">{item.area}</p>
                      <p className="text-xs text-ink-muted leading-relaxed">{item.action}</p>
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <BadgePill
                        variant={item.impact === "high" ? "violet" : item.impact === "medium" ? "warning" : "neutral"}
                        size="xs"
                      >
                        {item.impact}
                      </BadgePill>
                      <BadgePill variant="neutral" size="xs">{item.effort} effort</BadgePill>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Detailed sections */}
          <motion.div variants={itemVariants} className="space-y-3">
            {/* Headline */}
            <ContentPanel
              title="Headline Optimization"
              score={scores.headline}
              badge="AI Suggestions"
              badgeVariant="violet"
              icon={<Type className="h-4 w-4" />}
              actions={<RegenerateButton type="headlines" />}
            >
              <div className="space-y-3">
                <p className="text-xs text-ink-muted">
                  {headlines?.length > 0
                    ? "AI-optimized headline variants, ordered by positioning strength:"
                    : "No headline suggestions generated yet."}
                </p>
                {(headlines ?? []).map((h, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-start justify-between gap-3 rounded-lg border p-3",
                      i === 0 ? "border-violet-500/25 bg-violet-500/8" : "border-white/[0.06] bg-white/[0.02]"
                    )}
                  >
                    <div className="flex items-start gap-2.5 flex-1 min-w-0">
                      {i === 0 && (
                        <span className="flex-shrink-0 mt-0.5 text-[10px] font-bold text-violet-300 uppercase tracking-wider">
                          Best
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="text-xs text-ink leading-relaxed">{h.text}</p>
                        {h.angle && (
                          <p className="text-[10px] text-ink-muted mt-1">Angle: {h.angle}</p>
                        )}
                        {h.keywords?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {h.keywords.map((kw) => (
                              <BadgePill key={kw} variant="neutral" size="xs">{kw}</BadgePill>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <CopyButton text={h.text} size="xs" className="flex-shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            </ContentPanel>

            {/* About */}
            <ContentPanel
              title="About Section"
              score={scores.about}
              badge={about?.optimized ? "AI-Optimized" : "Rewrite Suggested"}
              badgeVariant="cyan"
              icon={<AlignLeft className="h-4 w-4" />}
              actions={
                <div className="flex items-center gap-1.5">
                  {about?.optimized && <CopyButton text={about.optimized} size="xs" />}
                  <RegenerateButton type="about" />
                </div>
              }
            >
              {about?.optimized ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-2">
                    <BadgePill variant="success" size="xs">Optimized</BadgePill>
                    <span className="text-[10px] text-ink-muted">{about.wordCount} words</span>
                    {about.keyThemes?.length > 0 && (
                      <div className="flex gap-1">
                        {about.keyThemes.map((t) => (
                          <BadgePill key={t} variant="neutral" size="xs">{t}</BadgePill>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/6 p-4">
                    <p className="text-xs text-ink leading-relaxed whitespace-pre-wrap">{about.optimized}</p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-ink-muted italic">
                  About section optimization not available. Try regenerating.
                </p>
              )}
            </ContentPanel>

            {/* SEO */}
            <ContentPanel
              title="SEO & Keyword Strategy"
              score={scores.seo}
              badge={`${seo?.keywords?.filter(k => k.category === "primary").length ?? 0} Primary Keywords`}
              badgeVariant="violet"
              icon={<Search className="h-4 w-4" />}
              actions={<RegenerateButton type="seo" />}
            >
              <div className="space-y-2">
                {(seo?.keywords ?? []).slice(0, 8).map((kw) => (
                  <div key={kw.keyword} className="flex items-center gap-3">
                    <div className={cn(
                      "h-1.5 w-1.5 rounded-full flex-shrink-0",
                      kw.category === "primary" ? "bg-violet-400" : kw.category === "secondary" ? "bg-cyan-400" : "bg-white/30"
                    )} />
                    <span className="text-xs text-ink flex-1">{kw.keyword}</span>
                    <div className="flex items-center gap-2">
                      <BadgePill
                        variant={kw.volume === "high" ? "violet" : "neutral"}
                        size="xs"
                      >
                        {kw.volume} vol
                      </BadgePill>
                      <BadgePill variant={kw.difficulty === "easy" ? "success" : kw.difficulty === "hard" ? "error" : "warning"} size="xs">
                        {kw.difficulty}
                      </BadgePill>
                    </div>
                  </div>
                ))}
                {(seo?.currentGaps ?? []).length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/[0.06]">
                    <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Gaps to fix</p>
                    {seo.currentGaps.slice(0, 3).map((gap, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-amber-300/80 mb-1">
                        <div className="h-1.5 w-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                        {gap}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </ContentPanel>

            {/* Experience */}
            <ContentPanel
              title="Experience Framing"
              score={scores.experience}
              badgeVariant="cyan"
              icon={<Briefcase className="h-4 w-4" />}
              actions={<RegenerateButton type="experience" />}
            >
              {(experienceOptimizations ?? []).length > 0 ? (
                <div className="space-y-4">
                  {experienceOptimizations.map((exp, i) => (
                    <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <p className="text-xs font-semibold text-ink">{exp.title}</p>
                          <p className="text-[10px] text-ink-muted">{exp.company}</p>
                        </div>
                        {exp.quantifiedImpacts?.length > 0 && (
                          <div className="flex gap-1">
                            {exp.quantifiedImpacts.slice(0, 2).map((m, j) => (
                              <BadgePill key={j} variant="cyan" size="xs">{m}</BadgePill>
                            ))}
                          </div>
                        )}
                      </div>
                      <ul className="space-y-1.5">
                        {exp.bullets.map((b, j) => (
                          <li key={j} className="flex items-start gap-2 text-xs text-ink-muted">
                            <div className="mt-1.5 h-1 w-1 rounded-full bg-cyan-400/60 flex-shrink-0" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-ink-muted italic text-center py-4">
                  Experience optimization not available. Upload a resume and regenerate.
                </p>
              )}
            </ContentPanel>

            {/* Brand Identity */}
            <ContentPanel
              title="Visual Branding & Identity"
              score={55}
              badgeVariant="violet"
              icon={<Image className="h-4 w-4" />}
              actions={<RegenerateButton type="brand" />}
            >
              {brandIdentity ? (
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg border border-violet-500/15 bg-violet-500/6 p-3 col-span-2">
                    <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-1">Archetype</p>
                    <p className="text-sm font-semibold text-ink">{brandIdentity.professionalArchetype}</p>
                    <p className="text-xs text-ink-muted mt-1">{brandIdentity.uniqueValueProposition}</p>
                  </div>
                  {brandIdentity.tagline && (
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 col-span-2">
                      <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-1">Tagline</p>
                      <p className="text-xs text-ink italic">&ldquo;{brandIdentity.tagline}&rdquo;</p>
                    </div>
                  )}
                  {(brandIdentity.brandVoice ?? []).length > 0 && (
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 col-span-2">
                      <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Brand Voice</p>
                      <div className="flex flex-wrap gap-1.5">
                        {brandIdentity.brandVoice.map((v) => (
                          <BadgePill key={v} variant="neutral" size="xs">{v}</BadgePill>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-xs text-ink-muted italic text-center py-4">Brand identity analysis pending.</p>
              )}
            </ContentPanel>

            {/* Content Strategy */}
            <ContentPanel
              title="Content Strategy"
              score={scores.content}
              badgeVariant="cyan"
              icon={<FileText className="h-4 w-4" />}
              actions={<RegenerateButton type="content" />}
            >
              {contentStrategy ? (
                <div className="space-y-4">
                  {(contentStrategy.pillars ?? []).length > 0 && (
                    <div>
                      <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Content Pillars</p>
                      <div className="flex flex-wrap gap-1.5">
                        {contentStrategy.pillars.map((p) => (
                          <BadgePill key={p} variant="cyan" size="xs">{p}</BadgePill>
                        ))}
                      </div>
                    </div>
                  )}
                  {(contentStrategy.samplePosts ?? []).length > 0 && (
                    <div>
                      <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Sample Posts</p>
                      <div className="space-y-3">
                        {contentStrategy.samplePosts.slice(0, 2).map((post, i) => (
                          <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                            <div className="flex items-center gap-2 mb-2">
                              <BadgePill variant="neutral" size="xs">{post.format}</BadgePill>
                              <BadgePill
                                variant={post.estimatedEngagement === "high" ? "success" : "neutral"}
                                size="xs"
                              >
                                {post.estimatedEngagement} engagement
                              </BadgePill>
                            </div>
                            <p className="text-xs font-medium text-ink mb-1">{post.hook}</p>
                            <p className="text-[11px] text-ink-muted leading-relaxed line-clamp-3">{post.body}</p>
                            <div className="mt-2 flex items-center justify-between">
                              <p className="text-[10px] text-cyan-400/80">{post.cta}</p>
                              <CopyButton text={`${post.hook}\n\n${post.body}\n\n${post.cta}`} size="xs" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <GlowButton href="/dashboard/content" variant="secondary" size="sm">
                    View Full Content Plan
                  </GlowButton>
                </div>
              ) : (
                <p className="text-xs text-ink-muted italic text-center py-4">Content strategy not available.</p>
              )}
            </ContentPanel>

            {/* Networking */}
            <ContentPanel
              title="Networking Strategy"
              score={scores.network}
              badge={scores.network < 60 ? "Priority Improvement" : undefined}
              badgeVariant="violet"
              icon={<Network className="h-4 w-4" />}
              actions={<RegenerateButton type="networking" />}
            >
              {networkingStrategy ? (
                <div className="space-y-4">
                  {(networkingStrategy.weeklyActions ?? []).length > 0 && (
                    <div>
                      <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Weekly Actions</p>
                      <ul className="space-y-1.5">
                        {networkingStrategy.weeklyActions.slice(0, 4).map((action, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-ink-muted">
                            <div className="mt-1.5 h-1 w-1 rounded-full bg-violet-400/60 flex-shrink-0" />
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {networkingStrategy.engagementTemplates?.connectionRequest && (
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-[10px] text-ink-muted uppercase tracking-wider">Connection Request Template</p>
                        <CopyButton text={networkingStrategy.engagementTemplates.connectionRequest} size="xs" />
                      </div>
                      <p className="text-xs text-ink-muted italic">
                        &ldquo;{networkingStrategy.engagementTemplates.connectionRequest}&rdquo;
                      </p>
                    </div>
                  )}
                  <GlowButton href="/dashboard/networking" variant="secondary" size="sm">
                    View Full Networking Plan
                  </GlowButton>
                </div>
              ) : (
                <p className="text-xs text-ink-muted italic text-center py-4">Networking strategy not available.</p>
              )}
            </ContentPanel>
          </motion.div>
        </motion.div>
      )}

      {/* Copy Assets tab */}
      {activeTab === "copy" && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
          {headlines?.length > 0 && (
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Type className="h-4 w-4 text-violet-300" />
                  <h3 className="text-sm font-semibold text-ink">Headline Variants</h3>
                </div>
                <RegenerateButton type="headlines" label="New variants" />
              </div>
              <div className="space-y-2">
                {headlines.map((h, i) => (
                  <div key={i} className={cn(
                    "flex items-start justify-between gap-3 rounded-lg border p-3",
                    i === 0 ? "border-violet-500/25 bg-violet-500/8" : "border-white/[0.06] bg-white/[0.02]"
                  )}>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        {i === 0 && <BadgePill variant="violet" size="xs">Recommended</BadgePill>}
                        <BadgePill variant="neutral" size="xs">{h.angle}</BadgePill>
                      </div>
                      <p className="text-xs text-ink leading-relaxed">{h.text}</p>
                    </div>
                    <CopyButton text={h.text} size="xs" className="flex-shrink-0 mt-0.5" />
                  </div>
                ))}
              </div>
            </GlassCard>
          )}

          {about?.optimized && (
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlignLeft className="h-4 w-4 text-cyan-300" />
                  <h3 className="text-sm font-semibold text-ink">About Section</h3>
                  <span className="text-[10px] text-ink-muted">{about.wordCount} words</span>
                </div>
                <div className="flex items-center gap-2">
                  <CopyButton text={about.optimized} size="xs" />
                  <RegenerateButton type="about" />
                </div>
              </div>
              <div className="rounded-lg border border-cyan-500/20 bg-cyan-500/6 p-4">
                <p className="text-xs text-ink leading-relaxed whitespace-pre-wrap">{about.optimized}</p>
              </div>
            </GlassCard>
          )}
        </motion.div>
      )}

      {/* SEO tab */}
      {activeTab === "seo" && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
          {seo ? (
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Search className="h-4 w-4 text-violet-300" />
                  <h3 className="text-sm font-semibold text-ink">Keyword Map</h3>
                  <ScoreWidget score={seo.score} size="sm" color="violet" showLabel={false} animated={false} />
                </div>
                <RegenerateButton type="seo" />
              </div>

              <div className="space-y-2 mb-4">
                {seo.keywords.map((kw) => (
                  <div key={kw.keyword} className="flex items-center gap-3 rounded-lg border border-white/[0.04] px-3 py-2">
                    <div className={cn(
                      "h-1.5 w-1.5 rounded-full flex-shrink-0",
                      kw.category === "primary" ? "bg-violet-400" : kw.category === "secondary" ? "bg-cyan-400" : "bg-white/20"
                    )} />
                    <span className="text-xs text-ink flex-1">{kw.keyword}</span>
                    <BadgePill variant="neutral" size="xs">{kw.category}</BadgePill>
                    <BadgePill variant={kw.volume === "high" ? "violet" : "neutral"} size="xs">{kw.volume} vol</BadgePill>
                    <BadgePill variant={kw.difficulty === "easy" ? "success" : kw.difficulty === "hard" ? "error" : "warning"} size="xs">{kw.difficulty}</BadgePill>
                  </div>
                ))}
              </div>

              {seo.recommendations?.length > 0 && (
                <div>
                  <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Recommendations</p>
                  <ul className="space-y-1.5">
                    {seo.recommendations.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-ink-muted">
                        <ArrowUpRight className="h-3.5 w-3.5 flex-shrink-0 mt-0.5 text-violet-400" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </GlassCard>
          ) : (
            <GlassCard className="p-16 flex flex-col items-center justify-center text-center gap-4">
              <p className="text-sm text-ink-muted">No SEO analysis available.</p>
            </GlassCard>
          )}
        </motion.div>
      )}

      {/* Content Plan tab */}
      {activeTab === "content" && (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="space-y-4">
          {contentStrategy ? (
            <GlassCard className="p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-cyan-300" />
                  <h3 className="text-sm font-semibold text-ink">Content Strategy</h3>
                  <BadgePill variant="neutral" size="xs">{contentStrategy.postFrequency}</BadgePill>
                </div>
                <RegenerateButton type="content" />
              </div>

              {contentStrategy.pillars?.length > 0 && (
                <div className="mb-4">
                  <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Content Pillars</p>
                  <div className="flex flex-wrap gap-2">
                    {contentStrategy.pillars.map((p) => (
                      <BadgePill key={p} variant="cyan" size="xs">{p}</BadgePill>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {(contentStrategy.samplePosts ?? []).map((post, i) => (
                  <div key={i} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <BadgePill variant="neutral" size="xs">{post.format}</BadgePill>
                      <BadgePill variant={post.estimatedEngagement === "high" ? "success" : "neutral"} size="xs">
                        {post.estimatedEngagement} engagement
                      </BadgePill>
                    </div>
                    <p className="text-xs font-semibold text-ink mb-1.5">{post.hook}</p>
                    <p className="text-xs text-ink-muted leading-relaxed mb-3">{post.body}</p>
                    <div className="flex items-center justify-between border-t border-white/[0.05] pt-3">
                      <p className="text-[10px] text-cyan-400/80 italic">{post.cta}</p>
                      <CopyButton text={`${post.hook}\n\n${post.body}\n\n${post.cta}`} size="xs" />
                    </div>
                  </div>
                ))}
              </div>

              {contentStrategy.voiceGuidelines?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <p className="text-[10px] text-ink-muted uppercase tracking-wider mb-2">Voice Guidelines</p>
                  <ul className="space-y-1">
                    {contentStrategy.voiceGuidelines.map((g, i) => (
                      <li key={i} className="text-xs text-ink-muted flex items-start gap-2">
                        <div className="mt-1.5 h-1 w-1 rounded-full bg-cyan-400/60 flex-shrink-0" />
                        {g}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </GlassCard>
          ) : (
            <GlassCard className="p-16 flex flex-col items-center justify-center text-center gap-4">
              <p className="text-sm text-ink-muted">No content strategy available.</p>
            </GlassCard>
          )}
        </motion.div>
      )}
    </div>
  )
}
