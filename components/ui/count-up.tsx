"use client"

import { animate, useInView, useReducedMotion } from "framer-motion"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { EASE_OUT } from "@/lib/motion"

/** 1600 -> "1.6K", 3000 -> "3K", 950 -> "950" */
export const compactNumber = (n: number) => (n >= 1000 ? `${+(n / 1000).toFixed(1)}K` : String(Math.round(n)))

/** Counts up to `to` the first time it scrolls into view. Server HTML and screen readers get the final value. */
export function CountUp({ to, suffix = "", duration = 1.6 }: { to: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: "-10% 0px" })
  const reduce = useReducedMotion()
  const [value, setValue] = useState(to)

  // Reset before first paint so the final number never flashes before counting
  useLayoutEffect(() => {
    if (!reduce) setValue(0)
  }, [reduce])

  useEffect(() => {
    if (!inView || reduce) return
    const controls = animate(0, to, { duration, ease: EASE_OUT, onUpdate: setValue })
    return () => controls.stop()
  }, [inView, reduce, to, duration])

  const final = `${compactNumber(to)}${suffix}`
  return (
    <span ref={ref}>
      <span className="sr-only">{final}</span>
      <span aria-hidden="true">
        {reduce ? final : `${compactNumber(value)}${suffix}`}
      </span>
    </span>
  )
}
