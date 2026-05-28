export const NAV_ITEMS = [
  {
    icon: "LayoutDashboard",
    label: "Overview",
    href: "/dashboard",
    description: "Your optimization command center",
  },
  {
    icon: "UserCircle",
    label: "Profile Input",
    href: "/dashboard/profile",
    description: "Import and configure your LinkedIn profile",
  },
  {
    icon: "Zap",
    label: "AI Analysis",
    href: "/dashboard/analyze",
    description: "Run your optimization analysis",
  },
  {
    icon: "BarChart3",
    label: "Results",
    href: "/dashboard/results",
    description: "Your optimization recommendations",
  },
  {
    icon: "FileText",
    label: "Content Strategy",
    href: "/dashboard/content",
    description: "AI-generated content frameworks",
  },
  {
    icon: "Network",
    label: "Networking",
    href: "/dashboard/networking",
    description: "Strategic connection roadmap",
  },
] as const

export const FEATURES = [
  {
    icon: "Brain",
    title: "Headline Intelligence",
    description:
      "Transform your headline into a magnetic professional statement that surfaces in top recruiter searches and attracts high-signal opportunities.",
    gradient: "from-violet-500/20 to-violet-600/5",
    accent: "violet",
  },
  {
    icon: "Search",
    title: "Recruiter SEO Engine",
    description:
      "Our semantic keyword model analyzes 10,000+ recruiter search patterns to position your profile exactly where the right people are looking.",
    gradient: "from-cyan-500/20 to-cyan-600/5",
    accent: "cyan",
  },
  {
    icon: "TrendingUp",
    title: "Authority Score System",
    description:
      "Real-time scoring across 12 professional positioning dimensions. Know exactly where you stand and what to improve next.",
    gradient: "from-violet-500/20 to-cyan-500/10",
    accent: "violet",
  },
  {
    icon: "Layers",
    title: "Content Strategy Engine",
    description:
      "AI-generated posting frameworks, thought leadership angles, and engagement templates calibrated to your voice and audience.",
    gradient: "from-cyan-500/20 to-violet-500/10",
    accent: "cyan",
  },
] as const

export const ANALYSIS_STEPS = [
  "Parsing LinkedIn profile structure...",
  "Analyzing professional positioning...",
  "Evaluating headline effectiveness...",
  "Scanning recruiter keyword patterns...",
  "Assessing authority signals...",
  "Evaluating startup alignment...",
  "Mapping professional narrative...",
  "Computing SEO discoverability score...",
  "Generating optimization strategy...",
  "Finalizing recommendations...",
] as const

export const RESULT_SECTIONS = [
  { id: "headline", label: "Headline Optimization", icon: "Type", color: "violet" },
  { id: "about", label: "About Section", icon: "AlignLeft", color: "cyan" },
  { id: "seo", label: "SEO & Keywords", icon: "Search", color: "violet" },
  { id: "experience", label: "Experience Framing", icon: "Briefcase", color: "cyan" },
  { id: "visual", label: "Visual Branding", icon: "Image", color: "violet" },
  { id: "content", label: "Content Strategy", icon: "FileText", color: "cyan" },
  { id: "network", label: "Networking Strategy", icon: "Network", color: "violet" },
] as const

export const COMMAND_PALETTE_ITEMS = [
  { icon: "LayoutDashboard", label: "Go to Overview", href: "/dashboard", group: "Navigation" },
  { icon: "UserCircle", label: "Edit Profile Input", href: "/dashboard/profile", group: "Navigation" },
  { icon: "Zap", label: "Run New Analysis", href: "/dashboard/analyze", group: "Actions" },
  { icon: "BarChart3", label: "View Results", href: "/dashboard/results", group: "Navigation" },
  { icon: "FileText", label: "Content Strategy", href: "/dashboard/content", group: "Navigation" },
  { icon: "Network", label: "Networking Plan", href: "/dashboard/networking", group: "Navigation" },
  { icon: "Download", label: "Export Report", href: "#", group: "Actions" },
  { icon: "Settings", label: "Open Settings", href: "#", group: "Actions" },
] as const
