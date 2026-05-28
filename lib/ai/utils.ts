export function parseJSON<T>(raw: string): T {
  // Strip markdown code fences if present
  let cleaned = raw.trim()
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```(?:json)?\n?/, "").replace(/\n?```$/, "").trim()
  }
  return JSON.parse(cleaned) as T
}

export interface SSEEvent {
  type: string
  data: unknown
}

export function encodeSSE(event: SSEEvent): string {
  return `data: ${JSON.stringify(event)}\n\n`
}

export function makeSSEStream(
  generator: (send: (event: SSEEvent) => void) => Promise<void>
): Response {
  const encoder = new TextEncoder()
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: SSEEvent) => {
        controller.enqueue(encoder.encode(encodeSSE(event)))
      }
      try {
        await generator(send)
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error"
        send({ type: "error", data: { message } })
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
