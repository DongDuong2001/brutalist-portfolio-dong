"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

import { DURATION, EASE_OUT, STAGGER } from "@/lib/motion"

interface FadeInStaggerProps {
  children: ReactNode
  className?: string
  delay?: number
  staggerDelay?: number
}

export function FadeInStagger({ children, className, delay = 0, staggerDelay = STAGGER }: FadeInStaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  )
}

export function FadeInItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: 24 },
        show: { opacity: 1, y: 0, transition: { duration: DURATION.item, ease: EASE_OUT } },
      }}
    >
      {children}
    </motion.div>
  )
}
