"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Link as Linkedin,
  Target,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  FileText,
  X,
  Plus,
  ChevronDown,
  User,
  Zap,
  Briefcase,
  Loader2,
} from "lucide-react"
import { SectionHeader } from "@/components/ui/section-header"
import { GlowButton } from "@/components/ui/glow-button"
import { GlassCard } from "@/components/ui/glass-card"
import { cn } from "@/lib/utils"
import { useProfileStore } from "@/lib/store/profile-store"
import { useAnalysis } from "@/hooks/use-analysis"

const STEPS = [
  { id: 1, label: "Profile", icon: Linkedin, description: "Connect your LinkedIn" },
  { id: 2, label: "Background", icon: Briefcase, description: "Career details" },
  { id: 3, label: "Goals", icon: Target, description: "Define your objectives" },
  { id: 4, label: "Review", icon: CheckCircle2, description: "Confirm and analyze" },
]

const GOALS = [
  "Land a role at a top AI startup",
  "Attract inbound recruiter outreach",
  "Grow thought leadership presence",
  "Showcase technical expertise",
  "Build enterprise sales pipeline",
  "Transition to a new industry",
  "Raise my consulting rate",
  "Build a creator / audience brand",
]

const ROLES = [
  "Software Engineer",
  "Product Manager",
  "Founder / Operator",
  "Designer",
  "Data Scientist / ML Engineer",
  "Go-to-Market / Sales",
  "Marketing",
  "Other",
]

const INDUSTRIES = [
  "AI / Machine Learning",
  "SaaS / Software",
  "Fintech",
  "Healthcare / Biotech",
  "E-commerce / Retail",
  "Consulting / Professional Services",
  "Media / Content",
  "Other",
]

const EXPERIENCE_YEARS = ["0–2 years", "3–5 years", "6–10 years", "11–15 years", "15+ years"]

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-0 mb-10">
      {STEPS.map((step, i) => {
        const Icon = step.icon
        const state = current === step.id ? "active" : current > step.id ? "done" : "pending"
        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <motion.div
                animate={{ scale: state === "active" ? 1.08 : 1 }}
                className={cn(
                  "flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-300",
                  state === "active" && "border-violet-500 bg-violet-500/20 shadow-[0_0_16px_rgba(124,58,237,0.4)]",
                  state === "done" && "border-emerald-500/60 bg-emerald-500/15",
                  state === "pending" && "border-white/10 bg-white/[0.03]"
                )}
              >
                {state === "done" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : (
                  <Icon className={cn("h-4 w-4", state === "active" ? "text-violet-300" : "text-ink-muted")} />
                )}
              </motion.div>
              <span className={cn(
                "text-[10px] font-medium whitespace-nowrap",
                state === "active" ? "text-violet-300" : state === "done" ? "text-emerald-400" : "text-ink-muted"
              )}>
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={cn(
                "h-px flex-1 mx-2 mb-5 min-w-[40px] transition-colors duration-500",
                current > step.id ? "bg-emerald-500/40" : "bg-white/[0.06]"
              )} />
            )}
          </div>
        )
      })}
    </div>
  )
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return (
    <label className="text-xs font-medium text-ink-muted uppercase tracking-wider mb-1.5 block">
      {children}
    </label>
  )
}

function TextInput({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-ink",
        "placeholder:text-ink-muted outline-none",
        "border-white/[0.08] focus:border-violet-500/40 transition-colors duration-200"
      )}
    />
  )
}

function TextArea({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  rows?: number
}) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={rows}
      className={cn(
        "w-full rounded-lg border bg-white/[0.04] px-4 py-3 text-sm text-ink resize-none",
        "placeholder:text-ink-muted outline-none",
        "border-white/[0.08] focus:border-violet-500/40 transition-colors duration-200"
      )}
    />
  )
}

function SelectInput({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  options: string[]
  placeholder: string
}) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-lg border border-white/[0.08] bg-white/[0.04] px-4 py-3 text-sm text-ink outline-none focus:border-violet-500/40 transition-colors pr-10"
      >
        <option value="" disabled className="bg-[#111827]">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} className="bg-[#111827]">{o}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted pointer-events-none" />
    </div>
  )
}

