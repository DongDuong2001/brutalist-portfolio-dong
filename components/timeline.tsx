"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import { Elapsed } from "@/components/ui/elapsed"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { DURATION, EASE_OUT } from "@/lib/motion"

type TimelineEvent = {
  when: string
  since?: string
  title: string
  detail: string
  links?: { href: string; label: string }[]
  current?: boolean
}

// Dates are as given by me; "current" marks what is still running.
const events: TimelineEvent[] = [
  {
    when: "May – Aug 2019",
    title: "Kitchen Crew Member · McDonald's",
    detail: "Part-time job while studying abroad.",
  },
  {
    when: "2023",
    title: "VNISA Information Security Contest",
    detail: "Competed in the national information security contest (Cuộc thi An toàn Thông tin mạng, VNISA).",
  },
  {
    when: "07 – 22 Sep 2025",
    title: "Project Contributor · RMIT Neo Culture Tech",
    detail: "Helped develop Neo Rust Library, the club's Rust project.",
    links: [{ href: "https://github.com/rmit-nct/neo-rust-library", label: "neo-rust-library" }],
  },
  {
    when: "07 Apr – 23 May 2026",
    title: "Technical Team Lead · Capstone A, Project Luvcraft",
    detail: "First half of the graduation project, built for industry partner Project Pluto at RMIT.",
  },
  {
    when: "03 May – 25 Oct 2026",
    title: "Project Leader · RMIT Neo Culture Tech",
    detail: "Led the backend of NCT SatEvent, a full-stack event management app built with Next.js, Express and Supabase.",
  },
  {
    when: "15 Jun 2026",
    title: "Founded 3B Studio",
    detail: "Set up a small studio with my capstone team.",
    links: [{ href: "https://3bstudio.me/", label: "3bstudio.me" }],
  },
  {
    when: "29 Jun – 19 Sep 2026",
    title: "Technical Team Lead · Capstone B, Project Luvcraft",
    detail: "Second half of the graduation project, showcased at the RMIT showcase.",
    links: [{ href: "https://www.rmitvn-showcase.com/nightswatch10f37c09", label: "RMIT showcase" }],
  },
  {
    when: "15 Oct 2026 – now",
    since: "2026-10-15",
    title: "Backend Developer · LKIOS (remote)",
    detail: "Building H1T MICRO and developing Snippy, an outcome-first mobile video editor.",
    links: [
      { href: "https://lehongkhanh.vn", label: "H1T Micro" },
      { href: "https://youtube.com/@h1tmicro?si=mf23p2DhqHS2a4iG", label: "H1T Micro YouTube" },
      { href: "https://www.facebook.com/h1tmicro", label: "H1T Micro Facebook" },
      { href: "/projects/snippy", label: "Snippy" },
    ],
    current: true,
  },
  {
    when: "26 Oct 2026 – 23 Jan 2027",
    title: "RMIT Professional Contribute",
    detail: "Course in progress.",
    current: true,
  },
  {
    when: "06 Dec 2026 – now",
    since: "2026-12-06",
    title: "Home lab: AI agent & CI runner",
    detail:
      "Wrote my own AI agent in Go that runs the Qwen3.8-27B model on my PC, with no third-party services, reachable from my laptop. Also self-hosting GitHub Actions for Snippy.",
    current: true,
  },
  {
    when: "07 Dec 2026 – now",
    since: "2026-12-07",
    title: "KeebCraft: Tech Repair Tycoon",
    detail: "Building a mobile game, in development.",
    links: [{ href: "/projects/keebcraft-tech-repair-tycoon", label: "KeebCraft" }],
    current: true,
  },
]

type FilterKey = "all" | "active" | "past"

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "active", label: "ACTIVE NOW" },
  { key: "past", label: "ARCHIVE" },
]

