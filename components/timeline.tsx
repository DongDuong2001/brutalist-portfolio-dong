import { ArrowUpRight } from "lucide-react"

import { Elapsed } from "@/components/ui/elapsed"
import { FadeInItem, FadeInStagger } from "@/components/ui/fade-in"
import { ScrollReveal } from "@/components/ui/scroll-reveal"

// Dates are as given by me; "current" marks what is still running.
const events = [
  {
    when: "May – Aug 2019",
    title: "Kitchen Crew Member · McDonald's",
    detail: "Part-time job while studying abroad.",
  },
  {
    when: "2023",
    title: "VNISA Information Security Contest",
    detail: "Competed in the national information security contest (Cuộc thi An toàn Thông tin mạng, VNISA).",
  },
  {
    when: "07 – 22 Sep 2025",
    title: "Project Contributor · RMIT Neo Culture Tech",
    detail: "Helped develop Neo Rust Library, the club's Rust project.",
    links: [{ href: "https://github.com/rmit-nct/neo-rust-library", label: "neo-rust-library" }],
  },
  {
    when: "07 Apr – 23 May 2026",
    title: "Technical Team Lead · Capstone A, Project Luvcraft",
    detail: "First half of the graduation project, built for industry partner Project Pluto at RMIT.",
  },
  {
    when: "03 May – 25 Oct 2026",
    title: "Project Leader · RMIT Neo Culture Tech",
    detail: "Led the backend of NCT SatEvent, a full-stack event management app built with Next.js, Express and Supabase.",
  },
  {
    when: "15 Jun 2026",
    title: "Founded 3B Studio",
    detail: "Set up a small studio with my capstone team.",
    links: [{ href: "https://3bstudio.me/", label: "3bstudio.me" }],
  },
  {
    when: "29 Jun – 19 Sep 2026",
    title: "Technical Team Lead · Capstone B, Project Luvcraft",
    detail: "Second half of the graduation project, showcased at the RMIT showcase.",
    links: [{ href: "https://www.rmitvn-showcase.com/nightswatch10f37c09", label: "RMIT showcase" }],
  },
  {
    when: "15 Oct 2026 – now",
    since: "2026-10-15",
    title: "Backend Developer · LKIOS (remote)",
    detail: "Building H1T MICRO and developing Snippy, an outcome-first mobile video editor.",
    links: [
      { href: "https://lehongkhanh.vn", label: "H1T Micro" },
      { href: "https://youtube.com/@h1tmicro?si=mf23p2DhqHS2a4iG", label: "H1T Micro YouTube" },
      { href: "https://www.facebook.com/h1tmicro", label: "H1T Micro Facebook" },
      { href: "/projects/snippy", label: "Snippy" },
    ],
    current: true,
  },
  {
    when: "26 Oct 2026 – 23 Jan 2027",
    title: "RMIT Professional Contribute",
    detail: "Course in progress.",
    current: true,
  },
  {
    when: "06 Dec 2026 – now",
    since: "2026-12-06",
    title: "Home lab: AI agent & CI runner",
    detail:
      "Wrote my own AI agent in Go that runs the Qwen3.8-27B model on my PC, with no third-party services, reachable from my laptop. Also self-hosting GitHub Actions for Snippy.",
    current: true,
  },
  {
    when: "07 Dec 2026 – now",
    since: "2026-12-07",
    title: "KeebCraft: Tech Repair Tycoon",
    detail: "Building a mobile game, in development.",
    links: [{ href: "/projects/keebcraft-tech-repair-tycoon", label: "KeebCraft" }],
    current: true,
  },
]

export function Timeline() {
  return (
    <section id="timeline" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="mb-14 leading-[0.88]">
          <span className="file-label mb-3.5">
            04 // Timeline <span className="font-jp text-accent">年表</span>
          </span>
          <ScrollReveal className="text-[clamp(52px,6vw,96px)] font-light tracking-tighter">THE ROAD</ScrollReveal>
          <ScrollReveal delay={0.08} className="text-[clamp(52px,6vw,96px)] font-black tracking-tighter">
            SO FAR
          </ScrollReveal>
        </h2>

        <FadeInStagger className="relative border-l border-border">
          {events.map((event) => (
            <FadeInItem key={event.title + event.when} className="relative grid gap-2 pb-10 pl-8 last:pb-0 md:grid-cols-[14rem_1fr] md:gap-10">
              <span
                className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 ${event.current ? "bg-accent" : "border border-border bg-background"}`}
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                {event.when}
                {event.current && <span className="ml-2 text-accent">● current</span>}
              </span>
              <div>
                <h3 className="text-xl font-black leading-tight tracking-tight">{event.title}</h3>
                <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">{event.detail}</p>
                {event.links && (
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                    {event.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-accent hover:underline"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3" strokeWidth={2.6} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
                {event.since && <Elapsed since={event.since} />}
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  )
}
