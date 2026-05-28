import type { ProfileInput } from "../types"

export function buildAnalysisPrompt(profile: ProfileInput): string {
  const profileSummary = `
PROFILE TO ANALYZE:
- Name: ${profile.fullName || "Not provided"}
- Current Role: ${profile.currentRole || "Not provided"}
- Target Role: ${profile.targetRole || "Not provided"}
- Industry: ${profile.industry || "Not provided"}
- Years of Experience: ${profile.yearsExperience || "Not provided"}
- Top Skills: ${profile.topSkills?.join(", ") || "Not provided"}
- Goals: ${profile.goals?.join(", ") || "Not provided"}
${profile.currentHeadline ? `- Current Headline: "${profile.currentHeadline}"` : ""}
${profile.currentAbout ? `- Current About Section:\n${profile.currentAbout}` : ""}
${
  profile.experience?.length
    ? `- Experience:\n${profile.experience
        .map((e) => `  * ${e.title} at ${e.company} (${e.duration})\n    ${e.description}`)
        .join("\n")}`
    : ""
}
${profile.resumeText ? `- Resume Content:\n${profile.resumeText}` : ""}
${profile.linkedinText ? `- LinkedIn Export Content:\n${profile.linkedinText}` : ""}
${profile.additionalContext ? `- Additional Context: ${profile.additionalContext}` : ""}
`.trim()

  return `${profileSummary}

Perform a comprehensive LinkedIn profile optimization analysis. Return a single valid JSON object with this exact structure:

{
  "scores": {
    "overall": <0-100>,
    "headline": <0-100>,
    "about": <0-100>,
    "experience": <0-100>,
    "seo": <0-100>,
    "network": <0-100>,
    "content": <0-100>
  },
  "executiveSummary": "<2-3 sentence summary of this person's current positioning and biggest opportunity>",
  "priorityImprovements": [
    {
      "area": "<area name>",
      "impact": "high|medium|low",
      "effort": "low|medium|high",
      "action": "<specific action to take>"
    }
  ],
  "headlines": [
    {
      "text": "<full headline under 220 chars>",
      "angle": "<positioning angle name, e.g. 'The Operator', 'The Builder', 'The Expert'>",
      "keywords": ["keyword1", "keyword2", "keyword3"]
    }
  ],
  "about": {
    "optimized": "<full optimized about section, 200-400 words, first person>",
    "wordCount": <number>,
    "keyThemes": ["theme1", "theme2", "theme3"]
  },
  "experienceOptimizations": [
    {
      "title": "<job title>",
      "company": "<company name>",
      "bullets": [
        "<achievement bullet with quantified impact>",
        "<achievement bullet with quantified impact>",
        "<achievement bullet with quantified impact>"
      ],
      "quantifiedImpacts": ["<metric>", "<metric>"]
    }
  ],
  "seo": {
    "score": <0-100>,
    "keywords": [
      {
        "keyword": "<keyword>",
        "category": "primary|secondary|long-tail",
        "volume": "high|medium|low",
        "difficulty": "easy|medium|hard"
      }
    ],
    "currentGaps": ["<missing keyword or topic>"],
    "recommendations": ["<specific SEO action>"]
  },
  "contentStrategy": {
    "pillars": ["<content pillar 1>", "<content pillar 2>", "<content pillar 3>"],
    "postFrequency": "<recommended posting frequency>",
    "samplePosts": [
      {
        "hook": "<attention-grabbing first line>",
        "body": "<2-3 paragraph post body>",
        "cta": "<call to action>",
        "format": "story|list|insight|case-study",
        "estimatedEngagement": "high|medium|low"
      }
    ],
    "contentCalendarThemes": ["<monthly theme>"],
    "voiceGuidelines": ["<voice guideline>"]
  },
  "brandIdentity": {
    "professionalArchetype": "<archetype name, e.g. The Strategist, The Builder, The Connector>",
    "uniqueValueProposition": "<one sentence UVP>",
    "brandVoice": ["<voice trait 1>", "<voice trait 2>", "<voice trait 3>"],
    "visualDirection": "<brief visual brand direction>",
    "brandElements": [
      {
        "type": "color|tone|archetype|differentiator",
        "value": "<element value>",
        "rationale": "<why this fits>"
      }
    ],
    "tagline": "<memorable 5-10 word professional tagline>"
  },
  "networkingStrategy": {
    "targetPersonas": [
      {
        "personaType": "<target persona name>",
        "searchTerms": ["<search term>"],
        "connectionMessage": "<personalized connection request under 300 chars>",
        "engagementStrategy": "<how to engage with this persona>"
      }
    ],
    "weeklyActions": ["<specific weekly networking action>"],
    "engagementTemplates": {
      "connectionRequest": "<template connection request>",
      "followUp": "<template follow-up message>",
      "valueAdd": "<template value-add message>"
    },
    "communityRecommendations": ["<LinkedIn group or community to join>"]
  }
}

Return raw JSON only. No markdown, no explanation, no preamble.`
}
