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
    date: "2026-12-26",
    title: "Snippy: the server is ready for production",
    body: [
      "Snippy, my outcome-first mobile video editor, now has a production-ready server: it runs on several servers behind HTTPS, shares limits and post caps between them, finishes posts under way before it stops, and checks its database in the health check.",
      "Earlier this week: real numbers and comments from Facebook and Instagram, push notifications for posts that need the owner, and the assistant's runs are gated by session, quota and cost.",
    ],
    tags: ["Snippy", "Backend", "Production"],
  },
  {
    date: "2026-12-25",
    title: "3BCAD v1.5.0: variable fillets and fillet profiles",
    body: [
      "Fillets can now follow curved edges and rims, with a choice of profile and radii set by angle.",
      "Plain fillets and chamfers no longer leave gaps in the mesh. There is also a sample enclosure project that goes from sketch to print file.",
    ],
    tags: ["3BCAD", "Rust", "CAD", "Open source"],
    links: [{ label: "3BCAD on GitHub", href: "https://github.com/Three-Bugs-Studio/3bcad" }],
  },
  {
    date: "2026-12-25",
    title: "Three Bugs Workspace: paid plans, client approvals and a new look",
    body: [
      "Studios can now pay for plans with Paddle: a billing page built around plans, a payment page, prices on the homepage and a refunds page.",
      "Clients can approve tasks, the dashboard shows waiting tasks, progress and first steps, and the login, register and homepage are redesigned. Also fixed unsaved text, sessions, uploads and the legal pages. The studio site has a Workspace card too.",
    ],
    tags: ["Three Bugs Studio", "Workspace", "Open source"],
    links: [{ label: "Workspace on GitHub", href: "https://github.com/Three-Bugs-Studio/threebugsworkspace" }],
  },
  {
    date: "2026-12-25",
    title: "H1T MICRO 0.36: course codes and workout weights",
    body: [
      "Coaches can see a course code again and change its end day, and a new code now lasts through its whole last day.",
      "Workouts show the weights from past sessions and start each exercise with its newest weights. Sign-in now uses Cloudflare Turnstile for the captcha, and the forgot-password and magic-link resend flows send their captcha token correctly.",
    ],
    tags: ["H1T MICRO", "Courses", "Workouts", "Auth"],
    links: [{ label: "H1T MICRO", href: "https://lehongkhanh.vn" }],
  },
  {
    date: "2026-12-24",
    title: "KeebCraft: economy, cartoon style and a main menu",
    body: [
      "KeebCraft, my keyboard repair tycoon mobile game, got long-term pacing, shop ranks, a customer queue and prestige, then a cartoon style, a store screen, a main menu and sound settings.",
      "It also never overwrites a save it cannot open now, and keeps your gems when you start a new game.",
    ],
    tags: ["KeebCraft", "Game"],
  },
  {
    date: "2026-12-24",
    title: "Portfolio: more certificates and real logos",
    body: [
      "The certificates section now lists 8 certificates, including three from Claude Academy and IBM's Introduction to AI, with their real Anthropic and IBM logos.",
      "The Sponsor cards use the real GitHub Sponsors, Buy Me a Coffee, Ko-fi, PayPal and Patreon logos, and I removed the Fun Facts section.",
    ],
    tags: ["Portfolio", "Certificates"],
  },
  {
    date: "2026-12-22",
    title: "DreamShift: 35 merged pull requests",
    body: [
      "My DreamShift count is now 35 merged pull requests, up from 28.",
      "Recent fixes: Bots keep their open cards, Undo after Back to Bots brings the done card back, a pasted OAuth client secret is trimmed, a failed Stop on Android shows its error, and the provider wizard keeps showing the error on Back.",
    ],
    tags: ["DreamShift", "Open source"],
    links: [{ label: "My pull requests", href: "https://github.com/dreamshiftdev/dreamshift/pulls?q=is%3Apr+author%3ADongDuong2001" }],
  },
  {
    date: "2026-12-21",
    title: "3BCAD v1.4.0: macros, stress analysis and path tracing",
    body: [
      "Macros run Rhai scripts that build parts through the feature history. Stress analysis solves linear static stress on a voxel mesh and plots the Von Mises stress.",
      "Path tracing adds realistic renders of your parts.",
    ],
    tags: ["3BCAD", "Rust", "CAD", "Open source"],
    links: [{ label: "3BCAD releases", href: "https://github.com/Three-Bugs-Studio/3bcad/releases" }],
  },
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
