"use client"

import { XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"
import { TrendingUp } from "lucide-react"

interface ROIProjectionData {
  month: string
  investment: number
  expectedRevenue: number
}

interface ROIProjectionChartProps {
  data: ROIProjectionData[]
}

const chartConfig = {
  investment: {
    label: "Investment",
    color: "#f59e0b",
  },
  expectedRevenue: {
    label: "Expected Revenue",
    color: "#10b981",
  },
}

export function ROIProjectionChart({ data }: ROIProjectionChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const dataWithROI = data.map((item) => ({
    ...item,
    roi: (((item.expectedRevenue - item.investment) / item.investment) * 100).toFixed(1),
  }))

  const totalInvestment = data.reduce((sum, item) => sum + item.investment, 0)
  const totalRevenue = data[data.length - 1]?.expectedRevenue || 0
  const overallROI = (((totalRevenue - totalInvestment) / totalInvestment) * 100).toFixed(1)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span>ROI Projection</span>
          </CardTitle>
          <CardDescription>Expected return on investment over 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dataWithROI} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartConfig.expectedRevenue.color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={chartConfig.expectedRevenue.color} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="investmentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={chartConfig.investment.color} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={chartConfig.investment.color} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}K`} />
                <Area
                  type="monotone"
                  dataKey="investment"
                  stroke={chartConfig.investment.color}
                  fill="url(#investmentGradient)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="expectedRevenue"
                  stroke={chartConfig.expectedRevenue.color}
                  fill="url(#revenueGradient)"
                  strokeWidth={2}
                />
                <ChartTooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <ChartTooltipContent
                          className="w-[220px]"
                          formatter={(value, name) => [
                            formatCurrency(value as number),
                            name === "investment" ? "Investment" : "Expected Revenue",
                          ]}
                          label={label}
                          labelFormatter={(label) => (
                            <div className="flex flex-col">
                              <span>{label}</span>
                              <span className="text-sm text-muted-foreground">ROI: {data.roi}%</span>
                            </div>
                          )}
                        />
                      )
                    }
                    return null
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Summary stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="text-center p-3 rounded-lg bg-muted/50"
            >
              <div className="font-semibold text-lg text-orange-600">{formatCurrency(totalInvestment)}</div>
              <div className="text-xs text-muted-foreground">Total Investment</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="text-center p-3 rounded-lg bg-muted/50"
            >
              <div className="font-semibold text-lg text-green-600">{formatCurrency(totalRevenue)}</div>
              <div className="text-xs text-muted-foreground">Expected Revenue</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="text-center p-3 rounded-lg bg-muted/50"
            >
              <div className="font-semibold text-lg text-primary">{overallROI}%</div>
              <div className="text-xs text-muted-foreground">Overall ROI</div>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
