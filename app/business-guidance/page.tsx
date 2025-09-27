"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { BusinessGuidanceForm } from "@/components/business-guidance-form"
import { BusinessGuidanceResults } from "@/components/business-guidance-results"
import { TrendingUp, Target, BarChart3, PieChart } from "lucide-react"

export interface BusinessData {
  businessName: string
  city: string
  industry: string
  monthlyBudget: number
}

export interface BusinessInsights {
  budgetAllocation: {
    name: string
    value: number
    color: string
  }[]
  growthFunnel: {
    stage: string
    value: number
    color: string
  }[]
  competitorBenchmark: {
    category: string
    yourSpend: number
    competitorAvg: number
  }[]
  roiProjection: {
    month: string
    investment: number
    expectedRevenue: number
  }[]
}

export default function BusinessGuidancePage() {
  const [businessData, setBusinessData] = useState<BusinessData | null>(null)
  const [insights, setInsights] = useState<BusinessInsights | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleFormSubmit = async (data: BusinessData) => {
    setIsLoading(true)
    setBusinessData(data)

    try {
      const response = await fetch("/api/business-guidance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error("Failed to get business insights")
      }

      const result = await response.json()
      setInsights(result.insights)
    } catch (error) {
      console.error("Error getting business insights:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const resetForm = () => {
    setBusinessData(null)
    setInsights(null)
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground">
      <NavBar />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl sm:text-5xl font-bold">
              <span className="text-foreground">AI-Powered </span>
              <span className="text-primary">Business Guidance</span>
            </h1>
            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get personalized marketing insights and budget recommendations tailored for your MSME business
            </p>
          </motion.div>

          {/* Feature highlights */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <PieChart className="w-8 h-8 text-primary" />
              <span className="text-sm font-medium">Budget Allocation</span>
            </div>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <TrendingUp className="w-8 h-8 text-primary" />
              <span className="text-sm font-medium">Growth Funnel</span>
            </div>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <BarChart3 className="w-8 h-8 text-primary" />
              <span className="text-sm font-medium">Competitor Analysis</span>
            </div>
            <div className="flex flex-col items-center space-y-2 p-4 rounded-lg bg-muted/50">
              <Target className="w-8 h-8 text-primary" />
              <span className="text-sm font-medium">ROI Projections</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          {!businessData ? (
            <BusinessGuidanceForm onSubmit={handleFormSubmit} />
          ) : (
            <BusinessGuidanceResults
              businessData={businessData}
              insights={insights}
              isLoading={isLoading}
              onReset={resetForm}
            />
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
