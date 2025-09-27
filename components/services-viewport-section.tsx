"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import { Globe, ShoppingCart, Smartphone, TrendingUp, ArrowRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const services = [
  {
    id: "website",
    title: "Custom Website Development",
    subtitle: "Modern, Fast & Scalable",
    description:
      "Transform your digital presence with cutting-edge websites that convert visitors into customers. Built with the latest technologies for maximum performance and user experience.",
    icon: <Globe className="w-8 h-8" />,
    price: "₹9,999",
    features: [
      "Lightning-fast loading speeds",
      "Enterprise-grade security",
      "Conversion-optimized design",
      "99.9% uptime guarantee",
    ],
    stats: [
      { label: "Average Speed Increase", value: "340%" },
      { label: "Conversion Rate Boost", value: "127%" },
      { label: "Client Satisfaction", value: "98%" },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    gradient: "from-blue-500 via-cyan-400 to-blue-600",
    bgGradient: "from-blue-500/20 via-cyan-400/10 to-blue-600/20",
    accentColor: "text-blue-400",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "ecommerce",
    title: "E-commerce Website Development",
    subtitle: "WooCommerce & Shopify",
    description:
      "Complete online store with payment gateway, inventory management, order tracking, and admin panel. Perfect for businesses ready to sell online.",
    icon: <ShoppingCart className="w-8 h-8" />,
    price: "₹14,999",
    features: [
      "Payment Gateway Integration",
      "Inventory Management System",
      "Order Tracking & Management",
      "Admin Dashboard & Analytics",
    ],
    stats: [
      { label: "Online Sales Boost", value: "250%" },
      { label: "Order Management", value: "100%" },
      { label: "Payment Success", value: "99.5%" },
    ],
    technologies: ["WooCommerce", "Shopify", "Payment Gateways", "Analytics", "SEO"],
    gradient: "from-emerald-500 via-teal-400 to-emerald-600",
    bgGradient: "from-emerald-500/20 via-teal-400/10 to-emerald-600/20",
    accentColor: "text-emerald-400",
    color: "from-emerald-500 to-green-500",
  },
  {
    id: "nfc",
    title: "NFC Smart Review System",
    subtitle: "Modern Review Collection",
    description:
      "Revolutionary NFC-based review collection system with instant reviews, Google integration, QR code backup, and comprehensive analytics dashboard.",
    icon: <Smartphone className="w-8 h-8" />,
    price: "₹2,499",
    priceNote: "per device",
    features: [
      "Instant Review Collection",
      "Google Business Integration",
      "QR Code Backup System",
      "Real-time Analytics Dashboard",
    ],
    stats: [
      { label: "Review Collection Rate", value: "85%" },
      { label: "Customer Engagement", value: "300%" },
      { label: "Setup Time", value: "5 mins" },
    ],
    technologies: ["NFC Technology", "Google APIs", "QR Codes", "Analytics", "Mobile App"],
    gradient: "from-purple-500 via-pink-400 to-purple-600",
    bgGradient: "from-purple-500/20 via-pink-400/10 to-purple-600/20",
    accentColor: "text-purple-400",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "marketing",
    title: "Digital Marketing & Growth",
    subtitle: "Complete Marketing Solution",
    description:
      "Comprehensive digital marketing and social media growth services including social media management, Google Ads, SEO services, and content creation.",
    icon: <TrendingUp className="w-8 h-8" />,
    price: "₹7,999",
    priceNote: "/month",
    features: [
      "Social Media Management",
      "Google Ads & PPC Campaigns",
      "SEO & Content Marketing",
      "Performance Analytics & Reports",
    ],
    stats: [
      { label: "Traffic Increase", value: "400%" },
      { label: "Lead Generation", value: "250%" },
      { label: "ROI Average", value: "5x" },
    ],
    technologies: ["Google Ads", "Facebook Ads", "SEO Tools", "Analytics", "Content Management"],
    gradient: "from-orange-500 via-red-400 to-orange-600",
    bgGradient: "from-orange-500/20 via-red-400/10 to-orange-600/20",
    accentColor: "text-orange-400",
    color: "from-orange-500 to-red-500",
  },
]

export function ServicesViewportSection() {
  const [activeService, setActiveService] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  const serviceRefs = useRef<(HTMLDivElement | null)[]>([])
  const router = useRouter()

  // Intersection observer for section visibility
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = serviceRefs.current.findIndex((ref) => ref === entry.target)
            if (index !== -1) {
              setActiveService(index)
            }
          }
        })
      },
      { threshold: 0.3, rootMargin: "-20% 0px -20% 0px" },
    )

    serviceRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavigateToProjects = () => {
    router.push("/projects")
  }

  const scrollToService = (index: number) => {
    serviceRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }

  return (
    <section ref={containerRef} className="relative py-20 px-4 sm:px-6 bg-black overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
        <motion.div
          className="absolute inset-0 opacity-5"
          animate={{
            background: [
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 50% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
          <div
            className="absolute inset-0 bg-repeat"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>
      </div>

      {/* Dot Navigation - Left Side */}
      <div className="fixed left-6 top-1/2 transform -translate-y-1/2 z-20 hidden lg:block">
        <div className="flex flex-col space-y-4">
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => scrollToService(index)}
              className={`group relative w-3 h-3 rounded-full transition-all duration-300 ${
                activeService === index
                  ? "bg-white scale-125 shadow-lg"
                  : "bg-white/30 hover:bg-white/60 hover:scale-110"
              }`}
            >
              {/* Tooltip */}
              <div className="absolute left-6 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                <div className="bg-black/90 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap border border-white/20">
                  {service.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gray-800/50 rounded-full border border-gray-700 mb-6 backdrop-blur-sm"
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
          >
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-sm font-medium text-gray-300">Our Services & Pricing</span>
          </motion.div>

          <h2 className="text-5xl sm:text-6xl font-black mb-6 leading-tight">
            <span className="text-white">Affordable Digital </span>
            <span className="text-white font-light italic">Solutions</span>
          </h2>

          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Designed specifically for Indian MSMEs. Get your business online with our expert services and transparent
            pricing.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              ref={(el) => (serviceRefs.current[index] = el)}
              className="relative p-8 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:border-primary/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Service Icon */}
              <div
                className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${service.color} mb-6 text-white`}
              >
                {service.icon}
              </div>

              {/* Service Title & Price */}
              <div className="mb-4">
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <div className="flex items-baseline space-x-2">
                  <span
                    className={`text-3xl font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                  >
                    {service.price}
                  </span>
                  {service.priceNote && <span className="text-sm text-muted-foreground">{service.priceNote}</span>}
                </div>
              </div>

              {/* Service Description */}
              <p className="text-muted-foreground mb-6">{service.description}</p>

              {/* Service Features */}
              <div className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.color}`}></div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Stats */}
              {service.stats && (
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {service.stats.map((stat, statIndex) => (
                    <div key={statIndex} className="text-center">
                      <div
                        className={`text-lg font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}
                      >
                        {stat.value}
                      </div>
                      <div className="text-xs text-muted-foreground">{stat.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Technologies */}
              {service.technologies && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      className={`bg-gradient-to-r ${service.bgGradient} ${service.accentColor} border-white/20 hover:border-white/30`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}

              {/* CTA Button */}
              <Link
                href="/consultation"
                className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r ${service.color} text-white font-medium hover:shadow-lg transition-all duration-300 group-hover:scale-105`}
              >
                <span>Get Started</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-lg text-muted-foreground mb-6">Not sure which service is right for you?</p>
          <Link
            href="/consultation"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg font-medium hover:from-emerald-400 hover:to-green-500 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