export function Timeline() {
  const [filter, setFilter] = useState<FilterKey>("all")
  const trackRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 72%"],
  })
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  const indexedEvents = events.map((event, idx) => ({
    ...event,
    code: `T-${String(idx + 1).padStart(2, "0")}`,
  }))

  const visibleEvents = indexedEvents.filter((event) => {
    if (filter === "active") return Boolean(event.current)
    if (filter === "past") return !event.current
    return true
  })

  const activeCount = events.filter((e) => e.current).length
  const pastCount = events.length - activeCount

  const countFor = (key: FilterKey) => {
    if (key === "active") return activeCount
    if (key === "past") return pastCount
    return events.length
  }

  return (
    <section id="timeline" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              04 // Timeline <span className="font-jp text-accent">年表</span>
            </span>
            <ScrollReveal className="text-[clamp(52px,6vw,96px)] font-light tracking-tighter">THE ROAD</ScrollReveal>
            <ScrollReveal delay={0.08} className="text-[clamp(52px,6vw,96px)] font-black tracking-tighter">
              SO FAR
            </ScrollReveal>
          </h2>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
              2019 — 2026 · {events.length} milestones logged
            </span>
            <div
              role="tablist"
              aria-label="Filter timeline milestones"
              className="inline-flex border border-border bg-card p-1"
            >
              {FILTERS.map(({ key, label }) => {
                const selected = filter === key
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setFilter(key)}
                    className={`relative min-h-9 cursor-pointer px-3 font-mono text-[11px] font-extrabold tracking-[0.08em] transition-colors ${
                      selected ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="timeline-filter-pill"
                        aria-hidden="true"
                        className="chamfer absolute inset-0 bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative inline-flex items-center gap-1.5">
                      {label}
                      <span className={selected ? "opacity-85" : "text-muted-foreground/70"}>
                        {countFor(key)}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div ref={trackRef} className="relative pl-7 md:pl-10">
          {/* Static base track */}
          <div aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-border" />

          {/* Scroll-driven accent progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: railScaleY }}
            className="absolute bottom-2 left-[5px] top-2 w-[2px] -translate-x-[0.5px] origin-top bg-accent shadow-[0_0_12px_rgba(255,31,61,0.55)]"
          />

          <ol className="space-y-4">
            <AnimatePresence mode="popLayout" initial={false}>
              {visibleEvents.map((event) => (
                <motion.li
                  key={event.code}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: DURATION.item, ease: EASE_OUT }}
                  className="group relative"
                >
                  {/* Node marker on the rail */}
                  <motion.span
                    aria-hidden="true"
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className={`absolute -left-[28px] top-6 z-10 flex h-3 w-3 items-center justify-center transition-transform duration-200 group-hover:scale-125 md:-left-[40px] ${
                      event.current
                        ? "bg-accent shadow-[0_0_14px_rgba(255,31,61,0.75)]"
                        : "border border-border bg-background group-hover:border-accent"
                    }`}
                  >
                    {!event.current && (
                      <span className="h-1 w-1 bg-muted-foreground transition-colors group-hover:bg-accent" />
                    )}
                  </motion.span>

                  {/* Connector tick from rail to card */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[16px] top-[29px] hidden h-px w-4 bg-border transition-colors duration-200 group-hover:bg-accent md:block"
                  />

                  <article
                    className={`relative grid gap-3 border p-5 transition-all duration-200 group-hover:-translate-y-0.5 md:grid-cols-[13.5rem_1fr] md:gap-8 md:p-6 ${
                      event.current
                        ? "border-line-dark border-l-2 border-l-accent bg-ink text-[#e6edf3] shadow-[0_12px_32px_-20px_rgba(255,31,61,0.4)] hover:border-accent/60"
                        : "border-border bg-card/70 text-foreground hover:border-accent/50 hover:bg-card"
                    }`}
                  >
                    {/* Left metadata column */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                        <span className={event.current ? "text-accent" : "text-muted-foreground"}>
                          {event.code}
                        </span>
                        {event.current && (
                          <span className="inline-flex items-center gap-1.5 border border-accent/50 bg-accent/15 px-1.5 py-0.5 text-[9px] text-accent">
                            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
                            ACTIVE
                          </span>
                        )}
                      </div>
                      <time
                        className={`font-mono text-[11px] font-bold uppercase tracking-[0.1em] ${
                          event.current ? "text-mist" : "text-muted-foreground"
                        }`}
                      >
                        {event.when}
                      </time>
                    </div>

                    {/* Right content column */}
                    <div>
                      <h3 className="text-lg font-black leading-tight tracking-tight transition-colors group-hover:text-accent md:text-xl">
                        {event.title}
                      </h3>
                      <p
                        className={`mt-1.5 max-w-[62ch] text-sm leading-relaxed ${
                          event.current ? "text-[#b9b9be]" : "text-muted-foreground"
                        }`}
                      >
                        {event.detail}
                      </p>

                      {event.links && (
                        <div className="mt-3.5 flex flex-wrap gap-2">
                          {event.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              {...(link.href.startsWith("http")
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                              className={`inline-flex items-center gap-1 border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] transition-colors ${
                                event.current
                                  ? "border-line-dark bg-background/30 text-[#e6edf3] hover:border-accent hover:text-accent"
                                  : "border-border bg-background/60 text-foreground hover:border-accent hover:text-accent"
                              }`}
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3 text-accent" strokeWidth={2.5} aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      )}

                      {event.since && <Elapsed since={event.since} />}
                    </div>
                  </article>
                </motion.li>
              ))}
            </AnimatePresence>
          </ol>
        </div>
      </div>
    </section>
  )
}
