"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { Download } from "lucide-react"

import { DURATION, EASE_OUT } from "@/lib/motion"

interface Section {
  id: string
  label: string
}

interface SideNavigationProps {
  sections: Section[]
  activeIndex: number
  onNavigate: (index: number) => void
}

export function SideNavigation({ sections, activeIndex, onNavigate }: SideNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollY, scrollYProgress } = useScroll()

  // Phones and tablets: hide while scrolling down past the hero, show again on any upward scroll.
  // Desktop keeps it, so the current section stays visible.
  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(window.innerWidth < 1024 && current > previous && current > 160)
  })

  const handleNavigate = (index: number) => {
    setMenuOpen(false)
    onNavigate(index)
  }

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false)
    }
    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [menuOpen])

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-accent/40 bg-background/85 backdrop-blur-md"
      animate={{ y: hidden && !menuOpen ? "-100%" : "0%" }}
      transition={{ duration: hidden ? 0.25 : 0.4, ease: EASE_OUT }}
      // Keyboard users tabbing into a hidden header must be able to see it
      onFocus={() => setHidden(false)}
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-14">
        <button
          type="button"
          onClick={() => handleNavigate(0)}
          className="flex min-h-11 cursor-pointer flex-col items-start justify-center leading-[0.9] text-foreground"
          aria-label="Back to top"
        >
          <span className="font-mono text-[13px] font-medium tracking-[0.2em] text-accent">DUONG.PHU</span>
          <span className="text-[27px] font-black tracking-tighter">
            DONG <span className="font-jp align-middle text-[11px] font-bold tracking-[0.2em] text-mist">ドン</span>
          </span>
        </button>

        {/* Desktop: numbered file tabs, a red block slides to the section being read */}
        <nav aria-label="Sections" className="hidden items-center border border-border bg-card p-1 lg:flex">
          {sections.slice(1).map((section, i) => {
            const index = i + 1
            const active = activeIndex === index
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNavigate(index)}
                aria-current={active ? "location" : undefined}
                className={`relative min-h-10 cursor-pointer whitespace-nowrap px-2.5 text-xs font-extrabold tracking-[0.08em] transition-colors xl:px-3.5 ${
                  active ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-block"
                    aria-hidden="true"
                    className="chamfer absolute inset-0 bg-accent"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative inline-flex items-baseline gap-1.5">
                  <span aria-hidden="true" className="hidden font-mono text-[9px] xl:inline">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </span>
              </button>
            )
          })}
          <a href="/devlog" className="flex min-h-10 items-center px-2.5 text-xs font-extrabold tracking-[0.08em] text-accent hover:underline xl:px-3.5">
            DEVLOG
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <span className="hidden min-h-11 items-center gap-2.5 border border-border px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground sm:inline-flex lg:hidden xl:inline-flex">
            <span className="signal" aria-hidden="true" />
            Available for work
          </span>
          <a
            href="/cv/DuongPhuDong_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer inline-flex min-h-11 items-center gap-2 bg-accent px-4 text-[13px] font-extrabold tracking-wide text-accent-foreground transition-opacity hover:opacity-90"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            RESUME
          </a>

          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <>
                    <path d="M6 6l12 12" />
                    <path d="M18 6L6 18" />
                  </>
                ) : (
                  <>
                    <path d="M4 9h16" />
                    <path d="M10 15h10" />
                  </>
                )}
              </svg>
            </button>

            <AnimatePresence>
              {menuOpen && (
                <>
                  <motion.div
                    className="fixed inset-0 z-40"
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: DURATION.exit } }}
                  />
                  <motion.nav
                    aria-label="Sections"
                    className="absolute right-0 z-50 mt-2 w-60 origin-top-right overflow-hidden border border-line-dark border-t-2 border-t-accent bg-ink text-[#e6edf3] shadow-2xl"
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
                    exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: DURATION.exit } }}
                  >
                    {sections.map((section, index) => (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => handleNavigate(index)}
                        className={`flex w-full cursor-pointer items-center justify-between border-b border-line-dark px-4 py-3 text-left text-lg font-black tracking-tight last:border-b-0 transition-colors hover:bg-ink-2 ${
                          activeIndex === index ? "text-accent" : ""
                        }`}
                      >
                        {section.label}
                        <span className="text-[10px] font-bold tracking-widest text-mist">{String(index + 1).padStart(2, "0")}</span>
                      </button>
                    ))}
                    <a href="/devlog" className="flex w-full items-center border-t border-line-dark px-4 py-3 text-lg font-black tracking-tight text-accent hover:bg-ink-2">
                      DEVLOG
                    </a>
                  </motion.nav>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Reading progress */}
      <motion.div aria-hidden="true" className="h-[2px] origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
    </motion.header>
  )
}
