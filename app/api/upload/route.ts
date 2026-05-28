import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File | null

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const mimeType = file.type
    let text = ""

    if (mimeType === "application/pdf") {
      // Dynamic import to avoid bundling pdf-parse unless needed
      try {
        const pdfParseModule = await import("pdf-parse")
        const pdfParse = (pdfParseModule as unknown as { default: (buf: Buffer) => Promise<{ text: string }> }).default ?? pdfParseModule
        const data = await pdfParse(buffer)
        text = data.text
      } catch {
        return NextResponse.json(
          { error: "PDF parsing failed — try uploading a text file instead" },
          { status: 422 }
        )
      }
    } else if (
      mimeType === "text/plain" ||
      mimeType === "text/markdown" ||
      file.name.endsWith(".txt") ||
      file.name.endsWith(".md")
    ) {
      text = buffer.toString("utf-8")
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Upload a PDF or TXT file." },
        { status: 415 }
      )
    }

    // Trim to 8000 chars to stay within prompt budget
    const trimmed = text.slice(0, 8000)
    const fileType = file.name.toLowerCase().includes("linkedin") ? "linkedin" : "resume"

    return NextResponse.json({ text: trimmed, fileType, charCount: trimmed.length })
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
