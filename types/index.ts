export interface NavItem {
  icon: string
  label: string
  href: string
  description?: string
  badge?: string
}

export interface Feature {
  icon: string
  title: string
  description: string
  gradient: string
  accent: "violet" | "cyan"
}

export interface ScoreSection {
  id: string
  label: string
  score: number
  maxScore: number
  color: "violet" | "cyan" | "silver"
  trend?: "up" | "down" | "neutral"
  delta?: number
}

export interface ProfileStep {
  id: number
  title: string
  description: string
  completed: boolean
  active: boolean
}

export interface MetricData {
  label: string
  value: string | number
  delta?: string
  trend?: "up" | "down" | "neutral"
  subtext?: string
}

export interface ResultSection {
  id: string
  label: string
  icon: string
  color: "violet" | "cyan"
  score?: number
  content?: string
  suggestions?: string[]
}

export type AccentColor = "violet" | "cyan" | "silver"
export type CardSize = "sm" | "md" | "lg"
export type ButtonVariant = "primary" | "secondary" | "ghost" | "destructive"
export type ButtonSize = "xs" | "sm" | "md" | "lg"
