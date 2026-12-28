// Milestones for the /rewind page. Dates are as on the timeline; "to" is set where a stretch had an end.
export type RewindMilestone = {
  date: string // YYYY-MM-DD, start
  when: string
  title: string
  detail: string
  href?: string
}

export const REWIND_MILESTONES: RewindMilestone[] = [
  {
    date: "2026-04-07",
    when: "07 Apr – 23 May",
    title: "Technical Team Lead · Capstone A",
    detail: "First half of the graduation project, Project Luvcraft, built for industry partner Project Pluto at RMIT.",
  },
  {
    date: "2026-05-03",
    when: "03 May – 25 Oct",
    title: "Project Leader · RMIT Neo Culture Tech",
    detail: "Led the backend of NCT SatEvent, a full-stack event management app on Next.js, Express and Supabase.",
  },
  {
    date: "2026-06-15",
    when: "15 Jun",
    title: "Founded 3B Studio",
    detail: "Set up a small studio with my capstone team.",
    href: "https://3bstudio.me/",
  },
  {
    date: "2026-06-29",
    when: "29 Jun – 19 Sep",
    title: "Technical Team Lead · Capstone B",
    detail: "Second half of Project Luvcraft, showcased at the RMIT showcase.",
    href: "https://www.rmitvn-showcase.com/nightswatch10f37c09",
  },
  {
    date: "2026-10-15",
    when: "15 Oct – now",
    title: "Backend Developer · LKIOS",
    detail: "Building H1T MICRO, now past 3,000 users, and developing Snippy, a mobile video editor.",
    href: "/projects/h1t-micro",
  },
  {
    date: "2026-12-06",
    when: "06 Dec – now",
    title: "Home lab: AI agent and CI runner",
    detail: "My own AI agent in Go running a local model, plus a self-hosted GitHub Actions runner.",
  },
  {
    date: "2026-12-07",
    when: "07 Dec – now",
    title: "KeebCraft: Tech Repair Tycoon",
    detail: "A mobile game, in development.",
    href: "/projects/keebcraft-tech-repair-tycoon",
  },
  {
    date: "2026-12-11",
    when: "11 Dec – now",
    title: "Open source contributor · DreamShift",
    detail: "Merged pull requests to an open-source, self-hosted platform for background AI agents.",
    href: "https://github.com/dreamshiftdev/dreamshift/pulls?q=is%3Apr+author%3ADongDuong2001",
  },
]
