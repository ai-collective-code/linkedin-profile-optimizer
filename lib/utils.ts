import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatScore(score: number): string {
  return score.toFixed(0)
}

export function getScoreColor(score: number): "violet" | "cyan" | "silver" {
  if (score >= 75) return "violet"
  if (score >= 50) return "cyan"
  return "silver"
}

export function getScoreLabel(score: number): string {
  if (score >= 85) return "Exceptional"
  if (score >= 70) return "Strong"
  if (score >= 55) return "Good"
  if (score >= 40) return "Developing"
  return "Needs Work"
}
