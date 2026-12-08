"use client"

import { motion } from "framer-motion"
import { Boxes, FolderKanban, House, Milestone, Send } from "lucide-react"

// `index` is the section's position in app/page.tsx
const TABS = [
  { index: 0, label: "Home", icon: House },
  { index: 1, label: "Projects", icon: FolderKanban },
  { index: 2, label: "Stack", icon: Boxes },
  { index: 3, label: "Timeline", icon: Milestone },
  { index: 5, label: "Contact", icon: Send },
]

const SPRING = { type: "spring", stiffness: 380, damping: 32 } as const

/** Phone-only floating tab bar: a red disc rides in a notch above the section being read. */
export function MobileTabBar({ activeIndex, onNavigate }: { activeIndex: number; onNavigate: (index: number) => void }) {
  // Education has no tab of its own, it sits with Timeline
  const active = Math.max(0, TABS.findIndex((tab) => tab.index === (activeIndex === 4 ? 3 : activeIndex)))
  const ActiveIcon = TABS[active].icon

  return (
    <nav
      aria-label="Quick sections"
      className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-40 mx-auto max-w-[430px] md:hidden"
    >
      <div className="relative rounded-[14px] border border-accent/40 bg-ink-2 px-6 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9),0_0_30px_-14px_rgba(255,31,61,0.7)]">
        {/* Notch and disc share one slot-wide track. px-6 keeps the notch clear of the rounded corners on the end tabs. */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -top-px left-6 block w-[calc((100%-3rem)/5)]"
          initial={false}
          animate={{ x: `${active * 100}%` }}
          transition={SPRING}
        >
          <svg width="76" height="33" viewBox="0 0 76 33" className="absolute left-1/2 top-0 -translate-x-1/2">
            <path d="M0 0H76V1C64 1 65 32.5 38 32.5S12 1 0 1Z" fill="var(--background)" />
            <path d="M0 0.5C12 0.5 11 32 38 32S64 0.5 76 0.5" fill="none" stroke="var(--accent)" strokeOpacity="0.4" />
          </svg>
          <span className="absolute -top-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-[0_0_22px_-4px_rgba(255,31,61,0.9)]">
            <ActiveIcon className="h-[22px] w-[22px]" strokeWidth={2.4} />
          </span>
        </motion.span>

        <ul className="grid grid-cols-5">
          {TABS.map((tab, i) => {
            const selected = i === active
            const Icon = tab.icon
            return (
              <li key={tab.label}>
                <button
                  type="button"
                  onClick={() => onNavigate(tab.index)}
                  aria-current={selected ? "location" : undefined}
                  className={`flex h-16 w-full cursor-pointer flex-col items-center justify-end gap-1 pb-2.5 text-[10px] tracking-wide transition-colors ${
                    selected ? "font-extrabold text-foreground" : "font-semibold text-muted-foreground"
                  }`}
                >
                  <Icon className={`h-[22px] w-[22px] transition-opacity ${selected ? "opacity-0" : ""}`} strokeWidth={1.8} aria-hidden="true" />
                  {tab.label}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
