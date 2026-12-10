"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { ArrowUpRight, Heart } from "lucide-react"

import { CountUp } from "@/components/ui/count-up"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { DURATION, EASE_OUT } from "@/lib/motion"

// Entrance choreography mirrors the Reel intro: background words, logo, title, pills, corner cards
const enter = (delay: number, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.enter, delay, ease: EASE_OUT },
})

const SESSION_ID_KEY = "portfolio-session-id"
const VIEW_COUNTED_KEY = "portfolio-view-counted"

export function Hero() {
  const [profileViews, setProfileViews] = useState<number | null>(null)

  useEffect(() => {
    let isActive = true

    const getOrCreateSessionId = () => {
      const existing = window.sessionStorage.getItem(SESSION_ID_KEY)
      if (existing) return existing

      const generated =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`

      window.sessionStorage.setItem(SESSION_ID_KEY, generated)
      return generated
    }

    const updateViews = async () => {
      const sessionId = getOrCreateSessionId()
      const alreadyCounted = window.sessionStorage.getItem(VIEW_COUNTED_KEY) === "1"

      if (!alreadyCounted) {
        const countResponse = await fetch("/api/profile-views", {
          method: "POST",
          headers: { "x-session-id": sessionId },
          cache: "no-store",
        })

        if (countResponse.ok) {
          const countData = (await countResponse.json()) as { total?: number }
          if (isActive && typeof countData.total === "number") {
            setProfileViews(countData.total)
          }
          window.sessionStorage.setItem(VIEW_COUNTED_KEY, "1")
          return
        }
      }

      const readResponse = await fetch("/api/profile-views", { cache: "no-store" })
      if (!readResponse.ok) return

      const readData = (await readResponse.json()) as { total?: number }
      if (isActive && typeof readData.total === "number") {
        setProfileViews(readData.total)
      }
    }

    void updateViews()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <section
      id="home"
      className="bg-blueprint relative flex min-h-[860px] items-center justify-center overflow-hidden px-4 pb-20 pt-32 md:px-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center leading-[0.84] text-transparent [-webkit-text-stroke:1px_#2b0a10]"
      >
        <motion.span {...enter(0.05, 120)} className="text-[clamp(80px,15vw,240px)] font-light tracking-tighter">
          SOFTWARE
        </motion.span>
        <motion.span {...enter(0.12, 160)} className="text-[clamp(80px,15.5vw,250px)] font-black tracking-tighter">
          ENGINEER
        </motion.span>
      </div>

      <div className="absolute inset-x-4 top-24 flex items-center justify-between gap-4 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-mist md:inset-x-14">
        <span>
          Personnel file <span className="font-jp text-accent">人事ファイル</span>
        </span>
        <span className="hidden sm:inline">No. 3B-000 · Clearance: public</span>
      </div>

      <div className="relative flex flex-col items-center gap-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 160, damping: 18, delay: 0.2 }}
          className="relative"
        >
          <div aria-hidden="true" className="brackets absolute -inset-4" />
          <div className="aspect-square w-[clamp(220px,30vw,400px)] overflow-hidden rounded-full border-[1.5px] border-accent bg-ink shadow-[0_0_80px_-20px_rgba(255,31,61,0.45)]">
            <img src="/logo_banner/DuongPhuDong_Avatar.webp" alt="Illustrated portrait of Duong Phu Dong" className="h-full w-full object-cover" />
          </div>
        </motion.div>
        <h1 className="glitch text-balance text-center text-[clamp(13px,1.2vw,16px)] font-extrabold uppercase tracking-[0.14em]">
          <ScrollReveal delay={0.45}>Software Engineer · Ho Chi Minh City</ScrollReveal>
        </h1>
        <p className="font-jp -mt-3 text-sm tracking-[0.3em] text-accent" lang="ja">
          ズオン・フー・ドン
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <motion.a
            {...enter(0.6, 12)}
            href="https://3bstudio.me"
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer inline-flex min-h-11 items-center gap-2 border border-foreground bg-background px-4 text-xs font-extrabold tracking-wider transition-colors hover:bg-foreground hover:text-background"
          >
            FOUNDER · 3BSTUDIO.ME
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
          </motion.a>
          <motion.a
            {...enter(0.64, 12)}
            href="https://lehongkhanh.vn"
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer inline-flex min-h-11 items-center gap-2 bg-accent px-4 text-xs font-extrabold tracking-wider text-accent-foreground transition-opacity hover:opacity-90"
          >
            CO-FOUNDER · H1T MICRO{" "}
            <span>
              ~<CountUp to={3000} /> USERS
            </span>
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
          </motion.a>
          <motion.a
            {...enter(0.68, 12)}
            href="#support"
            className="chamfer inline-flex min-h-11 items-center gap-2 border border-accent/70 bg-background/90 px-4 text-xs font-extrabold tracking-wider text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <Heart className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
            SPONSOR / SUPPORT
          </motion.a>
        </div>
      </div>

      <motion.div
        {...enter(0.8, 12)}
        className="absolute bottom-12 left-4 hidden w-[190px] flex-col gap-2 border border-border border-t-2 border-t-accent bg-background/90 p-3 font-mono text-[10px] font-bold uppercase tracking-[0.08em] md:left-14 md:flex"
      >
        <span className="text-muted-foreground">Now building</span>
        <a href="https://lehongkhanh.vn" target="_blank" rel="noopener noreferrer" className="font-sans text-base font-black tracking-tight hover:text-accent">
          H1T MICRO
        </a>
        <span>Backend Developer</span>
        <span className="inline-flex items-center gap-1.5 border-t border-border pt-2 text-muted-foreground">
          <span className="signal" aria-hidden="true" />
          Growing · ~3K users
        </span>
        <div className="flex items-center gap-3 border-t border-border pt-2 text-muted-foreground">
          <a
            href="https://youtube.com/@h1tmicro?si=mf23p2DhqHS2a4iG"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-accent"
          >
            YouTube
            <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
          </a>
          <a
            href="https://www.facebook.com/h1tmicro"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 hover:text-accent"
          >
            Facebook
            <ArrowUpRight className="h-2.5 w-2.5" strokeWidth={2.5} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <motion.div
        {...enter(0.85, 12)}
        className="absolute bottom-12 right-4 hidden text-right font-mono text-[11px] font-bold uppercase leading-relaxed tracking-[0.08em] text-muted-foreground md:right-14 md:block"
      >
        Ho Chi Minh City, VN
        <br />
        RMIT SE · Class of 2027
        <br />
        {profileViews === null ? "…" : profileViews.toLocaleString()} profile views
      </motion.div>
    </section>
  )
}
