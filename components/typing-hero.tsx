"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

const phrases = [
  "Grow Your Business Online",
  "Smart Digital Solutions",
  "MSME Growth Partner",
  "Modern Web Development",
  "E-commerce Solutions",
  "Digital Marketing Expert",
]

export function TypingHero() {
  const [currentPhrase, setCurrentPhrase] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const current = phrases[currentPhrase]

        if (isDeleting) {
          setCurrentText(current.substring(0, currentText.length - 1))
        } else {
          setCurrentText(current.substring(0, currentText.length + 1))
        }

        if (!isDeleting && currentText === current) {
          setTimeout(() => setIsDeleting(true), 2000)
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false)
          setCurrentPhrase((prev) => (prev + 1) % phrases.length)
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentPhrase])

  return (
    <div className="text-center">
      <motion.h1
        className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="text-foreground">brandxprt</span>
        <br />
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-green-600">
          {currentText}
          <motion.span
            className="inline-block w-1 h-12 sm:h-16 lg:h-20 bg-emerald-400 ml-2"
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
          />
        </span>
      </motion.h1>
    </div>
  )
}
