import { Infinity, Network, Server, ShieldCheck, type LucideIcon } from "lucide-react"
import {
  siDocker,
  siExpress,
  siFastapi,
  siFlutter,
  siGithubactions,
  siGo,
  siHuggingface,
  siJsonwebtokens,
  siKotlin,
  siNextdotjs,
  siPostgresql,
  siPython,
  siQwen,
  siRust,
  siSpringboot,
  siSupabase,
  siSvelte,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons"

import { ScrollReveal } from "@/components/ui/scroll-reveal"

type Tool = { name: string; logo: SimpleIcon | LucideIcon; note?: string }

const groups: { title: string; hint: string; tools: Tool[] }[] = [
  {
    title: "Languages",
    hint: "What I write",
    tools: [
      { name: "TypeScript", logo: siTypescript },
      { name: "Go", logo: siGo },
      { name: "Python", logo: siPython },
      { name: "Rust", logo: siRust },
      { name: "Kotlin", logo: siKotlin },
    ],
  },
  {
    title: "Web & Mobile",
    hint: "What people see",
    tools: [
      { name: "Next.js", logo: siNextdotjs },
      { name: "Svelte", logo: siSvelte },
      { name: "Tailwind CSS", logo: siTailwindcss },
      { name: "Flutter", logo: siFlutter },
    ],
  },
  {
    title: "Backend & Data",
    hint: "Where it runs and stores",
    tools: [
      { name: "FastAPI", logo: siFastapi },
      { name: "Express.js", logo: siExpress },
      { name: "Spring Boot", logo: siSpringboot },
      { name: "PostgreSQL", logo: siPostgresql },
      { name: "Supabase", logo: siSupabase },
    ],
  },
  {
    title: "DevOps & Security",
    hint: "How it ships and stays safe",
    tools: [
      { name: "Docker", logo: siDocker },
      { name: "GitHub Actions", logo: siGithubactions },
      { name: "Self-hosted runners", logo: Server },
      { name: "Vercel", logo: siVercel },
      { name: "OAuth & JWT", logo: siJsonwebtokens },
      { name: "DevOps", logo: Infinity, note: "learning" },
      { name: "Security", logo: ShieldCheck, note: "learning" },
    ],
  },
  {
    title: "AI & Architecture",
    hint: "Side projects and design",
    tools: [
      { name: "Self-hosted AI agent", logo: siQwen, note: "side project" },
      { name: "Gemma / HF", logo: siHuggingface, note: "side projects" },
      { name: "C4 Modeling", logo: Network },
    ],
  },
]

// Brand colour, except marks too dark to read on the black background
function brandColor(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16))
  return 0.299 * r + 0.587 * g + 0.114 * b < 90 ? "#f2f2f2" : `#${hex}`
}

function Logo({ logo }: { logo: Tool["logo"] }) {
  if ("path" in logo) {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill={brandColor(logo.hex)} aria-hidden="true">
        <path d={logo.path} />
      </svg>
    )
  }
  const Icon = logo
  return <Icon className="h-6 w-6 shrink-0 text-accent" aria-hidden="true" />
}

export function Skills() {
  return (
    <section id="technical-skills" className="scroll-mt-16 px-4 pb-24 pt-36 md:px-14">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-8">
        <h2 className="leading-[0.88]">
          <span className="file-label mb-3.5">
            03 // Stack <span className="font-jp text-accent">技術</span>
          </span>
          <ScrollReveal className="text-[clamp(52px,6vw,96px)] font-black tracking-tighter">
            <span className="glitch inline-block">STACK</span>
          </ScrollReveal>
          <ScrollReveal delay={0.08} className="text-[clamp(52px,6vw,96px)] font-light tracking-tighter">
            &amp; TOOLS
          </ScrollReveal>
        </h2>
        <p className="max-w-[340px] text-sm leading-relaxed text-muted-foreground">
          Technologies I use across shipped products, hackathons and side projects — chosen for reliability first.
        </p>
      </div>

      <div className="mx-auto mt-16 max-w-[1240px] border-t-2 border-t-accent">
        {groups.map((group) => (
          <div key={group.title} className="grid gap-4 border-b border-border py-7 md:grid-cols-[15rem_1fr] md:gap-10">
            <div>
              <h3 className="text-xl font-black tracking-tight">{group.title}</h3>
              <p className="mt-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{group.hint}</p>
            </div>
            <ul className="flex flex-wrap gap-3">
              {group.tools.map((tool) => (
                <li key={tool.name} className="flex min-h-14 items-center gap-3 border border-border bg-card px-4 transition-colors hover:border-accent hover:bg-[#1a0a0d]">
                  <Logo logo={tool.logo} />
                  <span className="flex flex-col">
                    <span className="text-base font-extrabold leading-tight tracking-tight">{tool.name}</span>
                    {tool.note && (
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">{tool.note}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
