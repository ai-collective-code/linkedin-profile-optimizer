import { LandingNav } from "@/components/landing/landing-nav"
import { Hero } from "@/components/landing/hero"
import { DashboardPreviewMock } from "@/components/landing/dashboard-preview-mock"
import { FeaturesSection } from "@/components/landing/features-section"
import { CTASection } from "@/components/landing/cta-section"
import { Sparkles } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-midnight">
      <LandingNav />
      <Hero />
      <DashboardPreviewMock />
      <FeaturesSection />
      <CTASection />

      {/* Footer */}
      <footer className="border-t border-white/[0.05] py-10 px-4">
        <div className="mx-auto max-w-6xl flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-md bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center">
              <Sparkles className="h-2.5 w-2.5 text-white" />
            </div>
            <span className="text-xs text-ink-muted">
              AI Collective Identity Engine — Built for the modern builder
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-ink-muted">
            <a href="#" className="hover:text-ink-secondary transition-colors">Privacy</a>
            <a href="#" className="hover:text-ink-secondary transition-colors">Terms</a>
            <a href="#" className="hover:text-ink-secondary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
