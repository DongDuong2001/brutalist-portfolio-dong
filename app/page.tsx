"use client"

import { useState, useEffect } from "react"
import { MotionConfig } from "framer-motion"
import { Hero } from "@/components/hero"
import { Manifesto } from "@/components/manifesto"
import { About } from "@/components/about"
import { Disciplines } from "@/components/disciplines"
import { Projects } from "@/components/projects"
import { AssetStore } from "@/components/asset-store"
import { GithubWrapped } from "@/components/github-wrapped"
import { Timeline } from "@/components/timeline"
import { Education } from "@/components/education"
import { FunFacts } from "@/components/fun-facts"
import { Contact } from "@/components/contact"
import { Support } from "@/components/support"
import { Skills } from "@/components/skills"
import { SideNavigation } from "@/components/navigation"
import { MobileTabBar } from "@/components/mobile-tab-bar"
import { CommandPalette } from "@/components/command-palette"
import { Footer } from "@/components/footer"

const sections = [
  { id: "home", label: "HOME", shortcut: "01" },
  { id: "projects", label: "PROJECTS", shortcut: "02" },
  { id: "technical-skills", label: "TECHNICAL SKILLS", shortcut: "03" },
  { id: "timeline", label: "TIMELINE", shortcut: "04" },
  { id: "education", label: "EDUCATION", shortcut: "05" },
  { id: "contact", label: "CONTACT", shortcut: "06" },
]

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0)

  // Track scroll position to update active index
  useEffect(() => {
    const handleScroll = () => {
      // A reading line 40% down the screen: whatever crosses it is the section being read
      const scrollPos = window.scrollY + window.innerHeight * 0.4
      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i].id)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveIndex(i)
            break
          }
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Sync URL hash (optional, only when activeIndex changes and window is not scrolling manually)
  useEffect(() => {
    window.history.replaceState(null, "", `#${sections[activeIndex].id}`)
  }, [activeIndex])

  const navigateTo = (index: number) => {
    setActiveIndex(index)
    const element = document.getElementById(sections[index].id)
    if (element) {
      const offset = 80
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = element.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      })
    }
  }

  return (
    <MotionConfig reducedMotion="user">
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
      <SideNavigation sections={sections} activeIndex={activeIndex} onNavigate={navigateTo} />

      <main>
        <Hero />
        <Manifesto />
        <About />
        <Disciplines />
        <Projects />
        <AssetStore />
        <Skills />
        <GithubWrapped />
        <Timeline />
        <Education />
        <FunFacts />
        <Contact />
        <Support />
      </main>

      {/* Room under the footer so the floating tab bar never covers its last line */}
      <div className="pb-24 md:pb-0">
        <Footer />
      </div>

      <MobileTabBar activeIndex={activeIndex} onNavigate={navigateTo} />

      <CommandPalette sections={sections} onNavigate={navigateTo} />
    </div>
    </MotionConfig>
  )
}
