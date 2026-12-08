// Rebuilds data/github-wrapped.json from what github.com shows the public (no token, so nothing private leaks).
// Run: node scripts/github-wrapped.mjs
import assert from "node:assert"
import { writeFileSync } from "node:fs"

const USER = "DongDuong2001"
const FIRST_YEAR = 2023
const thisYear = new Date().getFullYear()
const today = new Date().toISOString().slice(0, 10)

const get = async (url) => {
  const res = await fetch(url, { headers: { "User-Agent": "github-wrapped-script" } })
  if (!res.ok) throw new Error(`${res.status} ${url}`)
  return res
}

const repos = await (await get(`https://api.github.com/users/${USER}/repos?type=owner&per_page=100`)).json()

const years = []
for (let year = thisYear; year >= FIRST_YEAR; year--) {
  const html = await (await get(`https://github.com/users/${USER}/contributions?from=${year}-01-01&to=${year}-12-31`)).text()
  const dateById = new Map([...html.matchAll(/data-date="([\d-]+)" id="([\w-]+)"/g)].map((m) => [m[2], m[1]]))
  const days = [...html.matchAll(/<tool-tip[^>]*for="([\w-]+)"[^>]*>\s*(No|[\d,]+) contribution/g)]
    .map((m) => [dateById.get(m[1]), m[2] === "No" ? 0 : Number(m[2].replaceAll(",", ""))])
    .filter(([date]) => date?.startsWith(`${year}`) && date <= today)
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
  const languages = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([name]) => name)

  years.push({
    year,
    total,
    activeDays: days.filter(([, n]) => n).length,
    longestStreak,
    bestDay: Math.max(0, ...days.map(([, n]) => n)),
    months,
    newRepos: created.length,
    languages,
  })
}

writeFileSync("data/github-wrapped.json", JSON.stringify({ user: USER, updated: today, years }, null, 2) + "\n")
console.table(years.map(({ months, languages, ...y }) => ({ ...y, languages: languages.join(", ") })))
