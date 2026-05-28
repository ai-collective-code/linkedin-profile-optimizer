"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  UserCircle,
  Zap,
  BarChart3,
  FileText,
  Network,
  Settings,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  X,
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
}

const NAV_ITEMS = [
  { icon: "LayoutDashboard", label: "Overview", href: "/dashboard" },
  { icon: "UserCircle", label: "Profile Input", href: "/dashboard/profile" },
  { icon: "Zap", label: "AI Analysis", href: "/dashboard/analyze" },
  { icon: "BarChart3", label: "Results", href: "/dashboard/results" },
  { icon: "FileText", label: "Content Strategy", href: "/dashboard/content" },
  { icon: "Network", label: "Networking", href: "/dashboard/networking" },
]

interface SidebarProps {
  defaultCollapsed?: boolean
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function Sidebar({ defaultCollapsed = false, mobileOpen = false, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(defaultCollapsed)
  const pathname = usePathname()

  const sidebarContent = (
    <motion.aside
      animate={{ width: collapsed ? 64 : 240 }}
      transition={{ type: "spring", stiffness: 380, damping: 32, mass: 0.9 }}
      className={cn(
        "relative flex h-full flex-col overflow-hidden",
        "bg-midnight/85 backdrop-blur-2xl",
        "border-r border-white/[0.06]",
        "flex-shrink-0"
      )}
    >
      {/* Logo */}
      <div className={cn(
        "flex h-14 items-center border-b border-white/[0.05] flex-shrink-0",
        collapsed ? "justify-center px-0" : "px-4 gap-3"
      )}>
        <div className="relative flex-shrink-0">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center shadow-[0_0_18px_rgba(124,58,237,0.6)]">
            <Sparkles className="h-3.5 w-3.5 text-white" />
          </div>
          <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-br from-violet-500/30 to-cyan-500/20 blur-sm -z-10" />
        </div>

        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.18 }}
              className="min-w-0 flex-1"
            >
              <p className="text-sm font-bold text-ink leading-tight truncate font-display tracking-tight">
                Identity Engine
              </p>
              <p className="text-[10px] text-ink-muted leading-tight truncate mt-0.5">by AI Collective</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile close */}
        {mobileOpen && (
          <button
            onClick={onMobileClose}
            className="ml-auto flex-shrink-0 md:hidden flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.08] text-ink-muted hover:text-ink-secondary transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 space-y-0.5 px-2 no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const Icon = iconMap[item.icon]
          const isActive = pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href))

          return (
            <Link key={item.href} href={item.href} onClick={onMobileClose}>
              <motion.div
                className={cn(
                  "relative flex items-center rounded-lg transition-colors duration-150 cursor-pointer group",
                  collapsed ? "h-10 w-10 mx-auto justify-center" : "h-9 px-3 gap-3",
                  isActive
                    ? "text-violet-200"
                    : "text-ink-muted hover:bg-white/[0.04] hover:text-ink-secondary"
                )}
                whileHover={{ x: collapsed ? 0 : 2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                title={collapsed ? item.label : undefined}
              >
                {/* Active background */}
                {isActive && (
                  <motion.div
                    layoutId="nav-active-bg"
                    className="absolute inset-0 rounded-lg bg-violet-500/[0.14] border border-violet-500/[0.22]"
                    style={{ boxShadow: "0 0 12px rgba(124,58,237,0.12)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                {/* Active left bar */}
                {isActive && (
                  <motion.div
                    layoutId="nav-active-bar"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[2.5px] h-5 rounded-full bg-violet-400"
                    style={{ boxShadow: "0 0 10px rgba(167,139,250,0.9)" }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}

                <Icon className={cn(
                  "h-4 w-4 flex-shrink-0 z-10 relative transition-colors duration-150",
                  isActive ? "text-violet-300" : "group-hover:text-ink-secondary"
                )} />

                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm font-medium truncate z-10 relative"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-white/[0.05] py-3 px-2 space-y-0.5 flex-shrink-0">
        <Link href="/dashboard/settings">
          <div className={cn(
            "flex items-center rounded-lg text-ink-muted transition-colors hover:bg-white/[0.04] hover:text-ink-secondary cursor-pointer group",
            collapsed ? "h-10 w-10 mx-auto justify-center" : "h-9 px-3 gap-3"
          )}>
            <Settings className="h-4 w-4 flex-shrink-0" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-sm font-medium truncate"
                >
                  Settings
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </Link>

        {/* User */}
        <div className={cn(
          "flex items-center rounded-lg transition-colors hover:bg-white/[0.04] cursor-pointer mt-1",
          collapsed ? "h-10 w-10 mx-auto justify-center" : "h-10 px-3 gap-3"
        )}>
          <div className="relative flex-shrink-0">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-violet-500/70 to-cyan-500/50 border border-white/10 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white">AC</span>
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 border border-midnight shadow-[0_0_6px_rgba(52,211,153,0.7)]" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-xs font-semibold text-ink truncate">AI Collective</p>
                <p className="text-[10px] text-violet-400/80 truncate">Pro Plan</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse toggle — desktop only */}
      <button
        onClick={() => setCollapsed((v) => !v)}
        className={cn(
          "absolute -right-3 top-[72px] z-30 hidden md:flex",
          "h-6 w-6 rounded-full border border-white/[0.12] bg-surface-elevated",
          "items-center justify-center",
          "text-ink-muted hover:text-ink-secondary hover:border-white/20 transition-colors",
          "shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
        )}
      >
        {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
      </button>
    </motion.aside>
  )

  return sidebarContent
}
