"use client"

import { motion } from "framer-motion"
import { BookOpen } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { DURATION, EASE_OUT, STAGGER } from "@/lib/motion"

type FunFact = {
  code: string
  category: string
  title: string
  badge: string
  watermark: string
  detail: string
  logo?: {
    src: string
    alt: string
    wide?: boolean
    lightSurface?: boolean
  }
  icon?: LucideIcon
  spanClass: string
  dark?: boolean
}

const funFacts: FunFact[] = [
  {
    code: "FF-01",
    category: "Formula 1",
    title: "Red Bull Racing",
    badge: "SINCE 2010",
    watermark: "2010",
    detail:
      "Supporting Red Bull Racing since the 2010 season — hooked on race strategy, telemetry, and Sunday lights out.",
    logo: {
      src: "/logos/red-bull-racing.svg",
      alt: "Oracle Red Bull Racing logo",
      wide: true,
      lightSurface: true,
    },
    spanClass: "",
    dark: true,
  },
  {
    code: "FF-02",
    category: "FIA WEC · Endurance",
    title: "Porsche (919 → 963)",
    badge: "SINCE 2014",
    watermark: "963",
    detail:
      "Watching FIA WEC since 2014 and backing Porsche from the 919 Hybrid to the 963. Even after their WEC exit, endurance racing still fuels my passion for Race Engineering.",
    logo: {
      src: "/logos/porsche.svg",
      alt: "Porsche crest",
    },
    spanClass: "",
  },
  {
    code: "FF-03",
    category: "Club Football",
    title: "FC Bayern Munich",
    badge: "SINCE 2010",
    watermark: "2010",
    detail:
      "Mia San Mia since 2010. Following Bundesliga campaigns and Champions League nights for over a decade.",
    logo: {
      src: "/logos/bayern-munich.svg",
      alt: "FC Bayern Munich crest",
    },
    spanClass: "",
    dark: true,
  },
  {
    code: "FF-04",
    category: "National Team",
    title: "Germany (Die Mannschaft)",
    badge: "SINCE 2006",
    watermark: "2006",
    detail:
      "Backing the German national football team since the 2006 World Cup — drawn to disciplined, structured team play.",
    logo: {
      src: "/logos/germany-dfb.svg",
      alt: "German Football Association (DFB) logo",
    },
    spanClass: "",
  },
  {
    code: "FF-05",
    category: "Free Time · Gaming",
    title: "War Thunder",
    badge: "OFF-DUTY",
    watermark: "WT",
    detail:
      "Unwinding in War Thunder during free time — realistic armored & aerial battles, ballistics, and grinding tech trees.",
    logo: {
      src: "/logos/war-thunder.png",
      alt: "War Thunder logo",
    },
    spanClass: "",
    dark: true,
  },
  {
    code: "FF-06",
    category: "Free Time · Reading",
    title: "Architecture, DBs & Algorithms",
    badge: "TECHNICAL READS",
    watermark: "CS",
    detail:
      "Regularly revisiting \"Clean Architecture: A Craftsman's Guide to Software Structure and Design\" (Robert C. Martin) alongside books on database internals, indexing, and algorithms.",
    icon: BookOpen,
    spanClass: "",
  },
  {
    code: "FF-07",
    category: "Favorite Character · Inspiration",
    title: "Arthur Morgan — Red Dead Redemption 2",
    badge: "VOICED BY ROGER CLARK",
    watermark: "RDR2",
    detail:
      "My all-time favorite and most inspiring game character — brought to life by Roger Clark's unforgettable performance. A masterclass in loyalty, quiet resilience, and choosing to do better when it matters most.",
    logo: {
      src: "/logos/rdr2.png",
      alt: "Red Dead Redemption 2 logo",
      wide: true,
      lightSurface: true,
    },
    spanClass: "sm:col-span-2 lg:col-span-3",
    dark: true,
  },
]

export function FunFacts() {
  return (
    <section id="fun-facts" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              Off-Duty // Fun Facts <span className="font-jp text-accent">趣味</span>
            </span>
            <ScrollReveal className="text-[clamp(48px,5.8vw,90px)] font-light tracking-tighter">
              BEYOND THE
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="text-[clamp(48px,5.8vw,90px)] font-black tracking-tighter">
              TERMINAL
            </ScrollReveal>
          </h2>

          <p className="max-w-[380px] text-sm leading-relaxed text-muted-foreground md:text-right">
            A few personal notes outside of work — motorsport, football loyalties, free-time gaming, and favorite technical reads.
          </p>
        </div>

        <motion.div
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: STAGGER * 1.5 } } }}
        >
          {funFacts.map(({ code, category, title, badge, watermark, detail, logo, icon: Icon, spanClass, dark }) => (
            <motion.article
              key={code}
              variants={{
                hidden: { opacity: 0, y: 22 },
                show: { opacity: 1, y: 0, transition: { duration: DURATION.item, ease: EASE_OUT } },
              }}
              className={`group relative flex flex-col justify-between gap-6 overflow-hidden border p-6 transition-all duration-200 hover:-translate-y-1 ${spanClass} ${
                dark
                  ? "border-line-dark border-t-2 border-t-accent bg-ink text-[#e6edf3] hover:border-accent/70"
                  : "border-border border-t-2 border-t-accent/40 bg-card/75 text-foreground hover:border-accent/60 hover:border-t-accent hover:bg-card"
              }`}
            >
              {/* Subtle architectural watermark */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-3 right-3 select-none font-mono text-[68px] font-black leading-none tracking-tighter transition-transform duration-300 group-hover:scale-105 ${
                  dark ? "text-white/[0.04]" : "text-foreground/[0.04]"
                }`}
              >
                {watermark}
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-[0.14em] ${
                    dark ? "text-mist" : "text-muted-foreground"
                  }`}
                >
                  {code} · {category}
                </span>
                <span className="border border-accent/50 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em] text-accent">
                  {badge}
                </span>
              </div>

              <div className="relative space-y-3">
                {logo ? (
                  <div
                    className={`inline-flex items-center justify-center overflow-hidden rounded-lg border transition-transform duration-200 group-hover:scale-105 ${
                      logo.wide ? "h-12 w-28 px-2 py-1.5" : "h-12 w-12 p-1.5"
                    } ${
                      logo.lightSurface
                        ? "border-white/20 bg-white/95 shadow-sm"
                        : dark
                          ? "border-line-dark bg-background/40"
                          : "border-border bg-background/80"
                    }`}
                  >
                    <img
                      src={logo.src}
                      alt={logo.alt}
                      loading="lazy"
                      className="h-full w-full object-contain"
                    />
                  </div>
                ) : Icon ? (
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-lg border text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground ${
                      dark ? "border-line-dark bg-background/30" : "border-border bg-background/70"
                    }`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.2} aria-hidden="true" />
                  </div>
                ) : null}

                <h3 className="text-xl font-black leading-tight tracking-tight transition-colors group-hover:text-accent">
                  {title}
                </h3>

                <p
                  className={`max-w-[68ch] text-sm leading-relaxed ${
                    dark ? "text-[#b9b9be]" : "text-muted-foreground"
                  }`}
                >
                  {detail}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
