"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { ProfileInput, AnalysisResult, GenerationType } from "@/lib/ai/types"

type RegeneratingState = Partial<Record<GenerationType, boolean>>

interface ProfileStore {
  // Profile input
  profile: ProfileInput
  setProfile: (data: Partial<ProfileInput>) => void
  resetProfile: () => void

  // Analysis result
  result: AnalysisResult | null
  setResult: (result: AnalysisResult) => void
  clearResult: () => void

  // Analysis state
  isAnalyzing: boolean
  analysisProgress: number
  analysisStep: string
  setAnalyzing: (analyzing: boolean) => void
  setAnalysisProgress: (progress: number, step: string) => void

  // Per-section regenerating
  regenerating: RegeneratingState
  setRegenerating: (type: GenerationType, value: boolean) => void

  // Streaming content (for live token display)
  streamingContent: Partial<Record<GenerationType, string>>
  appendStreamingContent: (type: GenerationType, chunk: string) => void
  clearStreamingContent: (type: GenerationType) => void
}

const INITIAL_PROFILE: ProfileInput = {
  linkedinUrl: "",
  fullName: "",
  currentRole: "",
  currentHeadline: "",
  currentAbout: "",
  targetRole: "",
  industry: "",
  yearsExperience: "",
  topSkills: [],
  goals: [],
  experience: [],
  resumeText: "",
  linkedinText: "",
  additionalContext: "",
}

export const useProfileStore = create<ProfileStore>()(
  persist(
    (set) => ({
      profile: INITIAL_PROFILE,
      setProfile: (data) =>
        set((state) => ({ profile: { ...state.profile, ...data } })),
      resetProfile: () => set({ profile: INITIAL_PROFILE }),

      result: null,
      setResult: (result) => set({ result }),
      clearResult: () => set({ result: null }),

      isAnalyzing: false,
      analysisProgress: 0,
      analysisStep: "",
      setAnalyzing: (analyzing) => set({ isAnalyzing: analyzing }),
      setAnalysisProgress: (progress, step) =>
        set({ analysisProgress: progress, analysisStep: step }),

      regenerating: {},
      setRegenerating: (type, value) =>
        set((state) => ({
          regenerating: { ...state.regenerating, [type]: value },
        })),

      streamingContent: {},
      appendStreamingContent: (type, chunk) =>
        set((state) => ({
          streamingContent: {
            ...state.streamingContent,
            [type]: (state.streamingContent[type] ?? "") + chunk,
          },
        })),
      clearStreamingContent: (type) =>
        set((state) => ({
          streamingContent: { ...state.streamingContent, [type]: "" },
        })),
    }),
    {
      name: "acie-profile-store",
      // Don't persist transient UI states
      partialize: (state) => ({
        profile: state.profile,
        result: state.result,
      }),
    }
  )
)