function UploadCard({
  title,
  description,
  accept,
  fileType,
  onUpload,
}: {
  title: string
  description: string
  accept: string
  fileType: "resume" | "linkedin"
  onUpload: (text: string, type: "resume" | "linkedin") => void
}) {
  const [dragging, setDragging] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    setUploading(true)
    setError(null)
    try {
      const fd = new FormData()
      fd.append("file", file)
      const res = await fetch("/api/upload", { method: "POST", body: fd })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Upload failed")
      setFileName(file.name)
      onUpload(data.text, fileType)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <motion.div
      className={cn(
        "relative rounded-xl border-2 border-dashed transition-all duration-200 cursor-pointer",
        "flex flex-col items-center justify-center gap-3 p-8 text-center",
        dragging ? "border-violet-500/60 bg-violet-500/8" :
        fileName ? "border-emerald-500/40 bg-emerald-500/5" :
        error ? "border-red-500/40 bg-red-500/5" :
        "border-white/[0.1] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
      )}
      onClick={() => !fileName && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        const f = e.dataTransfer.files[0]
        if (f) handleFile(f)
      }}
      whileHover={{ scale: 1.01 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.txt,.md"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0]
          if (f) handleFile(f)
        }}
      />

      {uploading ? (
        <>
          <Loader2 className="h-7 w-7 text-violet-400 animate-spin" />
          <p className="text-sm text-ink-muted">Parsing file...</p>
        </>
      ) : fileName ? (
        <>
          <CheckCircle2 className="h-8 w-8 text-emerald-400" />
          <div>
            <p className="text-sm font-medium text-ink">{fileName}</p>
            <p className="text-xs text-ink-muted">Parsed successfully</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setFileName(null); onUpload("", fileType) }}
            className="absolute top-3 right-3 rounded-full p-1 hover:bg-white/10 text-ink-muted transition-colors"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </>
      ) : (
        <>
          <div className={cn(
            "flex h-12 w-12 items-center justify-center rounded-xl border",
            dragging ? "border-violet-500/30 bg-violet-500/15 text-violet-300" :
            "border-white/[0.08] bg-white/[0.04] text-ink-muted"
          )}>
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-medium text-ink">{title}</p>
            <p className="text-xs text-ink-muted mt-0.5">{description}</p>
            <p className="text-[10px] text-ink-faint mt-1">{accept}</p>
          </div>
          {error && <p className="text-xs text-red-400">{error}</p>}
          <span className="inline-flex items-center gap-1.5 text-xs text-violet-300 font-medium">
            <Plus className="h-3 w-3" /> Click or drag to upload
          </span>
        </>
      )}
    </motion.div>
  )
}

const pageVariants = {
  enter: { opacity: 0, x: 20 },
  center: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
}

