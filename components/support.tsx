"use client"

import { ArrowUpRight } from "lucide-react"
import { siBuymeacoffee, siGithubsponsors, siKofi, siPatreon, siPaypal, type SimpleIcon } from "simple-icons"

import { ScrollReveal } from "@/components/ui/scroll-reveal"

type SponsorChannel = {
  code: string
  name: string
  handle: string
  tagline: string
  href: string
  icon: SimpleIcon
  color: string // brand colour, lightened where the official one is too dark for the dark card
  featured?: boolean
}

const channels: SponsorChannel[] = [
  {
    code: "01",
    name: "GitHub Sponsors",
    handle: "@DongDuong2001",
    tagline: "Sponsor open-source work",
    href: "https://github.com/sponsors/DongDuong2001",
    icon: siGithubsponsors,
    color: "#EA4AAA",
    featured: true,
  },
  {
    code: "02",
    name: "Buy Me a Coffee",
    handle: "/dongduong2001",
    tagline: "Fuel late-night builds",
    href: "https://buymeacoffee.com/dongduong2001",
    icon: siBuymeacoffee,
    color: "#FFDD00",
  },
  {
    code: "03",
    name: "Ko-fi",
    handle: "/dongphuduong",
    tagline: "Zero-fee one-time tip",
    href: "https://ko-fi.com/dongphuduong",
    icon: siKofi,
    color: "#FF5E5B",
  },
  {
    code: "04",
    name: "PayPal",
    handle: "paypal.me/DDuong884",
    tagline: "Direct transfer",
    href: "https://www.paypal.com/paypalme/DDuong884",
    icon: siPaypal,
    color: "#009CDE",
  },
  {
    code: "05",
    name: "Patreon",
    handle: "/cw/DongDuong2001",
    tagline: "Ongoing membership",
    href: "https://www.patreon.com/cw/DongDuong2001",
    icon: siPatreon,
    color: "#FF424D",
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

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {channels.map(({ code, name, handle, tagline, href, icon, color, featured }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative flex flex-col justify-between gap-9 border bg-ink p-6 text-[#e6edf3] transition-all duration-200 hover:-translate-y-1 hover:border-accent ${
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

              <div className="space-y-5">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-line-dark bg-background/40 transition-colors group-hover:border-accent/60">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill={color} aria-hidden="true">
                    <path d={icon.path} />
                  </svg>
                </div>
                <div>
                  <h3 className="text-base font-black tracking-tight text-[#e6edf3] group-hover:text-accent transition-colors">
                    {name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-mist">{tagline}</p>
                </div>
              </div>

              <span className="truncate border-t border-line-dark pt-4 font-mono text-[10px] font-bold tracking-[0.06em] text-mist group-hover:text-[#e6edf3]">
                {handle}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
