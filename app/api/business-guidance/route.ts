import { type NextRequest, NextResponse } from "next/server"
import { generateText } from "ai"
import { createGroq } from "@ai-sdk/groq"

const groq = createGroq({
  apiKey: process.env.GROQ_API_KEY,
})

const BUSINESS_ANALYSIS_PROMPT = `You are an expert business consultant specializing in marketing strategy and budget allocation for MSMEs (Micro, Small & Medium Enterprises) in India.

Your task is to analyze the provided business information and generate specific, actionable marketing insights with exact numerical data.

IMPORTANT: You must respond with ONLY a valid JSON object in the exact format specified below. Do not include any explanatory text, markdown formatting, or additional commentary.

Required JSON Response Format:
{
  "budgetAllocation": [
    {"name": "Google Ads", "value": 30, "color": "#0891b2"},
    {"name": "Meta Ads", "value": 25, "color": "#f59e0b"},
    {"name": "SEO", "value": 20, "color": "#10b981"},
    {"name": "WhatsApp Marketing", "value": 15, "color": "#8b5cf6"},
    {"name": "Influencer Marketing", "value": 10, "color": "#f43f5e"}
  ],
  "growthFunnel": [
    {"stage": "Leads", "value": 1000, "color": "#0891b2"},
    {"stage": "Nurture", "value": 400, "color": "#f59e0b"},
    {"stage": "Conversions", "value": 80, "color": "#10b981"},
    {"stage": "Retention", "value": 60, "color": "#8b5cf6"}
  ],
  "competitorBenchmark": [
    {"category": "Google Ads", "yourSpend": 30, "competitorAvg": 35},
    {"category": "Meta Ads", "yourSpend": 25, "competitorAvg": 28},
    {"category": "SEO", "yourSpend": 20, "competitorAvg": 15},
    {"category": "WhatsApp Marketing", "yourSpend": 15, "competitorAvg": 12},
    {"category": "Influencer Marketing", "yourSpend": 10, "competitorAvg": 10}
  ],
  "roiProjection": [
    {"month": "Month 1", "investment": 25000, "expectedRevenue": 35000},
    {"month": "Month 2", "investment": 25000, "expectedRevenue": 42000},
    {"month": "Month 3", "investment": 25000, "expectedRevenue": 50000},
    {"month": "Month 4", "investment": 25000, "expectedRevenue": 58000},
    {"month": "Month 5", "investment": 25000, "expectedRevenue": 65000},
    {"month": "Month 6", "investment": 25000, "expectedRevenue": 75000}
  ]
}

Guidelines for Analysis:
1. Budget Allocation: Distribute the monthly budget across 5 marketing channels based on industry best practices
2. Growth Funnel: Estimate realistic lead generation and conversion numbers based on the budget and industry
3. Competitor Benchmark: Compare spending percentages with industry averages
4. ROI Projection: Show progressive revenue growth over 6 months with consistent investment

Consider these factors:
- Industry type affects channel effectiveness (e.g., B2B vs B2C, local vs online)
- Budget size determines realistic reach and conversion expectations
- Location affects local marketing opportunities and competition
- Seasonal trends and market maturity in the specific industry

Ensure all numbers are realistic and based on Indian MSME market conditions.`

export async function POST(request: NextRequest) {
  try {
    const { businessName, city, industry, monthlyBudget } = await request.json()

    if (!process.env.GROQ_API_KEY) {
      console.error("[v0] Missing GROQ_API_KEY")
      return NextResponse.json(
        { error: "AI analysis is temporarily unavailable. Please try again later." },
        { status: 500 },
      )
    }

    if (!businessName || !city || !industry || !monthlyBudget) {
      return NextResponse.json({ error: "Missing required business information" }, { status: 400 })
    }

    const businessContext = `
Business Name: ${businessName}
Location: ${city}
Industry: ${industry}
Monthly Marketing Budget: ₹${monthlyBudget.toLocaleString("en-IN")}

Please analyze this business and provide marketing insights with specific numerical recommendations.`

    const { text } = await generateText({
      model: groq("llama-3.1-8b-instant"),
      system: BUSINESS_ANALYSIS_PROMPT,
      prompt: businessContext,
      temperature: 0.3,
      maxOutputTokens: 1000,
    })

    // Parse the AI response as JSON
    let insights
    try {
      insights = JSON.parse(text.trim())
    } catch (parseError) {
      console.error("[v0] Failed to parse AI response:", text)
      // Fallback with default insights based on budget
      insights = generateFallbackInsights(monthlyBudget)
    }

    return NextResponse.json({ insights })
  } catch (error) {
    console.error("[v0] Error in business guidance API:", error)

    // Return fallback insights on error
    const fallbackInsights = generateFallbackInsights(25000)
    return NextResponse.json({ insights: fallbackInsights })
  }
}

function generateFallbackInsights(budget: number) {
  const googleAds = Math.round(budget * 0.3)
  const metaAds = Math.round(budget * 0.25)
  const seo = Math.round(budget * 0.2)
  const whatsapp = Math.round(budget * 0.15)
  const influencer = Math.round(budget * 0.1)

  return {
    budgetAllocation: [
      { name: "Google Ads", value: 30, color: "#0891b2" },
      { name: "Meta Ads", value: 25, color: "#f59e0b" },
      { name: "SEO", value: 20, color: "#10b981" },
      { name: "WhatsApp Marketing", value: 15, color: "#8b5cf6" },
      { name: "Influencer Marketing", value: 10, color: "#f43f5e" },
    ],
    growthFunnel: [
      { stage: "Leads", value: Math.round(budget / 25), color: "#0891b2" },
      { stage: "Nurture", value: Math.round(budget / 60), color: "#f59e0b" },
      { stage: "Conversions", value: Math.round(budget / 300), color: "#10b981" },
      { stage: "Retention", value: Math.round(budget / 400), color: "#8b5cf6" },
    ],
    competitorBenchmark: [
      { category: "Google Ads", yourSpend: 30, competitorAvg: 35 },
      { category: "Meta Ads", yourSpend: 25, competitorAvg: 28 },
      { category: "SEO", yourSpend: 20, competitorAvg: 15 },
      { category: "WhatsApp Marketing", yourSpend: 15, competitorAvg: 12 },
      { category: "Influencer Marketing", yourSpend: 10, competitorAvg: 10 },
    ],
    roiProjection: [
      { month: "Month 1", investment: budget, expectedRevenue: Math.round(budget * 1.4) },
      { month: "Month 2", investment: budget, expectedRevenue: Math.round(budget * 1.7) },
      { month: "Month 3", investment: budget, expectedRevenue: Math.round(budget * 2.0) },
      { month: "Month 4", investment: budget, expectedRevenue: Math.round(budget * 2.3) },
      { month: "Month 5", investment: budget, expectedRevenue: Math.round(budget * 2.6) },
      { month: "Month 6", investment: budget, expectedRevenue: Math.round(budget * 3.0) },
    ],
  }
}
