import type { ProfileInput, GenerationType } from "../types"

function profileContext(profile: ProfileInput): string {
  return `
Person: ${profile.fullName || "the professional"}
Role: ${profile.currentRole || "not specified"} → Target: ${profile.targetRole || "not specified"}
Industry: ${profile.industry || "not specified"}
Skills: ${profile.topSkills?.join(", ") || "not specified"}
Goals: ${profile.goals?.join(", ") || "not specified"}
`.trim()
}

export function buildGenerationPrompt(
  type: GenerationType,
  profile: ProfileInput,
  existingContent?: string
): string {
  const context = profileContext(profile)

  switch (type) {
    case "headlines":
      return `${context}
${existingContent ? `Current headline: "${existingContent}"` : ""}

Generate 5 powerful LinkedIn headline variants. Each must be under 220 characters, keyword-rich, and differentiated by angle.

Return raw JSON array only:
[
  {"text": "<headline>", "angle": "<angle name>", "keywords": ["kw1", "kw2", "kw3"]},
  ...
]`

    case "about":
      return `${context}
${existingContent ? `Current about section:\n${existingContent}` : ""}

Write an optimized LinkedIn About section. Requirements:
- 200-400 words
- First person, conversational but authoritative
- Opens with a compelling hook (not "I am")
- Includes 2-3 specific achievements with numbers
- Ends with a clear call to action
- Zero banned buzzwords

Return raw JSON only:
{"optimized": "<full text>", "wordCount": <number>, "keyThemes": ["theme1", "theme2", "theme3"]}`

    case "experience":
      return `${context}
${existingContent ? `Current experience section:\n${existingContent}` : ""}

Rewrite the experience bullet points to be achievement-focused with quantified impacts. Transform each weak responsibility statement into a strong achievement statement.

Return raw JSON array only:
[
  {
    "title": "<job title>",
    "company": "<company>",
    "bullets": ["<achievement>", "<achievement>", "<achievement>"],
    "quantifiedImpacts": ["<metric>", "<metric>"]
  }
]`

    case "seo":
      return `${context}

Generate a comprehensive LinkedIn SEO keyword strategy for this professional's profile optimization.

Return raw JSON only:
{
  "score": <0-100 estimated current SEO score>,
  "keywords": [
    {"keyword": "<kw>", "category": "primary|secondary|long-tail", "volume": "high|medium|low", "difficulty": "easy|medium|hard"}
  ],
  "currentGaps": ["<gap>"],
  "recommendations": ["<action>"]
}`

    case "content":
      return `${context}

Create a 90-day LinkedIn content strategy with sample posts.

Return raw JSON only:
{
  "pillars": ["<pillar1>", "<pillar2>", "<pillar3>"],
  "postFrequency": "<frequency>",
  "samplePosts": [
    {
      "hook": "<first line>",
      "body": "<2-3 paragraphs>",
      "cta": "<call to action>",
      "format": "story|list|insight|case-study",
      "estimatedEngagement": "high|medium|low"
    }
  ],
  "contentCalendarThemes": ["<monthly theme>"],
  "voiceGuidelines": ["<guideline>"]
}`

    case "brand":
      return `${context}

Define the professional brand identity for this person's LinkedIn presence.

Return raw JSON only:
{
  "professionalArchetype": "<archetype>",
  "uniqueValueProposition": "<one sentence UVP>",
  "brandVoice": ["<trait1>", "<trait2>", "<trait3>"],
  "visualDirection": "<brief direction>",
  "brandElements": [
    {"type": "color|tone|archetype|differentiator", "value": "<value>", "rationale": "<why>"}
  ],
  "tagline": "<memorable tagline>"
}`

    case "networking":
      return `${context}

Build a strategic networking roadmap for LinkedIn growth.

Return raw JSON only:
{
  "targetPersonas": [
    {
      "personaType": "<persona>",
      "searchTerms": ["<term>"],
      "connectionMessage": "<under 300 chars>",
      "engagementStrategy": "<strategy>"
    }
  ],
  "weeklyActions": ["<action>"],
  "engagementTemplates": {
    "connectionRequest": "<template>",
    "followUp": "<template>",
    "valueAdd": "<template>"
  },
  "communityRecommendations": ["<community>"]
}`

    default:
      throw new Error(`Unknown generation type: ${type}`)
  }
}
