"use client"

import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { Bell, Search, ChevronRight, Zap, Menu } from "lucide-react"
import { cn } from "@/lib/utils"

const ROUTE_META: Record<string, { label: string; description?: string }> = {
  "/dashboard": { label: "Overview", description: "Command center" },
  "/dashboard/profile": { label: "Profile Input", description: "Configure your profile" },
  "/dashboard/analyze": { label: "AI Analysis", description: "Running optimization" },
  "/dashboard/results": { label: "Results", description: "Optimization report" },
  "/dashboard/content": { label: "Content Strategy", description: "AI content plan" },
  "/dashboard/networking": { label: "Networking", description: "Connection roadmap" },
  "/dashboard/settings": { label: "Settings", description: "Account preferences" },
}

interface TopNavProps {
  onSearchOpen?: () => void
  onMobileMenuOpen?: () => void
}

export function TopNav({ onSearchOpen, onMobileMenuOpen }: TopNavProps) {
  const pathname = usePathname()
  const meta = ROUTE_META[pathname] ?? { label: "Dashboard" }

  return (
    <header className="h-14 flex items-center justify-between px-4 sm:px-6 border-b border-white/[0.05] bg-midnight/70 backdrop-blur-2xl flex-shrink-0 relative z-10">
      {/* Left: hamburger + breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile hamburger */}
        <motion.button
          onClick={onMobileMenuOpen}
          whileTap={{ scale: 0.94 }}
          className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-ink-muted hover:text-ink-secondary hover:border-white/[0.12] transition-colors"
        >
          <Menu className="h-4 w-4" />
        </motion.button>

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="hidden sm:block text-xs text-ink-muted/70 font-medium">AI Collective</span>
          <ChevronRight className="hidden sm:block h-3 w-3 text-ink-faint flex-shrink-0" />
          <span className="text-sm font-semibold text-ink truncate">{meta.label}</span>
          {meta.description && (
            <>
              <ChevronRight className="h-3 w-3 text-ink-faint flex-shrink-0 hidden lg:block" />
              <span className="text-xs text-ink-muted hidden lg:block truncate">{meta.description}</span>
            </>
          )}
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Search trigger — desktop */}
        <motion.button
          onClick={onSearchOpen}
          whileHover={{ scale: 1.01 }}
          className={cn(
            "hidden md:flex items-center gap-2 rounded-lg border",
            "border-white/[0.07] bg-white/[0.025] px-3 py-1.5 text-xs text-ink-muted",
            "hover:border-white/[0.11] hover:bg-white/[0.04] hover:text-ink-secondary",
            "transition-colors duration-150 cursor-pointer group"
          )}
        >
          <Search className="h-3.5 w-3.5" />
          <span>Search or jump to...</span>
          <kbd className="ml-1 flex h-4 items-center rounded bg-white/[0.06] px-1.5 text-[10px] font-medium text-ink-muted group-hover:bg-white/[0.09] transition-colors">
            ⌘K
          </kbd>
        </motion.button>

        {/* Mobile search */}
        <motion.button
          onClick={onSearchOpen}
          whileTap={{ scale: 0.93 }}
          className="md:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-ink-muted hover:text-ink-secondary transition-colors"
        >
          <Search className="h-4 w-4" />
        </motion.button>

        {/* Run analysis CTA */}
        <motion.a
          href="/dashboard/analyze"
          className={cn(
            "hidden sm:flex items-center gap-1.5 rounded-lg",
            "bg-violet-500/12 border border-violet-500/[0.22] px-3 py-1.5",
            "text-xs font-semibold text-violet-300",
            "hover:bg-violet-500/20 hover:border-violet-400/35 transition-all duration-150"
          )}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 500, damping: 28 }}
        >
          <Zap className="h-3.5 w-3.5" />
          Run Analysis
        </motion.a>

        {/* Notifications */}
        <motion.button
          whileTap={{ scale: 0.93 }}
          className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-ink-muted hover:text-ink-secondary hover:border-white/[0.11] transition-colors"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_6px_rgba(167,139,250,0.9)]" />
        </motion.button>

        {/* Avatar */}
        <div className="relative">
          <div className="h-7 w-7 rounded-full bg-gradient-to-br from-violet-500/80 to-cyan-500/60 border border-white/[0.12] flex items-center justify-center cursor-pointer hover:border-white/20 hover:shadow-[0_0_12px_rgba(124,58,237,0.35)] transition-all duration-200">
            <span className="text-[10px] font-bold text-white">AC</span>
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 border border-midnight shadow-[0_0_5px_rgba(52,211,153,0.7)]" />
        </div>
      </div>
    </header>
  )
}
