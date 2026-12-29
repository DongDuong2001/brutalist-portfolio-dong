import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { FALLBACK_CREDLY_BADGES, withExtraBadges } from "@/data/credly"
import { devlog } from "@/data/devlog"
import { projects } from "@/data/projects"
import { REWIND_MILESTONES } from "@/data/rewind"
import { storeAssets } from "@/data/store"
import wrapped from "@/data/github-wrapped.json"

export const metadata: Metadata = {
  title: "Rewind 2026 | Duong Phu Dong",
  description: "Duong Phu Dong's 2026 in numbers: contributions, projects shipped, milestones and launches.",
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const format = (n: number) => n.toLocaleString("en-US")

const eyebrow = "font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent"
const isExternal = (href: string) => href.startsWith("http")

// No longer public online, so they stay out of the rewind.
const OFFLINE = ["GRAFT", "SLIDEGLINT"]

export default function RewindPage() {
  const year = wrapped.years.find((y) => y.year === 2026) ?? wrapped.years[0]
  const peak = Math.max(...year.months, 1)
  const bestMonth = MONTHS[year.months.indexOf(Math.max(...year.months))]

  const projects2026 = projects.filter((p) => p.year.includes("2026") && !OFFLINE.includes(p.title))
  const wins = projects2026.flatMap((p) => [...(p.awards ?? []), ...(p.award ? [p.award] : [])].map((a) => ({ project: p.title, ...a })))
  const certificates = withExtraBadges(FALLBACK_CREDLY_BADGES).length

  const stats = [
    { value: format(year.total), label: "Contributions on GitHub" },
    { value: format(year.activeDays), label: "Active days" },
    { value: `${year.longestStreak} days`, label: "Longest streak" },
    { value: format(year.bestDay), label: "Best single day" },
    { value: format(year.newRepos), label: "New repositories" },
    { value: String(year.languages.length), label: "Languages used" },
  ]

  const shipped = [
    { value: String(projects2026.length), label: "Projects in 2026", href: "/#projects" },
    { value: String(storeAssets.length), label: "Low-poly packs in the store", href: "/store" },
    { value: String(certificates), label: "Certificates", href: "/#education" },
    { value: String(devlog.length), label: "Devlog entries", href: "/devlog" },
  ]

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[1240px]">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to portfolio
        </Link>

        <h1 className="mb-6 mt-10 leading-[0.88]">
          <span className="file-label mb-3.5">
            {"// "}The year, played back <span className="font-jp text-accent">巻き戻し</span>
          </span>
          <ScrollReveal className="text-[clamp(56px,10vw,128px)] font-light tracking-tighter">REWIND</ScrollReveal>
          <ScrollReveal delay={0.08} className="text-[clamp(56px,10vw,128px)] font-black tracking-tighter">
            2026
          </ScrollReveal>
        </h1>
        <p className="max-w-[56ch] text-base leading-relaxed text-muted-foreground">
          A graduation project, a studio, a backend job and a lot of commits. Here is what the year looked like.
        </p>

        {/* Numbers */}
        <section aria-labelledby="rewind-numbers" className="mt-20">
          <h2 id="rewind-numbers" className={eyebrow}>{"// "}In numbers</h2>
          <dl className="mt-6 grid gap-px border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-3">
            {stats.map((s, i) => (
              <div key={s.label} className={`bg-ink-2 p-6 md:p-8 ${i === 0 ? "sm:col-span-2 lg:col-span-1" : ""}`}>
                <dd className="text-5xl font-black leading-none tracking-tighter md:text-6xl">{s.value}</dd>
                <dt className="mt-3 text-sm font-semibold text-muted-foreground">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.1em] text-muted-foreground">
            From github.com/{wrapped.user}, updated {wrapped.updated}. Private repositories count.
          </p>
        </section>

        {/* Month by month */}
        <section aria-labelledby="rewind-months" className="mt-20">
          <h2 id="rewind-months" className={eyebrow}>{"// "}Month by month</h2>
          <div className="chamfer-lg mt-6 border border-line-dark bg-ink-2 p-6 md:p-8">
            <ol className="grid h-56 grid-cols-12 items-end gap-1.5 md:h-72 md:gap-3">
              {year.months.map((count, i) => (
                <li key={MONTHS[i]} className="flex h-full flex-col justify-end">
                  <span className="mb-1 text-center font-mono text-[9px] font-bold md:text-[11px]">{format(count)}</span>
                  <span
                    aria-hidden="true"
                    className={`block w-full ${count === peak ? "bg-accent" : "bg-foreground/25"}`}
                    style={{ height: `${Math.max((count / peak) * 100, 2)}%` }}
                  />
                </li>
              ))}
            </ol>
            <ol className="mt-2 grid grid-cols-12 gap-1.5 md:gap-3">
              {MONTHS.map((m) => (
                <li key={m} className="text-center font-mono text-[9px] font-bold uppercase text-muted-foreground md:text-[11px]">{m}</li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-muted-foreground">
              Busiest month: <strong className="text-foreground">{bestMonth}</strong> with {format(peak)} contributions.
            </p>
          </div>
        </section>

        {/* Milestones */}
        <section aria-labelledby="rewind-milestones" className="mt-20">
          <h2 id="rewind-milestones" className={eyebrow}>{"// "}Milestones</h2>
          <ol className="mt-6 border-t-2 border-t-accent">
            {REWIND_MILESTONES.map((m) => (
              <li key={m.date + m.title} className="grid gap-2 border-b border-border py-6 md:grid-cols-[11rem_1fr] md:gap-8">
                <time dateTime={m.date} className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {m.when}
                </time>
                <div>
                  <h3 className="text-xl font-black leading-tight tracking-tight md:text-2xl">{m.title}</h3>
                  <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">{m.detail}</p>
                  {m.href &&
                    (isExternal(m.href) ? (
                      <a href={m.href} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
                        Open <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={m.href} className="mt-1 inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
                        Open <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                      </Link>
                    ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Shipped */}
        <section aria-labelledby="rewind-shipped" className="mt-20">
          <h2 id="rewind-shipped" className={eyebrow}>{"// "}What shipped</h2>
          <ul className="mt-6 grid gap-px border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
            {shipped.map((s) => (
              <li key={s.label} className="bg-ink-2">
                <Link href={s.href} className="block p-6 transition-colors hover:bg-[#1a0a0d] md:p-8">
                  <span className="block text-5xl font-black leading-none tracking-tighter">{s.value}</span>
                  <span className="mt-3 block text-sm font-semibold text-muted-foreground">{s.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Launch wins, from the project data */}
        {wins.length > 0 && (
          <section aria-labelledby="rewind-wins" className="mt-20">
            <h2 id="rewind-wins" className={eyebrow}>{"// "}Launches</h2>
            <ul className="mt-6 grid gap-5 md:grid-cols-3">
              {wins.map((w) => (
                <li key={w.project + w.label} className="chamfer-lg border border-line-dark bg-ink-2 p-6">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">{w.platform}</p>
                  <p className="mt-2 text-2xl font-black leading-tight tracking-tight">{w.label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{w.project}</p>
                  <a href={w.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
                    View <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-20 border-t border-border pt-8 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
          Next stop: 2027 ·{" "}
          <Link href="/devlog" className="text-accent hover:underline">Read the devlog</Link>
        </p>
      </div>
    </main>
  )
}
