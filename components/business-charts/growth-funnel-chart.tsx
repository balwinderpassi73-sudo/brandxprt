"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { TrendingDown } from "lucide-react"

interface GrowthFunnelData {
  stage: string
  value: number
  color: string
}

interface GrowthFunnelChartProps {
  data: GrowthFunnelData[]
}

const chartConfig = {
  value: {
    label: "Count",
  },
}

export function GrowthFunnelChart({ data }: GrowthFunnelChartProps) {
  const conversionRates = data.map((item, index) => {
    if (index === 0) return { ...item, conversionRate: 100 }
    const previousValue = data[index - 1].value
    const conversionRate = ((item.value / previousValue) * 100).toFixed(1)
    return { ...item, conversionRate: Number.parseFloat(conversionRate) }
  })

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingDown className="w-5 h-5 text-primary" />
            <span>Growth Funnel</span>
          </CardTitle>
          <CardDescription>Expected customer journey from leads to retention</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={conversionRates} layout="horizontal">
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="stage" width={80} tick={{ fontSize: 12 }} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} fill={(entry) => entry.color}>
                  {conversionRates.map((entry, index) => (
                    <Bar key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
                <ChartTooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <ChartTooltipContent
                          className="w-[180px]"
                          formatter={(value, name) => [
                            <div key={name} className="flex flex-col">
                              <span className="font-medium">{data.stage}</span>
                              <span className="text-sm text-muted-foreground">{value.toLocaleString()} people</span>
                              {data.conversionRate < 100 && (
                                <span className="text-xs text-muted-foreground">{data.conversionRate}% conversion</span>
                              )}
                            </div>,
                            "",
                          ]}
                        />
                      )
                    }
                    return null
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Conversion rates */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
            {conversionRates.map((item, index) => (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="text-center p-3 rounded-lg bg-muted/50"
              >
                <div className="font-semibold text-lg" style={{ color: item.color }}>
                  {item.value.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">{item.stage}</div>
                {item.conversionRate < 100 && (
                  <div className="text-xs text-muted-foreground mt-1">{item.conversionRate}% rate</div>
                )}
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
