"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Copy, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface CopyButtonProps {
  text: string
  size?: "xs" | "sm" | "md"
  className?: string
  label?: string
}

export function CopyButton({ text, size = "sm", className, label }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {}
  }

  const sizeMap = { xs: "h-6 w-6", sm: "h-7 w-7", md: "h-8 w-8" }
  const iconSize = { xs: "h-3 w-3", sm: "h-3.5 w-3.5", md: "h-4 w-4" }

  return (
    <motion.button
      onClick={handleCopy}
      whileTap={{ scale: 0.88 }}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
      title={copied ? "Copied!" : "Copy to clipboard"}
      className={cn(
        "relative inline-flex items-center justify-center rounded-md border overflow-hidden",
        "transition-[background-color,border-color,color,box-shadow] duration-200",
        copied
          ? [
            "border-emerald-500/35 bg-emerald-500/[0.12] text-emerald-400",
            "shadow-[0_0_12px_rgba(16,185,129,0.25)]",
          ]
          : [
            "border-white/[0.09] bg-white/[0.04] text-ink-muted",
            "hover:border-white/[0.14] hover:bg-white/[0.07] hover:text-ink-secondary",
          ],
        label ? "gap-1.5 px-2.5 w-auto" : sizeMap[size],
        className
      )}
    >
      {/* Success ripple */}
      <AnimatePresence>
        {copied && (
          <motion.span
            key="ripple"
            className="absolute inset-0 rounded-md bg-emerald-500/15 pointer-events-none"
            initial={{ scale: 0.5, opacity: 0.8 }}
            animate={{ scale: 2, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="relative flex items-center gap-1.5 z-10"
          >
            <Check className={iconSize[size]} />
            {label && <span className="text-xs font-medium">Copied</span>}
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.15 }}
            className="relative flex items-center gap-1.5 z-10"
          >
            <Copy className={iconSize[size]} />
            {label && <span className="text-xs font-medium">{label}</span>}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
