import { ArrowUpRight } from "lucide-react"

const disciplines = [
  {
    href: "#projects",
    top: "FRONT",
    copy: "Responsive interfaces in Next.js & React — shipped products and live demos.",
  },
  {
    href: "#technical-skills",
    top: "BACK",
    copy: "APIs, databases and system design — Go, Express.js, PostgreSQL, Supabase, Docker.",
  },
]

export function Disciplines() {
  return (
    <section className="flex flex-wrap items-center justify-center gap-[clamp(32px,6vw,96px)] border-t border-[#d3d9e0] px-4 py-28 md:px-14">
      {disciplines.map(({ href, top, copy }) => (
        <a key={top} href={href} className="flex max-w-[280px] flex-col items-center gap-3.5 text-center text-foreground">
          <span className="leading-[0.9]">
            <span className="block text-[clamp(56px,6.4vw,96px)] font-light tracking-tighter">{top}</span>
            <span className="block text-[clamp(56px,6.4vw,96px)] font-black tracking-tighter">END</span>
          </span>
          <span className="text-[13px] leading-normal text-muted-foreground">{copy}</span>
          <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-accent-foreground">
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </a>
      ))}
    </section>
  )
}
