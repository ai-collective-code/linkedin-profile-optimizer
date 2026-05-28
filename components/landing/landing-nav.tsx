"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Sparkles } from "lucide-react"
import { GlowButton } from "@/components/ui/glow-button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
]

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 px-4 py-3 transition-all duration-300",
        scrolled && "bg-midnight/80 backdrop-blur-2xl border-b border-white/[0.06]"
      )}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Logo */}
        <motion.a
          href="/"
          className="flex items-center gap-2.5"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
          <div className="relative">
            <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center shadow-[0_0_16px_rgba(124,58,237,0.5)]">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
            <div className="absolute -inset-1 rounded-xl bg-violet-500/20 blur-sm -z-10" />
          </div>
          <div>
            <span className="text-sm font-bold text-ink font-display">Identity Engine</span>
            <span className="ml-1 text-[10px] text-ink-muted">by AI Collective</span>
          </div>
        </motion.a>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 + i * 0.06 }}
              className="relative group px-3 py-1.5 text-sm text-ink-muted hover:text-ink-secondary transition-colors rounded-lg hover:bg-white/[0.04]"
              whileHover={{ y: -1 }}
            >
              {item.label}
              <span className="absolute inset-x-3 bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-200 bg-gradient-to-r from-violet-500/60 to-cyan-500/40 rounded-full" />
            </motion.a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-2">
          <motion.a
            href="/dashboard"
            className="hidden sm:inline text-sm text-ink-muted hover:text-ink-secondary transition-colors px-3 py-1.5 rounded-lg hover:bg-white/[0.04]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
          >
            Sign in
          </motion.a>
          <GlowButton href="/dashboard/profile" size="sm">
            Get Started
          </GlowButton>
        </div>
      </div>
    </motion.header>
  )
}
