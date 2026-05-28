"use client"

import { useProfileStore } from "@/lib/store/profile-store"
import { parseJSON } from "@/lib/ai/utils"
import type { GenerationType, AnalysisResult } from "@/lib/ai/types"

export function useRegenerate() {
  const {
    profile,
    result,
    setResult,
    setRegenerating,
    clearStreamingContent,
    appendStreamingContent,
  } = useProfileStore()

  async function regenerate(type: GenerationType, existingContent?: string) {
    if (!result) return

    setRegenerating(type, true)
    clearStreamingContent(type)

    try {
      const res = await fetch(`/api/generate/${type}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, existingContent }),
      })

      if (!res.ok || !res.body) {
        throw new Error(`Regeneration failed: ${res.status}`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""
      let fullText = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n\n")
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          const payload = JSON.parse(line.slice(6))

          if (payload.chunk) {
            fullText += payload.chunk
            appendStreamingContent(type, payload.chunk)
          } else if (payload.done) {
            // Parse the complete JSON and merge into result
            try {
              const parsed = parseJSON(fullText)
              const updatedResult = mergeResult(result, type, parsed)
              setResult(updatedResult)
            } catch {
              // If JSON parse fails, keep existing result
            }
          }
        }
      }
    } finally {
      setRegenerating(type, false)
    }
  }

  return { regenerate }
}

function mergeResult(
  result: AnalysisResult,
  type: GenerationType,
  parsed: unknown
): AnalysisResult {
  switch (type) {
    case "headlines":
      return { ...result, headlines: parsed as AnalysisResult["headlines"] }
    case "about":
      return { ...result, about: parsed as AnalysisResult["about"] }
    case "experience":
      return {
        ...result,
        experienceOptimizations: parsed as AnalysisResult["experienceOptimizations"],
      }
    case "seo":
      return { ...result, seo: parsed as AnalysisResult["seo"] }
    case "content":
      return {
        ...result,
        contentStrategy: parsed as AnalysisResult["contentStrategy"],
      }
    case "brand":
      return {
        ...result,
        brandIdentity: parsed as AnalysisResult["brandIdentity"],
      }
    case "networking":
      return {
        ...result,
        networkingStrategy: parsed as AnalysisResult["networkingStrategy"],
      }
    default:
      return result
  }
}
