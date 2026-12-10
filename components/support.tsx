"use client"

import { ArrowUpRight, Coffee, Crown, Heart, HeartHandshake, Wallet } from "lucide-react"
import type { LucideIcon } from "lucide-react"

import { ScrollReveal } from "@/components/ui/scroll-reveal"

type SponsorChannel = {
  code: string
  name: string
  handle: string
  tagline: string
  href: string
  icon: LucideIcon
  featured?: boolean
}

const channels: SponsorChannel[] = [
  {
    code: "01",
    name: "GitHub Sponsors",
    handle: "@DongDuong2001",
    tagline: "Sponsor open-source work",
    href: "https://github.com/sponsors/DongDuong2001",
    icon: Heart,
    featured: true,
  },
  {
    code: "02",
    name: "Buy Me a Coffee",
    handle: "/dongduong2001",
    tagline: "Fuel late-night builds",
    href: "https://buymeacoffee.com/dongduong2001",
    icon: Coffee,
  },
  {
    code: "03",
    name: "Ko-fi",
    handle: "/dongphuduong",
    tagline: "Zero-fee one-time tip",
    href: "https://ko-fi.com/dongphuduong",
    icon: HeartHandshake,
  },
  {
    code: "04",
    name: "PayPal",
    handle: "paypal.me/DDuong884",
    tagline: "Direct transfer",
    href: "https://www.paypal.com/paypalme/DDuong884",
    icon: Wallet,
  },
  {
    code: "05",
    name: "Patreon",
    handle: "/cw/DongDuong2001",
    tagline: "Ongoing membership",
    href: "https://www.patreon.com/cw/DongDuong2001",
    icon: Crown,
  },
]

export function Support() {
  return (
    <section id="support" className="scroll-mt-16 border-t border-border px-4 py-24 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="leading-[0.88]">
              <span className="file-label mb-3.5">
                Sponsor // Support <span className="font-jp text-accent">支援</span>
              </span>
              <ScrollReveal className="text-[clamp(44px,5.5vw,84px)] font-light tracking-tighter">
                FUEL THE
              </ScrollReveal>
              <ScrollReveal delay={0.08} className="text-[clamp(44px,5.5vw,84px)] font-black tracking-tighter">
                NEXT BUILD
              </ScrollReveal>
            </h2>
          </div>

          <p className="max-w-[420px] text-sm leading-relaxed text-muted-foreground md:text-right">
            If my open-source tools, projects, or experiments helped you out, you can support future builds through any of the channels below.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {channels.map(({ code, name, handle, tagline, href, icon: Icon, featured }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col justify-between gap-7 border bg-ink p-5 text-[#e6edf3] transition-all duration-200 hover:-translate-y-1 hover:border-accent ${
                featured
                  ? "border-accent/60 border-t-2 border-t-accent shadow-[0_0_30px_-14px_rgba(255,31,61,0.55)]"
                  : "border-line-dark border-t-2 border-t-accent/40 hover:border-t-accent"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold tracking-[0.14em] text-mist">
                  CH-{code}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-mist transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2.5">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-line-dark bg-background/40 text-accent transition-colors group-hover:border-accent/60 group-hover:bg-accent group-hover:text-accent-foreground">
                  <Icon className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-black tracking-tight text-[#e6edf3] group-hover:text-accent transition-colors">
                    {name}
                  </h3>
                  <p className="mt-1 text-xs leading-snug text-mist">{tagline}</p>
                </div>
              </div>

              <span className="truncate border-t border-line-dark pt-3 font-mono text-[10px] font-bold tracking-[0.06em] text-mist group-hover:text-[#e6edf3]">
                {handle}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
