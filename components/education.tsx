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

export function Education() {
  return (
    <section id="education" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <h2 className="mb-14 leading-[0.88]">
          <span className="file-label mb-3.5">
            05 // Education <span className="font-jp text-accent">学歴</span>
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
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">{item.year}</span>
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
                  <li key={skill} className="border border-border bg-card px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.06em]">
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
