"use client"

import Link from "next/link"
import { CodeRain } from "@/components/code-rain"
import { NavBar } from "@/components/nav-bar"
import { Footer } from "@/components/footer"
import { ExpertiseSection } from "@/components/expertise-section"
import { SpinningEarth } from "@/components/spinning-earth"
import { TypingHero } from "@/components/typing-hero"
import { motion } from "framer-motion"
import { Zap, Phone, MessageCircle, Brain } from "lucide-react"
import { ProfileDropdown } from "@/components/profile-dropdown"
import { ServicesViewportSection } from "@/components/services-viewport-section"
import { AISalesAgent } from "@/components/ai-sales-agent"
import { CONTACT } from "@/lib/contact"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Background layers */}
      <div className="fixed inset-0 z-0">
        {/* Spinning Earth */}
        <div className="opacity-10">
          <SpinningEarth />
        </div>
        {/* Code rain */}
        <div className="opacity-10 dark:opacity-10 light:opacity-3">
          <CodeRain />
        </div>
      </div>

      {/* Hero Video - Full screen background */}
      <div className="fixed inset-0 z-[1] pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-10"
          style={{
            filter: "contrast(1.2) brightness(0.7) grayscale(100%)",
          }}
        >
          <source
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Untitled%20video%20-%20Made%20with%20Clipchamp%20%283%29%20%281%29%20%282%29%20%282%29-i8U3zTcWrQss8nKM5ekseP7qFR5KVP.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Content container */}
      <div className="relative z-10">
        <NavBar />
        <ProfileDropdown />

        {/* Hero section with better contrast */}
        <section className="flex flex-col items-center justify-center min-h-[90vh] px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Enhanced hero with better contrast */}
            <div className="relative">
              {/* Background for better contrast in light mode */}
              <div className="absolute inset-0 bg-background/80 dark:bg-transparent rounded-2xl blur-3xl"></div>
              <div className="relative z-10">
                <TypingHero />
              </div>
            </div>

            <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto my-8"></div>

            {/* Enhanced description with better contrast */}
            <div className="relative">
              <div className="absolute inset-0 bg-background/60 dark:bg-transparent rounded-xl blur-2xl"></div>
              <p className="relative z-10 text-muted-foreground max-w-xl mx-auto font-medium">
                Smart Digital Solutions for MSMEs. Helping Indian small businesses shift online with modern technology
                and affordable packages.
              </p>
            </div>

            {/* Button section - Left to Right order */}
            <div className="pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Link
                  href="/services"
                  className="group relative px-6 py-3 rounded-lg font-medium text-base border border-border text-foreground bg-transparent hover:bg-muted transition-colors"
                >
                  <span className="flex items-center space-x-2">
                    <span>Get Started</span>
                  </span>
                </Link>

                <Link
                  href="/consultation"
                  className="group relative px-6 py-3 rounded-lg font-medium text-base bg-primary text-primary-foreground hover:opacity-90 transition-colors shadow-sm"
                >
                  <span className="flex items-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Book Free Consultation</span>
                  </span>
                </Link>

                <Link
                  href="/business-guidance"
                  className="group relative px-6 py-3 rounded-lg font-medium text-base border border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground transition-colors"
                >
                  <span className="flex items-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <span>AI Business Guidance</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Expertise section */}
        <ExpertiseSection />

        <section className="py-20 px-4 sm:px-6 relative">
          <div className="max-w-6xl mx-auto">
            <div className="text-center space-y-6 mb-12">
              <motion.h2
                className="text-4xl sm:text-5xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-foreground">AI-Powered </span>
                <span className="text-primary">Business Guidance</span>
              </motion.h2>
              <motion.div
                className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <motion.p
                className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Get personalized marketing insights and budget recommendations tailored specifically for your MSME
                business
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                { title: "Budget Allocation", desc: "Smart distribution of marketing spend", icon: "💰" },
                { title: "Growth Funnel", desc: "Lead generation to retention strategy", icon: "📈" },
                { title: "Competitor Analysis", desc: "Industry benchmark comparisons", icon: "🎯" },
                { title: "ROI Projections", desc: "Expected returns over 6 months", icon: "📊" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="text-center p-6 rounded-lg bg-muted/50 hover:bg-muted/70 transition-colors"
                >
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <Link
                href="/business-guidance"
                className="inline-flex items-center space-x-2 px-8 py-4 rounded-lg font-medium text-lg bg-gradient-to-r from-primary to-secondary text-white hover:opacity-90 transition-opacity shadow-lg"
              >
                <Brain className="w-6 h-6" />
                <span>Get Your Business Insights</span>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Services viewport section */}
        <ServicesViewportSection />

        {/* Enhanced Contact section */}
        <section id="contact" className="py-20 px-4 sm:px-6 relative bg-muted">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="space-y-6">
              <motion.h2
                className="text-4xl sm:text-5xl font-bold"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-foreground">Ready to </span>
                <span className="text-primary">go online?</span>
              </motion.h2>
              <motion.div
                className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent mx-auto"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              />
              <motion.p
                className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                Let's discuss how we can help your MSME business grow online with our affordable digital solutions and
                expert support.
              </motion.p>
            </div>

            <motion.div
              className="pt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <div className="flex flex-col items-center space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                  <Link
                    href={CONTACT.phoneHref}
                    className="group relative px-6 py-3 rounded-lg font-medium text-base border border-border text-foreground bg-transparent hover:bg-muted transition-colors"
                  >
                    <span className="flex items-center space-x-2">
                      <Phone className="w-5 h-5" />
                      <span>Call Now</span>
                    </span>
                  </Link>

                  <Link
                    href="/consultation"
                    className="group relative px-6 py-3 rounded-lg font-medium text-base bg-primary text-primary-foreground hover:opacity-90 transition-colors shadow-sm"
                  >
                    <span className="flex items-center space-x-2">
                      <Zap className="w-5 h-5" />
                      <span>Book Free Consultation</span>
                    </span>
                  </Link>

                  <Link
                    href={CONTACT.whatsappHref}
                    className="group relative px-6 py-3 rounded-lg font-medium text-base border border-border text-foreground bg-transparent hover:bg-muted transition-colors"
                  >
                    <span className="flex items-center space-x-2">
                      <MessageCircle className="w-5 h-5" />
                      <span>WhatsApp Us</span>
                    </span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center max-w-2xl">
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">1</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Free consultation call</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">2</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Custom solution proposal</p>
                  </div>
                  <div className="flex flex-col items-center space-y-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">3</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Launch & ongoing support</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* AI Sales Agent */}
        <AISalesAgent />

        <Footer />
      </div>
    </main>
  )
}
