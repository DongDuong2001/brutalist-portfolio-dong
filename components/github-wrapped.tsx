import { ArrowUpRight } from "lucide-react"

import { FadeInItem, FadeInStagger } from "@/components/ui/fade-in"
import { ScrollReveal } from "@/components/ui/scroll-reveal"
import wrapped from "@/data/github-wrapped.json"

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

const format = (n: number) => n.toLocaleString("en-US")

export function GithubWrapped() {
  return (
    <section id="github-wrapped" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <h2 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              {"// "}Year by year <span className="font-jp text-accent">記録</span>
            </span>
            <ScrollReveal className="text-[clamp(52px,6vw,96px)] font-light tracking-tighter">GITHUB</ScrollReveal>
            <ScrollReveal delay={0.08} className="text-[clamp(52px,6vw,96px)] font-black tracking-tighter">
              WRAPPED
            </ScrollReveal>
          </h2>
          <a
            href={`https://github.com/${wrapped.user}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-accent hover:underline"
          >
            @{wrapped.user}
            <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
          </a>
        </div>

        <FadeInStagger className="grid gap-5 lg:grid-cols-3">
          {wrapped.years.map((item, index) => {
            const peak = Math.max(...item.months, 1)
            const bestMonth = MONTHS[item.months.indexOf(Math.max(...item.months))]
            const latest = index === 0
            return (
              <FadeInItem key={item.year} className={latest ? "lg:col-span-3" : undefined}>
                <article
                  className={`chamfer-lg relative flex h-full flex-col gap-6 overflow-hidden border p-6 md:p-8 ${
                    latest ? "border-accent bg-[#1a0a0d]" : "border-line-dark bg-ink-2"
                  }`}
                >
                  <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-4 text-[110px] font-black leading-none tracking-tighter text-accent/10 md:text-[150px]">
                    {item.year}
                  </span>

                  <div className="relative">
                    <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
                      {item.year}
                      {item.year === Number(wrapped.updated.slice(0, 4)) && " · so far"}
                    </h3>
                    <p className={`mt-2 font-black leading-none tracking-tighter ${latest ? "text-[clamp(64px,9vw,128px)]" : "text-6xl"}`}>
                      {format(item.total)}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-muted-foreground">contributions</p>
                  </div>

                  <div
                    role="img"
                    aria-label={`Contributions per month: ${item.months.map((n, i) => `${MONTHS[i]} ${n}`).join(", ")}`}
                    className="relative flex h-24 items-end gap-1"
                  >
                    {item.months.map((count, i) => (
                      <span key={MONTHS[i]} aria-hidden="true" title={`${MONTHS[i]}: ${format(count)}`} className="flex h-full flex-1 flex-col justify-end gap-1">
                        <span
                          className={count === peak ? "bg-accent" : "bg-accent/35"}
                          style={{ height: count ? `${Math.max(4, (count / peak) * 100)}%` : "2px" }}
                        />
                        <span className="text-center font-mono text-[9px] font-bold text-muted-foreground">{MONTHS[i][0]}</span>
                      </span>
                    ))}
                  </div>

                  <dl className={`relative grid grid-cols-2 gap-4 border-t border-line-dark pt-5 ${latest ? "md:grid-cols-4" : ""}`}>
                    {[
                      ["Active days", format(item.activeDays)],
                      ["Longest streak", `${item.longestStreak} ${item.longestStreak === 1 ? "day" : "days"}`],
                      ["Best day", format(item.bestDay)],
                      ["Busiest month", bestMonth],
                    ].map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{label}</dt>
                        <dd className="mt-1 text-xl font-black tracking-tight">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  {item.languages.length > 0 && (
                    <ul
                      aria-label={item.allUsed ? "Languages used this year" : "Top languages in new public repositories"}
                      className="relative mt-auto flex flex-wrap gap-2"
                    >
                      {item.languages.map((language) => (
                        <li key={language} className="border border-line-dark px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                          {language}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </FadeInItem>
            )
          })}
        </FadeInStagger>

        <p className="mt-6 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
          Updated {wrapped.updated} · counts from my public GitHub profile · {wrapped.years[0].year} languages include private repos, older years show the top
          3 from new public repos
        </p>
      </div>
    </section>
  )
}
