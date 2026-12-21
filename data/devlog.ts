// Add a new entry anywhere in this list; the page sorts by date, newest first.
export type DevlogEntry = {
  date: string // YYYY-MM-DD
  title: string
  body: string[] // one string per paragraph
  tags?: string[]
  links?: { label: string; href: string }[]
}

export const devlog: DevlogEntry[] = [
  {
    date: "2026-12-18",
    title: "H1T MICRO: weekly workout plans and faster Pomodoro",
    body: [
      "Weekly sample workout plans: browse sample schedules from coaches and save every session to Your Sessions with one tap.",
      "Open Pomodoro straight from the Knowledge Forest: tap the Pomodoro button at its top right, or in the Today panel, to get into a focus session faster.",
    ],
    tags: ["H1T MICRO", "Workouts", "Pomodoro"],
    links: [{ label: "H1T MICRO", href: "https://lehongkhanh.vn" }],
  },
  {
    date: "2026-12-14",
    title: "H1T MICRO: easier Admin Dashboard and streak fixes",
    body: [
      "Optimized the H1T MICRO Admin Dashboard so Mr. Khánh can reach and use it easily.",
      "Also fixing the streak errors users hit in the app. Two pull requests are waiting for review.",
    ],
    tags: ["H1T MICRO", "Admin Dashboard", "Streaks"],
  },
  {
    date: "2026-12-13",
    title: "Open source: contributing to DreamShift (formerly TaskDesk)",
    body: [
      "I've been contributing to DreamShift, formerly TaskDesk, an open-source, self-hosted platform for background AI agents.",
      "My fixes cover crashes, request handling, and Windows and Mac bugs. 28 pull requests merged so far.",
    ],
    tags: ["DreamShift", "TaskDesk", "Open source"],
    links: [
      { label: "DreamShift repo", href: "https://github.com/dreamshiftdev/dreamshift" },
      { label: "My pull requests", href: "https://github.com/dreamshiftdev/dreamshift/pulls?q=is%3Apr+author%3ADongDuong2001" },
    ],
  },
  {
    date: "2026-12-11",
    title: "H1T MICRO: Admin Dashboard optimization & Vietnam data compliance",
    body: [
      "Optimized the H1T MICRO Admin Dashboard to surface user activity streaks and engagement chains clearly for leadership.",
      "Streamlined how user data is structured and processed so everything stays lean, fast, and compliant with Vietnamese data regulations.",
    ],
    tags: ["H1T MICRO", "Admin Dashboard", "Compliance"],
  },
  {
    date: "2026-12-09",
    title: "H1T MICRO: new features and a shop link",
    body: [
      "Hào and I just finished a round of new features for H1T MICRO.",
      "Sample menus from coaches: a coach can send you a full-day menu or share it as a link. You see the complete nutrition breakdown, save it to your Sample days, and get the list of ingredients to prepare.",
      "Pomodoro focus: timed focus cycles with a Strict or Normal lock mode, focus sounds that also work offline, and 9:16 achievement images you can share.",
      "The site also now has a link to its shop.",
    ],
    tags: ["H1T MICRO", "Nutrition", "Pomodoro"],
  },
  {
    date: "2026-12-08",
    title: "Bigger local model, stable CI/CD for Snippy",
    body: [
      "Upgraded my self-hosted AI agent to the Qwen3.8-27B model, currently running with a 32k context.",
      "Snippy's CI/CD now runs reliably, and I'm moving on to building more features.",
    ],
    tags: ["Qwen3.8-27B", "Snippy", "CI/CD"],
  },
  {
    date: "2026-12-06",
    title: "Home lab: my own AI agent and CI runner",
    body: [
      "Wrote my own AI agent in Go that runs the Qwen 2.5 model on my PC, with no third-party services, reachable from my laptop.",
      "Also started self-hosting GitHub Actions for Snippy.",
    ],
    tags: ["Go", "Qwen 2.5", "CI/CD"],
  },
]
