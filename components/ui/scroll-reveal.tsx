"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

import { DURATION, EASE_OUT } from "@/lib/motion"

interface ScrollRevealProps {
  children: ReactNode
  delay?: number
  className?: string
}

/**
 * One heading line sliding up from behind a mask when it scrolls into view (same move as the Reel titles).
 * The visible mask is what gets observed: the hidden inner line is fully clipped, so observing it would never fire.
 * Spans, so it is valid inside headings.
 */
export const ScrollReveal = ({ children, delay = 0, className }: ScrollRevealProps) => (
  <motion.span
    className="block overflow-hidden pb-[0.06em]"
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, margin: "-10% 0px" }}
  >
    <motion.span
      className={`block ${className ?? ""}`}
      variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
      transition={{ duration: DURATION.enter, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.span>
  </motion.span>
)
