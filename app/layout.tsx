import type { Metadata, Viewport } from "next"
import "./globals.css"

const inter = { variable: "" }
const geist = { variable: "" }
const geistMono = { variable: "" }

export const metadata: Metadata = {
  title: {
    default: "AI Collective Identity Engine",
    template: "%s | AI Collective Identity Engine",
  },
  description:
    "AI-powered personal branding optimization for modern builders, engineers, operators, and creators.",
  keywords: ["LinkedIn optimization", "personal branding", "AI", "profile optimization"],
  authors: [{ name: "AI Collective" }],
  openGraph: {
    type: "website",
    siteName: "AI Collective Identity Engine",
    title: "Transform Your LinkedIn Into a High-Authority AI Startup Profile",
    description:
      "AI-powered personal branding optimization for modern builders, engineers, operators, and creators.",
  },
}

export const viewport: Viewport = {
  themeColor: "#0B1020",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geist.variable} ${geistMono.variable} h-full dark`}
      suppressHydrationWarning
    >
      <body className="h-full bg-midnight font-sans text-ink antialiased">
        {children}
      </body>
    </html>
  )
}
