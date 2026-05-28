export interface ProfileInput {
  linkedinUrl?: string
  fullName?: string
  currentRole?: string
  currentHeadline?: string
  currentAbout?: string
  targetRole?: string
  industry?: string
  yearsExperience?: string
  topSkills?: string[]
  goals?: string[]
  experience?: ExperienceEntry[]
  resumeText?: string
  linkedinText?: string
  additionalContext?: string
}

export interface ExperienceEntry {
  title: string
  company: string
  duration: string
  description: string
}

export interface HeadlineVariant {
  text: string
  angle: string
  keywords: string[]
}

export interface AboutSection {
  optimized: string
  wordCount: number
  keyThemes: string[]
}

export interface ExperienceOptimization {
  title: string
  company: string
  bullets: string[]
  quantifiedImpacts: string[]
}

export interface SEOKeyword {
  keyword: string
  category: "primary" | "secondary" | "long-tail"
  volume: "high" | "medium" | "low"
  difficulty: "easy" | "medium" | "hard"
}

export interface SEOAnalysis {
  score: number
  keywords: SEOKeyword[]
  currentGaps: string[]
  recommendations: string[]
}

export interface ContentPost {
  hook: string
  body: string
  cta: string
  format: "story" | "list" | "insight" | "case-study"
  estimatedEngagement: "high" | "medium" | "low"
}

export interface ContentStrategy {
  pillars: string[]
  postFrequency: string
  samplePosts: ContentPost[]
  contentCalendarThemes: string[]
  voiceGuidelines: string[]
}

export interface BrandElement {
  type: "color" | "tone" | "archetype" | "differentiator"
  value: string
  rationale: string
}

export interface BrandIdentity {
  professionalArchetype: string
  uniqueValueProposition: string
  brandVoice: string[]
  visualDirection: string
  brandElements: BrandElement[]
  tagline: string
}

export interface NetworkingTarget {
  personaType: string
  searchTerms: string[]
  connectionMessage: string
  engagementStrategy: string
}

export interface NetworkingStrategy {
  targetPersonas: NetworkingTarget[]
  weeklyActions: string[]
  engagementTemplates: {
    connectionRequest: string
    followUp: string
    valueAdd: string
  }
  communityRecommendations: string[]
}

export interface ScoreBreakdown {
  overall: number
  headline: number
  about: number
  experience: number
  seo: number
  network: number
  content: number
}

export interface PriorityImprovement {
  area: string
  impact: "high" | "medium" | "low"
  effort: "low" | "medium" | "high"
  action: string
}

export interface AnalysisResult {
  scores: ScoreBreakdown
  priorityImprovements: PriorityImprovement[]
  headlines: HeadlineVariant[]
  about: AboutSection
  experienceOptimizations: ExperienceOptimization[]
  seo: SEOAnalysis
  contentStrategy: ContentStrategy
  brandIdentity: BrandIdentity
  networkingStrategy: NetworkingStrategy
  executiveSummary: string
  analyzedAt: string
}

export type GenerationType =
  | "headlines"
  | "about"
  | "experience"
  | "seo"
  | "content"
  | "brand"
  | "networking"
