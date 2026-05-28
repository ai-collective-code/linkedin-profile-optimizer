"use client"

import { motion } from "framer-motion"

export function DashboardPreviewMock() {
  return (
    <section id="preview" className="relative py-24 px-4 overflow-hidden">
      {/* Section background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-violet-600/6 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          className="text-center mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-violet-light mb-3">
            The Platform
          </p>
          <h2 className="text-3xl font-bold text-ink sm:text-4xl tracking-tight">
            A command center for your{" "}
            <span className="text-gradient-violet">professional identity</span>
          </h2>
          <p className="mt-3 text-base text-ink-muted max-w-lg mx-auto">
            Real-time scoring, AI recommendations, and actionable steps in one premium workspace.
          </p>
        </motion.div>

        {/* Dashboard preview window */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
          className="relative"
        >
          {/* Window glow */}
          <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-violet-600/15 via-transparent to-cyan-600/10 blur-2xl" />

          {/* Browser chrome */}
          <div className="relative rounded-2xl border border-white/[0.1] bg-surface/60 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/60">
            {/* Title bar */}
            <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3 bg-white/[0.02]">
              <div className="flex gap-1.5">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              </div>
              <div className="flex-1 mx-4">
                <div className="mx-auto max-w-xs rounded-md border border-white/[0.06] bg-white/[0.04] px-3 py-1 text-center text-[10px] text-ink-muted">
                  app.aiidentityengine.com/dashboard
                </div>
              </div>
            </div>

            {/* App layout */}
            <div className="flex h-[420px]">
              {/* Mock sidebar */}
              <div className="w-48 border-r border-white/[0.05] bg-midnight/60 p-3 flex flex-col gap-1">
                <div className="flex items-center gap-2 px-2 py-2 mb-2">
                  <div className="h-5 w-5 rounded bg-gradient-to-br from-violet-500 to-violet-700" />
                  <div className="h-2.5 w-20 rounded-full bg-white/10" />
                </div>
                {[
                  { label: "Overview", active: true, color: "violet" },
                  { label: "Profile Input", active: false },
                  { label: "AI Analysis", active: false },
                  { label: "Results", active: false },
                  { label: "Content", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-2 rounded-md px-2 py-1.5 ${
                      item.active ? "bg-violet-500/12 border border-violet-500/15" : ""
                    }`}
                  >
                    <div className={`h-3 w-3 rounded-sm ${item.active ? "bg-violet-400/60" : "bg-white/[0.08]"}`} />
                    <div className={`h-2 rounded-full ${item.active ? "w-14 bg-violet-300/50" : "w-12 bg-white/[0.08]"}`} />
                  </div>
                ))}
              </div>

              {/* Mock main content */}
              <div className="flex-1 p-5 overflow-hidden">
                {/* Top metrics row */}
                <div className="grid grid-cols-4 gap-3 mb-4">
                  {[
                    { label: "Profile Score", val: "84", color: "violet" },
                    { label: "SEO Rank", val: "Top 8%", color: "cyan" },
                    { label: "Headline Score", val: "76", color: "violet" },
                    { label: "Visibility", val: "High", color: "cyan" },
                  ].map((m, i) => (
                    <motion.div
                      key={m.label}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                      className="rounded-lg border border-white/[0.06] bg-white/[0.03] p-3"
                    >
                      <div className="h-1.5 w-10 rounded-full bg-white/10 mb-2" />
                      <div className={`text-sm font-semibold ${m.color === "violet" ? "text-violet-300" : "text-cyan-300"}`}>
                        {m.val}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Main content area */}
                <div className="grid grid-cols-3 gap-3 h-[calc(100%-80px)]">
                  {/* Score circle */}
                  <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4 flex flex-col items-center justify-center gap-3">
                    <div className="relative h-20 w-20">
                      <svg className="-rotate-90 h-20 w-20" viewBox="0 0 80 80">
                        <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="5" />
                        <circle
                          cx="40" cy="40" r="34" fill="none"
                          stroke="#8B5CF6" strokeWidth="5" strokeLinecap="round"
                          strokeDasharray={`${2 * Math.PI * 34}`}
                          strokeDashoffset={`${2 * Math.PI * 34 * (1 - 0.84)}`}
                          style={{ filter: "drop-shadow(0 0 6px rgba(139,92,246,0.7))" }}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-lg font-bold text-violet-light">84</span>
                      </div>
                    </div>
                    <div className="space-y-1.5 w-full">
                      {[78, 92, 65, 88].map((v, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className="w-12 h-1.5 bg-white/5 rounded-full overflow-hidden flex-shrink-0">
                            <motion.div
                              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-violet-400"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${v}%` }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.6 + i * 0.1, duration: 0.6 }}
                            />
                          </div>
                          <div className="h-1.5 w-8 rounded-full bg-white/[0.08]" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="col-span-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                    <div className="h-2 w-24 rounded-full bg-white/10 mb-3" />
                    <div className="space-y-2">
                      {[
                        { text: "Optimize headline with AI-suggested positioning...", badge: "High Impact", color: "violet" },
                        { text: "Add 3 missing high-value keywords to About section...", badge: "SEO", color: "cyan" },
                        { text: "Update experience descriptions with impact metrics...", badge: "Medium", color: "silver" },
                        { text: "Add featured section with proof of work items...", badge: "Authority", color: "violet" },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + i * 0.08 }}
                          className="flex items-start gap-2.5 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2"
                        >
                          <div className={`mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
                            item.color === "violet" ? "bg-violet-400" : item.color === "cyan" ? "bg-cyan-400" : "bg-silver"
                          }`} />
                          <p className="text-[10px] text-ink-muted leading-relaxed line-clamp-1">{item.text}</p>
                          <span className={`ml-auto flex-shrink-0 text-[9px] font-semibold rounded-full px-1.5 py-0.5 ${
                            item.color === "violet" ? "bg-violet-500/15 text-violet-300" : item.color === "cyan" ? "bg-cyan-500/15 text-cyan-300" : "bg-white/5 text-silver"
                          }`}>
                            {item.badge}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating annotation cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="absolute -left-4 top-1/3 hidden lg:block"
          >
            <div className="rounded-xl border border-violet-500/20 bg-surface/80 backdrop-blur-xl px-3 py-2.5 shadow-lg">
              <p className="text-[10px] text-ink-muted mb-0.5">Profile Score</p>
              <p className="text-lg font-bold text-violet-light">84/100</p>
              <p className="text-[9px] text-emerald-400">â†‘ +12 this week</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute -right-4 bottom-1/3 hidden lg:block"
          >
            <div className="rounded-xl border border-cyan-500/20 bg-surface/80 backdrop-blur-xl px-3 py-2.5 shadow-lg">
              <p className="text-[10px] text-ink-muted mb-0.5">Recruiter Visibility</p>
              <p className="text-lg font-bold text-cyan-light">Top 8%</p>
              <p className="text-[9px] text-cyan-400">â†‘ Industry ranking</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

