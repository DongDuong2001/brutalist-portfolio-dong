"use client"

import { useEffect, useState } from "react"

const plural = (n: number, unit: string) => `${n} ${unit}${n === 1 ? "" : "s"}`

/** Calendar time from `since` (YYYY-MM-DD) to `now`, e.g. "1 month 23 days". */
export function elapsed(since: string, now: Date) {
  const [y, m, d] = since.split("-").map(Number)
  let months = (now.getFullYear() - y) * 12 + now.getMonth() - (m - 1)
  if (now.getDate() < d) months--
  // Day 31 clamps to the end of shorter months
  const lastDay = new Date(y, m + months, 0).getDate()
  const anchor = Date.UTC(y, m - 1 + months, Math.min(d, lastDay))
  const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - anchor) / 86_400_000)

  const parts = [
    months >= 12 && plural(Math.floor(months / 12), "year"),
    months % 12 > 0 && plural(months % 12, "month"),
    (days > 0 || months === 0) && plural(days, "day"),
  ]
  return parts.filter(Boolean).join(" ")
}

/** Running duration under an ongoing timeline entry. Computed in the browser so a static build never goes stale. */
export function Elapsed({ since }: { since: string }) {
  const [text, setText] = useState("")
  useEffect(() => setText(elapsed(since, new Date())), [since])

  return (
    <span className="mt-3 flex min-h-4 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
      <span className="h-px w-10 bg-accent" aria-hidden="true" />
      {text && `${text} and counting`}
    </span>
  )
}
