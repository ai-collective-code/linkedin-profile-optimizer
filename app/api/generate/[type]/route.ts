import { NextRequest } from "next/server"
import { getAnthropicClient, MODEL } from "@/lib/ai/client"
import { SYSTEM_PROMPT } from "@/lib/ai/prompts/system"
import { buildGenerationPrompt } from "@/lib/ai/prompts/generation"
import type { GenerationType, ProfileInput } from "@/lib/ai/types"

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ type: string }> }
) {
  const { type } = await params
  const { profile, existingContent } = (await req.json()) as {
    profile: ProfileInput
    existingContent?: string
  }

  const genType = type as GenerationType
  const prompt = buildGenerationPrompt(genType, profile, existingContent)

  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const client = getAnthropicClient()
        const anthropicStream = client.messages.stream({
          model: MODEL,
          max_tokens: 4000,
          thinking: { type: "adaptive" },
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }] as any,
          messages: [{ role: "user", content: prompt }],
        })

        for await (const event of anthropicStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            const data = `data: ${JSON.stringify({ chunk: event.delta.text })}\n\n`
            controller.enqueue(encoder.encode(data))
          }
        }

        controller.enqueue(encoder.encode(`data: ${JSON.stringify({ done: true })}\n\n`))
      } catch (err) {
        const message = err instanceof Error ? err.message : "Generation failed"
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify({ error: message })}\n\n`)
        )
      } finally {
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  })
}
