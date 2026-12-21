"use client"

import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion"
import {
  ArrowUpRight,
  Award,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Gamepad2,
  GraduationCap,
  Layers,
  Rocket,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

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
  icon: LucideIcon
}

type IndexedEvent = TimelineEvent & { code: string; order: number }

// Dates are as given by me; "current" marks what is still running.
const events: TimelineEvent[] = [
  {
    when: "May – Aug 2019",
    title: "Kitchen Crew Member · McDonald's",
    detail: "Part-time job while studying abroad.",
    icon: Briefcase,
  },
  {
    when: "2023",
    title: "VNISA Information Security Contest",
    detail: "Competed in the national information security contest (Cuộc thi An toàn Thông tin mạng, VNISA).",
    icon: ShieldCheck,
  },
  {
    when: "07 – 22 Sep 2025",
    title: "Project Contributor · RMIT Neo Culture Tech",
    detail: "Helped develop Neo Rust Library, the club's Rust project.",
    links: [{ href: "https://github.com/rmit-nct/neo-rust-library", label: "neo-rust-library" }],
    icon: Code2,
  },
  {
    when: "07 Apr – 23 May 2026",
    title: "Technical Team Lead · Capstone A, Project Luvcraft",
    detail: "First half of the graduation project, built for industry partner Project Pluto at RMIT.",
    icon: Layers,
  },
  {
    when: "03 May – 25 Oct 2026",
    title: "Project Leader · RMIT Neo Culture Tech",
    detail: "Led the backend of NCT SatEvent, a full-stack event management app built with Next.js, Express and Supabase.",
    icon: Server,
  },
  {
    when: "15 Jun 2026",
    title: "Founded 3B Studio",
    detail: "Set up a small studio with my capstone team.",
    links: [{ href: "https://3bstudio.me/", label: "3bstudio.me" }],
    icon: Rocket,
  },
  {
    when: "29 Jun – 19 Sep 2026",
    title: "Technical Team Lead · Capstone B, Project Luvcraft",
    detail: "Second half of the graduation project, showcased at the RMIT showcase.",
    links: [{ href: "https://www.rmitvn-showcase.com/nightswatch10f37c09", label: "RMIT showcase" }],
    icon: Award,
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
    icon: Cpu,
  },
  {
    when: "26 Oct 2026 – 23 Jan 2027",
    title: "RMIT Professional Contribute",
    detail: "Course in progress.",
    current: true,
    icon: GraduationCap,
  },
  {
    when: "06 Dec 2026 – now",
    since: "2026-12-06",
    title: "Home lab: AI agent & CI runner",
    detail:
      "Wrote my own AI agent in Go that runs the Qwen3.8-27B model on my PC, with no third-party services, reachable from my laptop. Also self-hosting GitHub Actions for Snippy.",
    current: true,
    icon: Terminal,
  },
  {
    when: "07 Dec 2026 – now",
    since: "2026-12-07",
    title: "KeebCraft: Tech Repair Tycoon",
    detail: "Building a mobile game, in development.",
    links: [{ href: "/projects/keebcraft-tech-repair-tycoon", label: "KeebCraft" }],
    current: true,
    icon: Gamepad2,
  },
  {
    when: "11 Dec 2026 – now",
    since: "2026-12-11",
    title: "Open Source Contributor · DreamShift (formerly TaskDesk)",
    detail: "28 merged pull requests to an open-source, self-hosted platform for background AI agents.",
    links: [
      { href: "https://github.com/dreamshiftdev/dreamshift", label: "DreamShift" },
      { href: "https://github.com/dreamshiftdev/dreamshift/pulls?q=is%3Apr+author%3ADongDuong2001", label: "My PRs" },
    ],
    current: true,
    icon: Code2,
  },
]

type FilterKey = "all" | "active" | "past"

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "active", label: "ACTIVE NOW" },
  { key: "past", label: "ARCHIVE" },
]

function chunkRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = []
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size))
  }
  return rows
}

