"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight, Award, BadgeCheck } from "lucide-react"

import {
  CREDLY_PROFILE_URL,
  FALLBACK_CREDLY_BADGES,
  withExtraBadges,
  type CredlyBadge,
} from "@/data/credly"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

const education = [
  {
    degree: "BACHELOR OF SOFTWARE ENGINEERING",
    institution: "RMIT University Vietnam",
    year: "Graduating 2027",
    status: "IN PROGRESS",
    campus: "Ho Chi Minh City, Vietnam",
    focus: ["System Architecture", "Distributed Systems", "Full-stack Web Engineering"],
  },
  {
    degree: "HIGH SCHOOL DIPLOMA",
    institution: "Urban International School",
    year: "Completed",
    status: "COMPLETED",
    campus: "Toronto, Canada",
    focus: ["Advanced Functions", "Calculus", "Computer Science"],
  },
]

const badgeDateFormat = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

function formatBadgeDate(isoDate: string): string {
  if (!isoDate) return ""
  const parsed = new Date(isoDate)
  if (Number.isNaN(parsed.getTime())) return isoDate
  return badgeDateFormat.format(parsed)
}

export function Education() {
  const [badges, setBadges] = useState<CredlyBadge[]>(() => withExtraBadges(FALLBACK_CREDLY_BADGES))

  useEffect(() => {
    let active = true
    const loadBadges = async () => {
      try {
        const res = await fetch("/api/credly-badges")
        if (!res.ok) return
        const data = (await res.json()) as { badges?: CredlyBadge[] }
        if (active && Array.isArray(data.badges) && data.badges.length > 0) {
          setBadges(data.badges)
        }
      } catch {
        // Fallback badges already rendered
      }
    }
    void loadBadges()
    return () => {
      active = false
    }
  }, [])

  return (
    <section id="education" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="mb-14 leading-[0.88]">
          <span className="file-label mb-3.5">
            05 // Education &amp; Credentials <span className="font-jp text-accent">学歴・資格</span>
          </span>
          <ScrollReveal className="text-[clamp(52px,6vw,96px)] font-light tracking-tighter">ACADEMIC</ScrollReveal>
          <ScrollReveal delay={0.08} className="text-[clamp(52px,6vw,96px)] font-black tracking-tighter">
            EDUCATION
          </ScrollReveal>
        </h2>

        <div className="border-t border-border">
          {education.map((item) => (
            <article
              key={item.degree}
              className="grid gap-4 border-b border-border py-8 md:grid-cols-[1fr_1.4fr_auto] md:items-start md:gap-10"
            >
              <div className="flex flex-col gap-1">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {item.year}
                </span>
                <span className="w-fit border border-accent/60 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.12em] text-accent">
                  {item.status}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-black leading-tight tracking-tight">{item.degree}</h3>
                <p className="mt-1 text-sm font-semibold text-muted-foreground">
                  {item.institution} · {item.campus}
                </p>
              </div>
              <ul className="flex flex-wrap gap-2 md:max-w-[280px] md:justify-end">
                {item.focus.map((skill) => (
                  <li
                    key={skill}
                    className="border border-border bg-card px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Verified Certificates & Badges synced from Credly */}
        <div className="mt-16">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
                Verified Certifications ({badges.length})
              </span>
              <h3 className="mt-1.5 text-2xl font-black tracking-tight md:text-3xl">
                CERTIFICATES &amp; BADGES
              </h3>
            </div>

            <a
              href={CREDLY_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer inline-flex min-h-10 w-fit items-center gap-2 border border-foreground bg-background px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors hover:bg-foreground hover:text-background"
            >
              <Award className="h-3.5 w-3.5 text-accent" strokeWidth={2.4} aria-hidden="true" />
              Credly Profile
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {badges.map((badge, index) => (
              <a
                key={badge.id}
                href={badge.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-7 border border-line-dark border-t-2 border-t-accent/60 bg-ink p-6 text-[#e6edf3] transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:border-t-accent"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-mist">
                  <span>CERT-{String(index + 1).padStart(2, "0")}</span>
                  <span>{formatBadgeDate(badge.issuedAt)}</span>
                </div>

                <div className="flex flex-col items-start gap-5">
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-line-dark bg-background/50 p-2 transition-transform duration-200 group-hover:scale-105">
                    {badge.imageUrl ? (
                      <img
                        src={badge.imageUrl}
                        alt={`${badge.name} badge`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Award className="h-8 w-8 text-accent" aria-hidden="true" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-base font-black leading-snug tracking-tight text-[#e6edf3] transition-colors group-hover:text-accent">
                      {badge.name}
                    </h4>
                    <p className="mt-2.5 font-mono text-[10px] font-bold uppercase leading-relaxed tracking-[0.08em] text-mist">
                      {badge.issuer}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 border-t border-line-dark pt-4 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                  Verify credential
                  <ArrowUpRight
                    className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
