import { NextRequest } from "next/server"
import { getAnthropicClient, MODEL } from "@/lib/ai/client"
import { SYSTEM_PROMPT } from "@/lib/ai/prompts/system"
import { buildAnalysisPrompt } from "@/lib/ai/prompts/analysis"
import { parseJSON, makeSSEStream } from "@/lib/ai/utils"
import type { ProfileInput, AnalysisResult } from "@/lib/ai/types"

export async function POST(req: NextRequest) {
  const profile = (await req.json()) as ProfileInput

  return makeSSEStream(async (send) => {
    const steps = [
      { step: "Parsing profile data", progress: 5 },
      { step: "Evaluating headline effectiveness", progress: 15 },
      { step: "Analyzing About section", progress: 25 },
      { step: "Scoring experience bullets", progress: 35 },
      { step: "Running SEO keyword audit", progress: 45 },
      { step: "Mapping content opportunities", progress: 55 },
      { step: "Building brand identity", progress: 65 },
      { step: "Designing networking roadmap", progress: 75 },
      { step: "Generating optimized copy", progress: 85 },
      { step: "Finalizing recommendations", progress: 95 },
    ]

    let stepIndex = 0
    const stepInterval = setInterval(() => {
      if (stepIndex < steps.length) {
        const { step, progress } = steps[stepIndex]
        send({ type: "progress", data: { step, progress } })
        stepIndex++
      } else {
        clearInterval(stepInterval)
      }
    }, 1800)

    try {
      const client = getAnthropicClient()
      const prompt = buildAnalysisPrompt(profile)

      let fullText = ""
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: 8000,
        thinking: { type: "adaptive" },
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }] as any,
        messages: [{ role: "user", content: prompt }],
      })

      for await (const event of stream) {
        if (
          event.type === "content_block_delta" &&
          event.delta.type === "text_delta"
        ) {
          fullText += event.delta.text
        }
      }

      clearInterval(stepInterval)
      send({ type: "progress", data: { step: "Analysis complete", progress: 100 } })

      const result = parseJSON<AnalysisResult>(fullText)
      result.analyzedAt = new Date().toISOString()

      send({ type: "result", data: result })
      send({ type: "done", data: null })
    } catch (err) {
      clearInterval(stepInterval)
      throw err
    }
  })
}
