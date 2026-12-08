// Add a new entry anywhere in this list; the page sorts by date, newest first.
export type DevlogEntry = {
  date: string // YYYY-MM-DD
  title: string
  body: string[] // one string per paragraph
  tags?: string[]
}

export const devlog: DevlogEntry[] = [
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
