"use client"

import { useState, useEffect, useCallback } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  LayoutDashboard,
  UserCircle,
  Zap,
  BarChart3,
  FileText,
  Network,
  Settings,
  Download,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  UserCircle,
  Zap,
  BarChart3,
  FileText,
  Network,
  Settings,
  Download,
}

const ITEMS = [
  { icon: "LayoutDashboard", label: "Go to Overview", href: "/dashboard", group: "Navigate" },
  { icon: "UserCircle", label: "Edit Profile Input", href: "/dashboard/profile", group: "Navigate" },
  { icon: "Zap", label: "Run New Analysis", href: "/dashboard/analyze", group: "Actions" },
  { icon: "BarChart3", label: "View Results", href: "/dashboard/results", group: "Navigate" },
  { icon: "FileText", label: "Content Strategy", href: "/dashboard/content", group: "Navigate" },
  { icon: "Network", label: "Networking Plan", href: "/dashboard/networking", group: "Navigate" },
  { icon: "Download", label: "Export Report", href: "#", group: "Actions" },
  { icon: "Settings", label: "Open Settings", href: "/dashboard/settings", group: "Actions" },
]

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState(0)
  const router = useRouter()

  const filtered = ITEMS.filter(
    (item) =>
      item.label.toLowerCase().includes(query.toLowerCase()) ||
      item.group.toLowerCase().includes(query.toLowerCase())
  )

  const groups = [...new Set(filtered.map((i) => i.group))]

  const handleSelect = useCallback(
    (href: string) => {
      if (href !== "#") router.push(href)
      onClose()
      setQuery("")
    },
    [router, onClose]
  )

  useEffect(() => {
    setSelected(0)
  }, [query])

  useEffect(() => {
    if (!open) {
      setQuery("")
      setSelected(0)
    }
  }, [open])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open) return
      if (e.key === "Escape") { onClose(); return }
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setSelected((v) => Math.min(v + 1, filtered.length - 1))
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setSelected((v) => Math.max(v - 1, 0))
      }
      if (e.key === "Enter") {
        e.preventDefault()
        const item = filtered[selected]
        if (item) handleSelect(item.href)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open, filtered, selected, handleSelect, onClose])

  let globalIndex = 0

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ type: "spring", stiffness: 500, damping: 35, duration: 0.2 }}
            className="fixed left-1/2 top-[18%] z-50 w-full max-w-lg -translate-x-1/2 px-4"
          >
            <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-surface/95 shadow-2xl shadow-black/60 backdrop-blur-2xl">
              {/* Input */}
              <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3.5">
                <Search className="h-4 w-4 flex-shrink-0 text-ink-muted" />
                <input
                  autoFocus
                  type="text"
                  placeholder="Search pages, actions..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted outline-none"
                />
                <kbd className="flex h-5 items-center rounded border border-white/10 bg-white/[0.06] px-1.5 text-[10px] font-medium text-ink-muted">
                  ESC
                </kbd>
              </div>

              {/* Results */}
              <div className="max-h-72 overflow-y-auto py-2">
                {filtered.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-ink-muted">
                    No results for &ldquo;{query}&rdquo;
                  </p>
                ) : (
                  groups.map((group) => (
                    <div key={group}>
                      <p className="px-4 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                        {group}
                      </p>
                      {filtered
                        .filter((i) => i.group === group)
                        .map((item) => {
                          const Icon = iconMap[item.icon]
                          const idx = globalIndex++
                          const isSelected = selected === idx

                          return (
                            <button
                              key={item.href + item.label}
                              onClick={() => handleSelect(item.href)}
                              onMouseEnter={() => setSelected(idx)}
                              className={cn(
                                "w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors",
                                isSelected
                                  ? "bg-violet-500/12 text-ink"
                                  : "text-ink-secondary hover:bg-white/[0.03]"
                              )}
                            >
                              <span
                                className={cn(
                                  "flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg border",
                                  isSelected
                                    ? "border-violet-500/30 bg-violet-500/15 text-violet-300"
                                    : "border-white/[0.08] bg-white/[0.04] text-ink-muted"
                                )}
                              >
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="flex-1 text-left">{item.label}</span>
                              {isSelected && (
                                <ArrowRight className="h-3.5 w-3.5 text-ink-muted" />
                              )}
                            </button>
                          )
                        })}
                    </div>
                  ))
                )}
              </div>

              {/* Footer */}
              <div className="border-t border-white/[0.06] px-4 py-2.5 flex items-center gap-4">
                <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                  <kbd className="rounded border border-white/10 bg-white/[0.04] px-1 py-0.5">↑↓</kbd>
                  navigate
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                  <kbd className="rounded border border-white/10 bg-white/[0.04] px-1 py-0.5">↵</kbd>
                  select
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-ink-muted">
                  <kbd className="rounded border border-white/10 bg-white/[0.04] px-1 py-0.5">ESC</kbd>
                  dismiss
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