export default function ProfileInputPage() {
  const [step, setStep] = useState(1)
  const [launching, setLaunching] = useState(false)
  const [launchError, setLaunchError] = useState<string | null>(null)
  const { profile, setProfile } = useProfileStore()
  const { startAnalysis } = useAnalysis()

  function toggleGoal(goal: string) {
    const current = profile.goals ?? []
    setProfile({
      goals: current.includes(goal)
        ? current.filter((g) => g !== goal)
        : [...current, goal],
    })
  }

  async function handleStartAnalysis() {
    setLaunching(true)
    setLaunchError(null)
    try {
      await startAnalysis()
    } catch (err) {
      setLaunchError(err instanceof Error ? err.message : "Analysis failed")
      setLaunching(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <SectionHeader
        eyebrow={`Step ${step} of ${STEPS.length}`}
        title="Set Up Your Profile"
        description="Tell us about your professional background so we can build your optimization strategy."
        className="mb-8"
      />

      <StepIndicator current={step} />

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={pageVariants}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <GlassCard className="p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-ink mb-1">LinkedIn Profile</h3>
                <p className="text-sm text-ink-muted">Your basic profile information.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <FieldLabel>Full Name</FieldLabel>
                  <TextInput
                    value={profile.fullName ?? ""}
                    onChange={(v) => setProfile({ fullName: v })}
                    placeholder="Jane Smith"
                  />
                </div>

                <div>
                  <FieldLabel>LinkedIn URL</FieldLabel>
                  <div className="relative">
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted">
                      <Linkedin className="h-4 w-4" />
                    </div>
                    <input
                      type="url"
                      placeholder="https://linkedin.com/in/your-profile"
                      value={profile.linkedinUrl ?? ""}
                      onChange={(e) => setProfile({ linkedinUrl: e.target.value })}
                      className={cn(
                        "w-full rounded-lg border bg-white/[0.04] pl-10 pr-4 py-3 text-sm text-ink",
                        "placeholder:text-ink-muted outline-none",
                        "border-white/[0.08] focus:border-violet-500/40 transition-colors duration-200"
                      )}
                    />
                  </div>
                </div>

                <div>
                  <FieldLabel>Current Role / Title</FieldLabel>
                  <SelectInput
                    value={profile.currentRole ?? ""}
                    onChange={(v) => setProfile({ currentRole: v })}
                    options={ROLES}
                    placeholder="Select your role..."
                  />
                </div>

                <div>
                  <FieldLabel>Current LinkedIn Headline</FieldLabel>
                  <TextInput
                    value={profile.currentHeadline ?? ""}
                    onChange={(v) => setProfile({ currentHeadline: v })}
                    placeholder="e.g. Senior Engineer @ Stripe | Building fintech infrastructure"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-violet-500/15 bg-violet-500/8 p-3.5">
                <div className="h-7 w-7 flex-shrink-0 rounded-full bg-violet-500/20 flex items-center justify-center">
                  <Zap className="h-3.5 w-3.5 text-violet-300" />
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  We only read your public profile. No login or special permissions required.
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={pageVariants}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="space-y-4"
          >
            <GlassCard className="p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-ink mb-1">Career Background</h3>
                <p className="text-sm text-ink-muted">Help us understand where you are and where you want to go.</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel>Industry</FieldLabel>
                  <SelectInput
                    value={profile.industry ?? ""}
                    onChange={(v) => setProfile({ industry: v })}
                    options={INDUSTRIES}
                    placeholder="Select industry..."
                  />
                </div>
                <div>
                  <FieldLabel>Years of Experience</FieldLabel>
                  <SelectInput
                    value={profile.yearsExperience ?? ""}
                    onChange={(v) => setProfile({ yearsExperience: v })}
                    options={EXPERIENCE_YEARS}
                    placeholder="Select range..."
                  />
                </div>
              </div>

              <div>
                <FieldLabel>Target Role / Next Career Move</FieldLabel>
                <TextInput
                  value={profile.targetRole ?? ""}
                  onChange={(v) => setProfile({ targetRole: v })}
                  placeholder="e.g. Head of Engineering, VP Product, Founding Engineer"
                />
              </div>

              <div>
                <FieldLabel>Top 5 Skills (comma-separated)</FieldLabel>
                <TextInput
                  value={profile.topSkills?.join(", ") ?? ""}
                  onChange={(v) =>
                    setProfile({
                      topSkills: v
                        .split(",")
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="e.g. React, TypeScript, System Design, Leadership, Go"
                />
              </div>

              <div>
                <FieldLabel>Current About / Summary (paste from LinkedIn)</FieldLabel>
                <TextArea
                  value={profile.currentAbout ?? ""}
                  onChange={(v) => setProfile({ currentAbout: v })}
                  placeholder="Paste your current LinkedIn summary here for more accurate analysis..."
                  rows={5}
                />
              </div>
            </GlassCard>

            <GlassCard className="p-6 space-y-4">
              <div>
                <h3 className="text-base font-semibold text-ink mb-1">Upload Documents</h3>
                <p className="text-sm text-ink-muted">Optional but strongly recommended. Enables deeper analysis.</p>
              </div>
              <div className="grid gap-4">
                <UploadCard
                  title="Resume / CV"
                  description="Cross-references your experience framing"
                  accept="PDF or TXT up to 10MB"
                  fileType="resume"
                  onUpload={(text) => setProfile({ resumeText: text })}
                />
                <UploadCard
                  title="LinkedIn Data Export"
                  description="Upload your LinkedIn profile export for maximum accuracy"
                  accept="TXT up to 5MB"
                  fileType="linkedin"
                  onUpload={(text) => setProfile({ linkedinText: text })}
                />
              </div>
            </GlassCard>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={pageVariants}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <GlassCard className="p-6 space-y-5">
              <div>
                <h3 className="text-base font-semibold text-ink mb-1">What are your primary goals?</h3>
                <p className="text-sm text-ink-muted">Select all that apply. This shapes your optimization strategy.</p>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {GOALS.map((goal) => {
                  const selected = (profile.goals ?? []).includes(goal)
                  return (
                    <motion.button
                      key={goal}
                      onClick={() => toggleGoal(goal)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-lg border p-3 text-left text-xs font-medium transition-all",
                        selected
                          ? "border-violet-500/35 bg-violet-500/12 text-violet-200"
                          : "border-white/[0.07] bg-white/[0.02] text-ink-muted hover:border-white/15 hover:text-ink-secondary"
                      )}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={cn(
                        "h-4 w-4 flex-shrink-0 rounded-sm border flex items-center justify-center",
                        selected ? "border-violet-500 bg-violet-500" : "border-white/20"
                      )}>
                        {selected && <CheckCircle2 className="h-3 w-3 text-white" />}
                      </div>
                      {goal}
                    </motion.button>
                  )
                })}
              </div>

              {(profile.goals?.length ?? 0) > 0 && (
                <p className="text-xs text-violet-300">
                  {profile.goals?.length} goal{profile.goals?.length !== 1 ? "s" : ""} selected
                </p>
              )}

              <div>
                <FieldLabel>Additional context (optional)</FieldLabel>
                <TextArea
                  value={profile.additionalContext ?? ""}
                  onChange={(v) => setProfile({ additionalContext: v })}
                  placeholder="Anything else we should know? Recent wins, specific challenges, companies you're targeting..."
                  rows={3}
                />
              </div>
            </GlassCard>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            variants={pageVariants}
            initial="enter" animate="center" exit="exit"
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="space-y-4"
          >
            <GlassCard className="p-6 space-y-4">
              <h3 className="text-base font-semibold text-ink">Review your setup</h3>

              <div className="space-y-2">
                {[
                  {
                    icon: User,
                    label: "Name",
                    value: profile.fullName || "Not provided",
                    ok: !!profile.fullName,
                  },
                  {
                    icon: Linkedin,
                    label: "LinkedIn URL",
                    value: profile.linkedinUrl || "Not provided",
                    ok: !!profile.linkedinUrl,
                  },
                  {
                    icon: Briefcase,
                    label: "Current Role",
                    value: profile.currentRole || "Not selected",
                    ok: !!profile.currentRole,
                  },
                  {
                    icon: Target,
                    label: "Goals",
                    value: (profile.goals?.length ?? 0) > 0 ? `${profile.goals?.length} selected` : "None selected",
                    ok: (profile.goals?.length ?? 0) > 0,
                  },
                  {
                    icon: FileText,
                    label: "Resume",
                    value: profile.resumeText ? "Uploaded" : "Not provided",
                    ok: !!profile.resumeText,
                  },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-4 py-3"
                    >
                      <Icon className="h-4 w-4 text-ink-muted flex-shrink-0" />
                      <span className="text-xs text-ink-muted flex-shrink-0">{item.label}</span>
                      <span className="ml-auto text-xs font-medium text-ink truncate">{item.value}</span>
                      {item.ok ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                      ) : (
                        <div className="h-4 w-4 rounded-full border border-white/20 flex-shrink-0" />
                      )}
                    </div>
                  )
                })}
              </div>

              <div className="rounded-lg border border-violet-500/20 bg-gradient-to-r from-violet-500/8 to-transparent p-4">
                <p className="text-sm font-medium text-ink mb-1">Ready to analyze</p>
                <p className="text-xs text-ink-muted">
                  Claude will analyze your profile across 10 dimensions and generate a full optimization strategy in about 60 seconds.
                </p>
              </div>

              {launchError && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/8 p-3">
                  <p className="text-xs text-red-400">{launchError}</p>
                </div>
              )}
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <GlowButton
          variant="ghost"
          onClick={() => setStep((v) => Math.max(1, v - 1))}
          disabled={step === 1}
          icon={<ArrowLeft className="h-4 w-4" />}
        >
          Back
        </GlowButton>

        <div className="flex items-center gap-1.5">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={cn(
                "rounded-full transition-all duration-300",
                step === s.id ? "h-2 w-5 bg-violet-400" :
                step > s.id ? "h-2 w-2 bg-emerald-500/60" :
                "h-2 w-2 bg-white/[0.1]"
              )}
            />
          ))}
        </div>

        {step < 4 ? (
          <GlowButton
            onClick={() => setStep((v) => Math.min(4, v + 1))}
            iconRight={<ArrowRight className="h-4 w-4" />}
          >
            Continue
          </GlowButton>
        ) : (
          <GlowButton
            onClick={handleStartAnalysis}
            disabled={launching}
            iconRight={launching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Zap className="h-4 w-4" />}
          >
            {launching ? "Launching..." : "Run Analysis"}
          </GlowButton>
        )}
      </div>
    </div>
  )
}
