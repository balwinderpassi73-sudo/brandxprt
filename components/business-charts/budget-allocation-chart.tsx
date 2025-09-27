"use client"

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

interface BudgetAllocationData {
  name: string
  value: number
  color: string
}

interface BudgetAllocationChartProps {
  data: BudgetAllocationData[]
  totalBudget: number
}

const chartConfig = {
  value: {
    label: "Budget %",
  },
}

export function BudgetAllocationChart({ data, totalBudget }: BudgetAllocationChartProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const dataWithAmount = data.map((item) => ({
    ...item,
    amount: Math.round((totalBudget * item.value) / 100),
  }))

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <span>Budget Allocation</span>
          </CardTitle>
          <CardDescription>
            Recommended distribution of your {formatCurrency(totalBudget)} monthly budget
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={dataWithAmount}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {dataWithAmount.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload
                      return (
                        <ChartTooltipContent
                          className="w-[200px]"
                          formatter={(value, name) => [
                            <div key={name} className="flex flex-col">
                              <span className="font-medium">{data.name}</span>
                              <span className="text-sm text-muted-foreground">
                                {value}% • {formatCurrency(data.amount)}
                              </span>
                            </div>,
                            "",
                          ]}
                        />
                      )
                    }
                    return null
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>

          {/* Legend */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
            {dataWithAmount.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex items-center space-x-3 p-2 rounded-lg bg-muted/50"
              >
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
                <div className="flex-1">
                  <div className="font-medium text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.value}% • {formatCurrency(item.amount)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
