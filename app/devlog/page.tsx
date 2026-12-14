import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { devlog } from "@/data/devlog"

export const metadata: Metadata = {
  title: "Devlog | Duong Phu Dong",
  description: "Notes on what Duong Phu Dong is building and learning.",
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })

export default function DevlogPage() {
  const entries = [...devlog].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[860px]">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to portfolio
        </Link>

        <h1 className="mb-14 mt-10 leading-[0.88]">
          <span className="file-label mb-3.5">
            {"// "}Build notes <span className="font-jp text-accent">開発日誌</span>
          </span>
          <span className="block text-[clamp(56px,10vw,112px)] font-black tracking-tighter">DEVLOG</span>
        </h1>

        <ol className="border-t-2 border-t-accent">
          {entries.map((entry) => (
            <li key={entry.date + entry.title}>
              <article className="grid gap-3 border-b border-border py-8 md:grid-cols-[9rem_1fr] md:gap-8">
                <time dateTime={entry.date} className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                  {dateFormat.format(new Date(entry.date))}
                </time>
                <div>
                  <h2 className="text-2xl font-black leading-tight tracking-tight">{entry.title}</h2>
                  {entry.body.map((paragraph) => (
                    <p key={paragraph} className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                  {entry.links && (
                    <ul aria-label="Links" className="mt-2 flex flex-wrap gap-x-5">
                      {entry.links.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline">
                            {link.label} ↗
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.tags && (
                    <ul aria-label="Tags" className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <li key={tag} className="border border-border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                          {tag}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}
