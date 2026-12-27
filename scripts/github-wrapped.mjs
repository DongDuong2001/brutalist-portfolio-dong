// Rebuilds data/github-wrapped.json. Counts come from what github.com shows the public.
// Languages from FULL_LANGUAGES_FROM on also cover private repos (needs `gh auth login`); only language names are saved.
// Run: node scripts/github-wrapped.mjs
import assert from "node:assert"
import { execFileSync } from "node:child_process"
import { readFileSync, writeFileSync } from "node:fs"

const USER = "DongDuong2001"
const FIRST_YEAR = 2023
const FULL_LANGUAGES_FROM = 2026
// Config files and generated mobile/GPU boilerplate, not languages worth claiming
const NOT_CLAIMED = new Set(["Dockerfile", "Makefile", "Mako", "Objective-C", "Swift", "WGSL", "PowerShell"])
const thisYear = new Date().getFullYear()
const today = new Date().toISOString().slice(0, 10)

const previous = JSON.parse(readFileSync("data/github-wrapped.json", "utf8"))

const get = async (url) => {
  const headers = { "User-Agent": "github-wrapped-script" }
  // Shared CI addresses hit the anonymous API limit; the token goes to api.github.com only
  if (process.env.REST_TOKEN && url.startsWith("https://api.github.com/")) headers.Authorization = `Bearer ${process.env.REST_TOKEN}`
  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res
}

const repos = await (await get(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100`)).json()

const gh = (query, fields = []) =>
  JSON.parse(execFileSync("gh", ["api", "graphql", "-f", `query=${query}`, ...fields], { encoding: "utf8" })).data.viewer

// Every language in the repos where I authored at least one commit that year, biggest first
function allLanguages(year) {
  const { id } = gh("{ viewer { id } }")
  const sizes = {}
  // Small pages: one query over every repo times out (HTTP 502)
  let after = null
  do {
    const { repositories } = gh(
      `query($id: ID!, $after: String) { viewer { repositories(first: 25, after: $after,
        affiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER], ownerAffiliations: [OWNER, COLLABORATOR, ORGANIZATION_MEMBER]) {
        pageInfo { hasNextPage endCursor }
        nodes { languages(first: 30) { edges { size node { name } } }
          defaultBranchRef { target { ... on Commit {
            history(first: 1, author: {id: $id}, since: "${year}-01-01T00:00:00Z", until: "${year + 1}-01-01T00:00:00Z") { totalCount } } } } } } } }`,
      ["-f", `id=${id}`, ...(after ? ["-f", `after=${after}`] : [])],
    )
    for (const repo of repositories.nodes) {
      if (!repo.defaultBranchRef?.target?.history?.totalCount) continue
      for (const { size, node } of repo.languages.edges) sizes[node.name] = (sizes[node.name] ?? 0) + size
    }
    after = repositories.pageInfo.hasNextPage ? repositories.pageInfo.endCursor : null
  } while (after)
  return Object.keys(sizes).filter((name) => !NOT_CLAIMED.has(name)).sort((a, b) => sizes[b] - sizes[a])
}

// Never shrinks: a missing or narrower token must not erase languages already recorded for that year
function languagesUsed(year) {
  const known = previous.years.find((y) => y.year === year && y.allUsed)?.languages ?? []
  let found = []
  try {
    found = allLanguages(year)
  } catch {
    console.warn(`${year}: could not read private repos, keeping the saved language list`)
  }
  return [...new Set([...found, ...known])].filter((name) => !NOT_CLAIMED.has(name))
}

const years = []
for (let year = thisYear; year >= FIRST_YEAR; year--) {
  const html = await (await get(`https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`)).text()
  const dateById = new Map([...html.matchAll(/data-date="([\d-]+)" id="([\w-]+)"/g)].map((m) => [m[2], m[1]]))
  const days = [...html.matchAll(/<tool-tip[^>]*for="([\w-]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
    .map((m) => [dateById.get(m[1]), m[2] === "No" ? 0 : Number(m[2].replaceAll(",", ""))])
    // no cut-off at today: GitHub draws days in the profile's time zone (Vietnam), already tomorrow in UTC when the run is late
    .filter(([date]) => date?.startsWith(`${year}`))
    .sort(([a], [b]) => a.localeCompare(b))

  const total = days.reduce((sum, [, n]) => sum + n, 0)
  const stated = html.match(/([\d,]+)\s+contributions?\s+in\s+\d{4}/)?.[1].replaceAll(",", "")
  assert.equal(total, Number(stated), `${year}: parsed days do not add up to GitHub's own total`)

  const months = Array(12).fill(0)
  let streak = 0
  let longestStreak = 0
  for (const [date, n] of days) {
    months[Number(date.slice(5, 7)) - 1] += n
    streak = n ? streak + 1 : 0
    longestStreak = Math.max(longestStreak, streak)
  }

  const counts = {}
  const created = repos.filter((r) => !r.fork && r.created_at.startsWith(`${year}`))
  for (const r of created) if (r.language) counts[r.language] = (counts[r.language] ?? 0) + 1
  const allUsed = year >= FULL_LANGUAGES_FROM
  const languages = allUsed
    ? languagesUsed(year)
    : Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([name]) => name)

  years.push({
    year,
    total,
    activeDays: days.filter(([, n]) => n).length,
    longestStreak,
    bestDay: Math.max(0, ...days.map(([, n]) => n)),
    months,
    newRepos: created.length,
    languages,
    allUsed,
  })
}

// Leave the file alone when nothing moved, so the scheduled run does not commit a new date every day
if (JSON.stringify(years) !== JSON.stringify(previous.years)) {
  writeFileSync("data/github-wrapped.json", JSON.stringify({ user: USER, updated: today, years }, null, 2) + "\n")
}
console.table(years.map(({ months, languages, ...y }) => ({ ...y, languages: languages.join(", ") })))
