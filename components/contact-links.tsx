"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, MessageSquare, Linkedin, ExternalLink, Phone } from "lucide-react"
import { CONTACT } from "@/lib/contact"

export function ContactLinks() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const links = [
    {
      name: "Call Now",
      icon: <Phone className="w-5 h-5" />,
      url: CONTACT.phoneHref,
      description: `Speak directly with our team at ${CONTACT.phoneDisplay}`,
    },
    {
      name: "WhatsApp",
      icon: <MessageSquare className="w-5 h-5" />,
      url: CONTACT.whatsappHref,
      description: `Quick chat on WhatsApp (${CONTACT.whatsappDisplay})`,
    },
    {
      name: "Email",
      icon: <Mail className="w-5 h-5" />,
      url: "mailto:hello@brandxprt.in",
      description: "Send us your requirements",
    },
    {
      name: "Book Consultation",
      icon: <Linkedin className="w-5 h-5" />,
      url: "/consultation",
      description: "Schedule a free strategy session",
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 relative">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="space-y-6 text-center">
            <h2 className="text-3xl font-bold text-primary">Get In Touch</h2>
            <div className="h-px w-20 bg-primary/50 mx-auto"></div>
            <p className="text-foreground max-w-2xl mx-auto">
              Ready to take your MSME business online? Contact us for a free consultation and discover how we can help
              you grow.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {links.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                className="flex items-center p-4 rounded-lg border border-border bg-background/50 hover:bg-muted/30 hover:border-primary/50 hover:shadow-[0_0_15px_rgba(52,211,153,0.15)] transition-all duration-300 group"
              >
                <div className="mr-4 text-primary group-hover:text-primary transition-colors duration-300">
                  {link.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-medium flex items-center">
                    {link.name}
                    {link.url.startsWith("tel:") || link.url.startsWith("https://wa.me/") ? (
                      <ExternalLink className="w-3 h-3 ml-2 opacity-50" />
                    ) : null}
                  </h3>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </div>
              </motion.a>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="text-center pt-8">
            <p className="text-muted-foreground text-sm">
              All consultations are free and we provide honest advice for your business growth.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