function MilestoneCard({ event, compact = false }: { event: IndexedEvent; compact?: boolean }) {
  return (
    <article
      className={`relative flex h-full flex-col border transition-all duration-200 group-hover:-translate-y-0.5 ${
        compact ? "p-4" : "p-5"
      } ${
        event.current
          ? "border-line-dark border-t-2 border-t-accent bg-ink text-[#e6edf3] shadow-[0_12px_32px_-20px_rgba(255,31,61,0.4)] hover:border-accent/70"
          : "border-border border-t-2 border-t-border bg-card/80 text-foreground hover:border-accent/50 hover:border-t-accent hover:bg-card"
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em]">
        <span className={event.current ? "text-accent" : "text-muted-foreground"}>{event.code}</span>
        {event.current ? (
          <span className="inline-flex items-center gap-1.5 border border-accent/50 bg-accent/15 px-1.5 py-0.5 text-[9px] text-accent">
            <span className="h-1.5 w-1.5 bg-accent" aria-hidden="true" />
            ACTIVE
          </span>
        ) : (
          <time className="text-muted-foreground">{event.when}</time>
        )}
      </div>

      {event.current && (
        <time className="mb-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-mist">
          {event.when}
        </time>
      )}

      <h3 className="text-base font-black leading-snug tracking-tight transition-colors group-hover:text-accent xl:text-[17px]">
        {event.title}
      </h3>

      <p
        className={`mt-1.5 text-xs leading-relaxed xl:text-[13px] ${
          event.current ? "text-[#b9b9be]" : "text-muted-foreground"
        }`}
      >
        {event.detail}
      </p>

      {event.links && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {event.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={`inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                event.current
                  ? "border-line-dark bg-background/30 text-[#e6edf3] hover:border-accent hover:text-accent"
                  : "border-border bg-background/60 text-foreground hover:border-accent hover:text-accent"
              }`}
            >
              {link.label}
              <ArrowUpRight className="h-2.5 w-2.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
            </a>
          ))}
        </div>
      )}

      {event.since && (
        <div className="mt-auto pt-1">
          <Elapsed since={event.since} />
        </div>
      )}
    </article>
  )
}

function SerpentineTrack({ items, cols }: { items: IndexedEvent[]; cols: 2 | 3 }) {
  const rows = chunkRows(items, cols)

  return (
    <div className="relative">
      {rows.map((row, rowIndex) => {
        const isReversed = rowIndex % 2 === 1
        const isFirstRow = rowIndex === 0
        const isLastRow = rowIndex === rows.length - 1
        const hasActive = row.some((item) => item.current)

        // Pad incomplete final row so reversed rows stay anchored to their entry side
        const paddedRow: (IndexedEvent | null)[] = [...row]
        while (paddedRow.length < cols) {
          paddedRow.push(null)
        }
        const displayRow = isReversed ? [...paddedRow].reverse() : paddedRow

        const trackColor = hasActive ? "border-accent/80" : "border-accent/45"
        const barBg = hasActive
          ? isReversed
            ? "bg-gradient-to-l from-accent/60 via-accent to-accent"
            : "bg-gradient-to-r from-accent/60 via-accent to-accent"
          : isReversed
            ? "bg-gradient-to-l from-border via-accent/50 to-accent/70"
            : "bg-gradient-to-r from-border via-accent/50 to-accent/70"

        return (
          <div key={`row-${rowIndex}-${row[0]?.code}`} className={`relative px-10 ${isLastRow ? "pb-2" : "pb-14"}`}>
            {/* Horizontal track running dead-center through the 56px circular nodes (y = 27..30px) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_OUT }}
              style={{ originX: isReversed ? 1 : 0 }}
              className={`pointer-events-none absolute left-10 right-10 top-[27px] h-[3px] ${barBg}`}
            />

            {/* Start cap on very first row */}
            {isFirstRow && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-9 top-[23px] h-[11px] w-[11px] rounded-full border-2 border-accent bg-background"
              />
            )}

            {/* End arrowhead on final row */}
            {isLastRow && (
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-[17px] flex h-6 w-6 items-center justify-center text-accent ${
                  isReversed ? "left-6" : "right-6"
                }`}
              >
                {isReversed ? (
                  <ChevronLeft className="h-5 w-5" strokeWidth={3} />
                ) : (
                  <ChevronRight className="h-5 w-5" strokeWidth={3} />
                )}
              </span>
            )}

            {/* Right-side 180-degree U-turn arc connecting even row -> odd row */}
            {!isLastRow && !isReversed && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[-30px] right-0 top-[27px] w-10 rounded-r-full border-y-[3px] border-r-[3px] ${trackColor}`}
              />
            )}

            {/* Left-side 180-degree U-turn arc connecting odd row -> even row */}
            {!isLastRow && isReversed && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-[-30px] left-0 top-[27px] w-10 rounded-l-full border-y-[3px] border-l-[3px] ${trackColor}`}
              />
            )}

            <div className={`grid gap-6 ${cols === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
              {displayRow.map((event, colIdx) => {
                if (!event) {
                  return <div key={`empty-${rowIndex}-${colIdx}`} aria-hidden="true" />
                }

                const Icon = event.icon
                // Stagger in logical flow order (L->R on even rows, R->L on odd rows)
                const flowStep = isReversed ? cols - 1 - colIdx : colIdx

                return (
                  <motion.div
                    key={event.code}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: DURATION.item, delay: flowStep * 0.08, ease: EASE_OUT }}
                    className="group relative flex flex-col"
                  >
                    {/* Circular icon node anchored on the horizontal track */}
                    <div className="relative z-10 flex flex-col items-center">
                      <motion.div
                        initial={{ scale: 0.7, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 22,
                          delay: flowStep * 0.08,
                        }}
                        className={`flex h-14 w-14 items-center justify-center rounded-full border-[3px] transition-all duration-200 group-hover:scale-110 ${
                          event.current
                            ? "border-accent bg-ink text-accent shadow-[0_0_24px_-4px_rgba(255,31,61,0.75)]"
                            : "border-accent/65 bg-background text-foreground group-hover:border-accent group-hover:text-accent"
                        }`}
                      >
                        <Icon className="h-5 w-5" strokeWidth={2.1} aria-hidden="true" />
                      </motion.div>

                      {/* Vertical drop stem + dot connecting node to card */}
                      <div className="flex flex-col items-center" aria-hidden="true">
                        <span className="h-5 w-[2px] bg-accent/50 transition-colors group-hover:bg-accent" />
                        <span className="h-2 w-2 rounded-full bg-accent transition-transform group-hover:scale-125" />
                      </div>
                    </div>

                    <div className="mt-2.5 flex-1">
                      <MilestoneCard event={event} />
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function MobileVerticalTrack({ items }: { items: IndexedEvent[] }) {
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 80%", "end 75%"],
  })
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <div ref={trackRef} className="relative pl-12">
      <div aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-[2px] bg-border" />
      <motion.div
        aria-hidden="true"
        style={{ scaleY: railScaleY }}
        className="absolute bottom-2 left-[19px] top-2 w-[2px] origin-top bg-accent shadow-[0_0_12px_rgba(255,31,61,0.55)]"
      />

      <ol className="space-y-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((event) => {
            const Icon = event.icon
            return (
              <motion.li
                key={event.code}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: DURATION.item, ease: EASE_OUT }}
                className="group relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-12 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover:scale-105 ${
                    event.current
                      ? "border-accent bg-ink text-accent shadow-[0_0_16px_-3px_rgba(255,31,61,0.75)]"
                      : "border-accent/60 bg-background text-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" strokeWidth={2.1} />
                </span>
                <MilestoneCard event={event} compact />
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ol>
    </div>
  )
}

export function Timeline() {
  const [filter, setFilter] = useState<FilterKey>("all")

  const indexedEvents: IndexedEvent[] = events.map((event, idx) => ({
    ...event,
    code: `T-${String(idx + 1).padStart(2, "0")}`,
    order: idx,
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
      <div className="mx-auto max-w-[1280px]">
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

        {/* Desktop (>= 1024px): 3-column S-curve serpentine infographic */}
        <div className="hidden lg:block">
          <SerpentineTrack key={`desktop-${filter}`} items={visibleEvents} cols={3} />
        </div>

        {/* Tablet (768px - 1023px): 2-column S-curve serpentine infographic */}
        <div className="hidden md:block lg:hidden">
          <SerpentineTrack key={`tablet-${filter}`} items={visibleEvents} cols={2} />
        </div>

        {/* Mobile (< 768px): Vertical scroll-linked track with matching circular icon nodes */}
        <div className="md:hidden">
          <MobileVerticalTrack items={visibleEvents} />
        </div>
      </div>
    </section>
  )
}
