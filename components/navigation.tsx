"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion"
import { ArrowUpRight, Download, FileText, Heart, MessageSquareText, Store } from "lucide-react"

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

const shortLabel = (label: string) => (label === "TECHNICAL SKILLS" ? "SKILLS" : label)

const pageLinks = [
  { href: "/store", label: "STORE", mobileLabel: "3D MODEL STORE", icon: Store },
  { href: "/blog", label: "BLOG", mobileLabel: "BLOG & UPDATES", icon: MessageSquareText },
  { href: "/devlog", label: "DEVLOG", mobileLabel: "DEVLOG", icon: FileText },
]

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
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5 md:px-10 xl:px-14">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavigate(0)}
          className="flex min-h-11 shrink-0 cursor-pointer flex-col items-start justify-center leading-[0.9] text-foreground"
          aria-label="Back to top"
        >
          <span className="font-mono text-[12px] font-medium tracking-[0.2em] text-accent">DUONG.PHU</span>
          <span className="text-[25px] font-black tracking-tighter">
            DONG <span className="font-jp align-middle text-[10px] font-bold tracking-[0.2em] text-mist">ドン</span>
          </span>
        </button>

        {/* Desktop: in-page section tabs + dedicated pages (/store, /devlog) */}
        <nav aria-label="Primary navigation" className="hidden items-center border border-border bg-card/90 p-1 lg:flex">
          <div className="flex items-center">
            {sections.slice(1).map((section, i) => {
              const index = i + 1
              const active = activeIndex === index
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => handleNavigate(index)}
                  aria-current={active ? "location" : undefined}
                  className={`relative min-h-9 cursor-pointer whitespace-nowrap px-2.5 text-[11px] font-extrabold tracking-[0.08em] transition-colors xl:px-3 ${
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
                    {shortLabel(section.label)}
                  </span>
                </button>
              )
            })}
          </div>

          <span aria-hidden="true" className="mx-1.5 h-5 w-px bg-border" />

          <div className="flex items-center gap-0.5">
            {pageLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="inline-flex min-h-9 items-center gap-1.5 whitespace-nowrap px-2.5 text-[11px] font-extrabold tracking-[0.08em] text-accent transition-colors hover:bg-accent/10 xl:px-3"
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                {label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="hidden min-h-10 items-center gap-2 border border-border bg-card/60 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground 2xl:inline-flex">
            <span className="signal" aria-hidden="true" />
            Available
          </span>

          <a
            href="#support"
            title="Sponsor / Support"
            aria-label="Sponsor or Support"
            className="hidden min-h-10 items-center gap-1.5 border border-border bg-card/80 px-3 text-[11px] font-extrabold tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:text-accent sm:inline-flex"
          >
            <Heart className="h-3.5 w-3.5 text-accent" strokeWidth={2.4} aria-hidden="true" />
            <span className="hidden xl:inline">SPONSOR</span>
          </a>

          <a
            href="/cv/DuongPhuDong_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="chamfer inline-flex min-h-10 items-center gap-2 bg-accent px-3.5 text-[12px] font-extrabold tracking-wide text-accent-foreground transition-opacity hover:opacity-90 xl:px-4"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            RESUME
          </a>

          {/* Mobile / Tablet menu button */}
          <div className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border-[1.5px] border-foreground transition-colors hover:bg-foreground hover:text-background"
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
                    aria-label="Mobile navigation"
                    className="absolute right-0 z-50 mt-2 w-68 origin-top-right overflow-hidden border border-line-dark border-t-2 border-t-accent bg-ink text-[#e6edf3] shadow-2xl"
                    initial={{ opacity: 0, y: -8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { duration: 0.25, ease: EASE_OUT } }}
                    exit={{ opacity: 0, y: -6, scale: 0.98, transition: { duration: DURATION.exit } }}
                  >
                    <div className="border-b border-line-dark px-4 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-mist">
                      Sections
                    </div>
                    {sections.map((section, index) => (
                      <button
                        key={section.id}
                        type="button"
                        onClick={() => handleNavigate(index)}
                        className={`flex w-full cursor-pointer items-center justify-between border-b border-line-dark px-4 py-2.5 text-left text-base font-black tracking-tight transition-colors hover:bg-ink-2 ${
                          activeIndex === index ? "text-accent" : ""
                        }`}
                      >
                        {shortLabel(section.label)}
                        <span className="font-mono text-[10px] font-bold tracking-widest text-mist">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </button>
                    ))}
                    <a
                      href="#fun-facts"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border-b border-line-dark px-4 py-2.5 text-base font-black tracking-tight transition-colors hover:bg-ink-2"
                    >
                      FUN FACTS
                      <span className="font-mono text-[10px] font-bold tracking-widest text-mist">OFF-DUTY</span>
                    </a>
                    <a
                      href="#support"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between border-b border-line-dark px-4 py-2.5 text-base font-black tracking-tight transition-colors hover:bg-ink-2"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Heart className="h-3.5 w-3.5 text-accent" strokeWidth={2.4} aria-hidden="true" />
                        SPONSOR
                      </span>
                      <span className="font-mono text-[10px] font-bold tracking-widest text-mist">SUPPORT</span>
                    </a>

                    <div className="border-b border-line-dark bg-background/20 px-4 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-mist">
                      Pages
                    </div>
                    {pageLinks.map(({ href, mobileLabel, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="flex w-full items-center justify-between border-b border-line-dark px-4 py-2.5 text-base font-black tracking-tight text-accent transition-colors last:border-b-0 hover:bg-ink-2"
                      >
                        <span className="inline-flex items-center gap-2">
                          <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                          {mobileLabel}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </Link>
                    ))}

                    <div className="flex items-center gap-2 bg-background/30 px-4 py-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-mist">
                      <span className="signal" aria-hidden="true" />
                      Available for work
                    </div>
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
