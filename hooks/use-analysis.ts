"use client"

import { useRouter } from "next/navigation"
import { useProfileStore } from "@/lib/store/profile-store"
import type { AnalysisResult } from "@/lib/ai/types"

export function useAnalysis() {
  const router = useRouter()
  const {
    profile,
    setAnalyzing,
    setAnalysisProgress,
    setResult,
  } = useProfileStore()

  async function startAnalysis() {
    setAnalyzing(true)
    setAnalysisProgress(0, "Initializing...")
    router.push("/dashboard/analyze")

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      })

      if (!res.ok || !res.body) {
        throw new Error(`Analysis request failed: ${res.status}`)
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n\n")
        buffer = lines.pop() ?? ""

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue
          const payload = JSON.parse(line.slice(6))

          if (payload.type === "progress") {
            setAnalysisProgress(payload.data.progress, payload.data.step)
          } else if (payload.type === "result") {
            setResult(payload.data as AnalysisResult)
          } else if (payload.type === "done") {
            setAnalyzing(false)
            router.push("/dashboard/results")
          } else if (payload.type === "error") {
            throw new Error(payload.data.message)
          }
        }
      }
    } catch (err) {
      setAnalyzing(false)
      setAnalysisProgress(0, "")
      throw err
    }
  }

  return { startAnalysis }
}
