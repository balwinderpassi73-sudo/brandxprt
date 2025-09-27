"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { Target } from "lucide-react"

interface CompetitorBenchmarkData {
  category: string
  yourSpend: number
  competitorAvg: number
}

interface CompetitorBenchmarkChartProps {
  data: CompetitorBenchmarkData[]
}

const chartConfig = {
  yourSpend: {
    label: "Your Spend",
    color: "#0891b2",
  },
  competitorAvg: {
    label: "Competitor Avg",
    color: "#f59e0b",
  },
}

export function CompetitorBenchmarkChart({ data }: CompetitorBenchmarkChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="w-5 h-5 text-primary" />
            <span>Competitor Benchmark</span>
          </CardTitle>
          <CardDescription>How your budget allocation compares to industry averages</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="category" tick={{ fontSize: 11 }} angle={-45} textAnchor="end" height={80} />
                <YAxis tick={{ fontSize: 12 }} label={{ value: "Budget %", angle: -90, position: "insideLeft" }} />
                <Bar dataKey="yourSpend" fill={chartConfig.yourSpend.color} radius={[2, 2, 0, 0]} name="Your Spend" />
                <Bar
                  dataKey="competitorAvg"
                  fill={chartConfig.competitorAvg.color}
                  radius={[2, 2, 0, 0]}
                  name="Competitor Avg"
                />
                <ChartTooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <ChartTooltipContent
                          className="w-[200px]"
                          formatter={(value, name) => [`${value}%`, name]}
                          label={label}
                        />
                      )
                    }
                    return null
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="rect" />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Insights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {data.map((item, index) => {
              const difference = item.yourSpend - item.competitorAvg
              const isAbove = difference > 0

              return (
                <motion.div
                  key={item.category}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div className="flex-1">
                    <div className="font-medium text-sm">{item.category}</div>
                    <div className="text-xs text-muted-foreground">
                      You: {item.yourSpend}% • Avg: {item.competitorAvg}%
                    </div>
                  </div>
                  <div
                    className={`text-xs font-medium px-2 py-1 rounded ${
                      isAbove
                        ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400"
                        : "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400"
                    }`}
                  >
                    {isAbove ? "+" : ""}
                    {difference.toFixed(1)}%
                  </div>
                </motion.div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
