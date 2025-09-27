"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, MapPin, Factory, IndianRupee } from "lucide-react"
import type { BusinessData } from "@/app/business-guidance/page"

interface BusinessGuidanceFormProps {
  onSubmit: (data: BusinessData) => void
}

const industries = [
  "Retail & E-commerce",
  "Food & Beverage",
  "Healthcare & Wellness",
  "Education & Training",
  "Professional Services",
  "Manufacturing",
  "Technology & Software",
  "Real Estate",
  "Fashion & Apparel",
  "Automotive",
  "Travel & Tourism",
  "Beauty & Personal Care",
  "Home & Garden",
  "Sports & Fitness",
  "Other",
]

export function BusinessGuidanceForm({ onSubmit }: BusinessGuidanceFormProps) {
  const [formData, setFormData] = useState<BusinessData>({
    businessName: "",
    city: "",
    industry: "",
    monthlyBudget: 25000,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.businessName && formData.city && formData.industry) {
      onSubmit(formData)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Tell Us About Your Business</CardTitle>
          <CardDescription>
            We'll analyze your business and provide personalized marketing recommendations
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Name */}
            <div className="space-y-2">
              <Label htmlFor="businessName" className="flex items-center space-x-2">
                <Building2 className="w-4 h-4 text-primary" />
                <span>Business Name</span>
              </Label>
              <Input
                id="businessName"
                placeholder="Enter your business name"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                required
              />
            </div>

            {/* City */}
            <div className="space-y-2">
              <Label htmlFor="city" className="flex items-center space-x-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>City / Location</span>
              </Label>
              <Input
                id="city"
                placeholder="Enter your city"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                required
              />
            </div>

            {/* Industry */}
            <div className="space-y-2">
              <Label className="flex items-center space-x-2">
                <Factory className="w-4 h-4 text-primary" />
                <span>Industry Type</span>
              </Label>
              <Select
                value={formData.industry}
                onValueChange={(value) => setFormData({ ...formData, industry: value })}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((industry) => (
                    <SelectItem key={industry} value={industry}>
                      {industry}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Monthly Budget */}
            <div className="space-y-4">
              <Label className="flex items-center space-x-2">
                <IndianRupee className="w-4 h-4 text-primary" />
                <span>Monthly Marketing Budget</span>
              </Label>

              <div className="space-y-4">
                <div className="px-4">
                  <Slider
                    value={[formData.monthlyBudget]}
                    onValueChange={(value) => setFormData({ ...formData, monthlyBudget: value[0] })}
                    max={200000}
                    min={5000}
                    step={5000}
                    className="w-full"
                  />
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>₹5,000</span>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-primary">{formatCurrency(formData.monthlyBudget)}</div>
                    <div className="text-xs">Current Selection</div>
                  </div>
                  <span>₹2,00,000+</span>
                </div>

                <Input
                  type="number"
                  placeholder="Or enter exact amount"
                  value={formData.monthlyBudget}
                  onChange={(e) => setFormData({ ...formData, monthlyBudget: Number.parseInt(e.target.value) || 0 })}
                  min={5000}
                  max={500000}
                  className="text-center"
                />
              </div>
            </div>

            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              Get AI-Powered Business Insights
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}
