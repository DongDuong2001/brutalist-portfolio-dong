import type React from "react"

function isSafeHref(url: string): boolean {
  const trimmed = url.trim()
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("mailto:")
  )
}

function renderInline(text: string): React.ReactNode[] {
  const tokens: React.ReactNode[] = []
  const pattern =
    /(!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*\*([^*]+)\*\*\*|\*\*([^*]+)\*\*|__([^_]+)__|~~([^~]+)~~|\*([^*]+)\*|(https?:\/\/[^\s<>()]+))/g

  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(text.slice(lastIndex, match.index))
    }

    if (match[2] !== undefined && match[3]) {
      const alt = match[2]
      const src = match[3]
      if (isSafeHref(src)) {
        tokens.push(
          <span key={`img-${key++}`} className="my-4 block">
            <img
              src={src}
              alt={alt || "Blog image"}
              loading="lazy"
              className="max-h-[520px] w-auto max-w-full border border-line-dark bg-background/40 object-contain"
            />
            {alt && <span className="mt-1.5 block font-mono text-[10px] uppercase tracking-[0.08em] text-mist">{alt}</span>}
          </span>,
        )
      }
    } else if (match[4] && match[5]) {
      const label = match[4]
      const href = match[5]
      if (isSafeHref(href)) {
        const external = href.startsWith("http")
        tokens.push(
          <a
            key={`link-${key++}`}
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="font-semibold text-accent underline underline-offset-4 transition-opacity hover:opacity-80"
          >
            {label}
          </a>,
        )
      } else {
        tokens.push(label)
      }
    } else if (match[6]) {
      tokens.push(
        <code
          key={`code-${key++}`}
          className="border border-line-dark bg-background/50 px-1.5 py-0.5 font-mono text-[0.85em] text-accent"
        >
          {match[6]}
        </code>,
      )
    } else if (match[7]) {
      tokens.push(
        <strong key={`bi-${key++}`} className="font-black italic text-[#e6edf3]">
          {match[7]}
        </strong>,
      )
    } else if (match[8] || match[9]) {
      tokens.push(
        <strong key={`bold-${key++}`} className="font-black text-[#e6edf3]">
          {match[8] ?? match[9]}
        </strong>,
      )
    } else if (match[10]) {
      tokens.push(
        <del key={`del-${key++}`} className="opacity-65">
          {match[10]}
        </del>,
      )
    } else if (match[11]) {
      tokens.push(
        <em key={`em-${key++}`} className="italic text-[#e6edf3]/90">
          {match[11]}
        </em>,
      )
    } else if (match[12]) {
      const rawUrl = match[12]
      const cleanUrl = rawUrl.replace(/[.,;:!?]+$/, "")
      const trailing = rawUrl.slice(cleanUrl.length)
      tokens.push(
        <a
          key={`autolink-${key++}`}
          href={cleanUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-semibold text-accent underline underline-offset-4 transition-opacity hover:opacity-80"
        >
          {cleanUrl}
        </a>,
      )
      if (trailing) tokens.push(trailing)
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex))
  }

  return tokens
}

function splitTableCells(row: string): string[] {
  const trimmed = row.trim().replace(/^\|/, "").replace(/\|$/, "")
  return trimmed.split("|").map((cell) => cell.trim())
}

function isTableSeparatorRow(row: string): boolean {
  const cells = splitTableCells(row)
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell))
}

function parseTableAlignments(separatorRow: string): ("left" | "center" | "right")[] {
  return splitTableCells(separatorRow).map((cell) => {
    const starts = cell.startsWith(":")
    const ends = cell.endsWith(":")
    if (starts && ends) return "center"
    if (ends) return "right"
    return "left"
  })
}

const alignClass = (align?: "left" | "center" | "right") => {
  if (align === "center") return "text-center"
  if (align === "right") return "text-right"
  return "text-left"
}

/**
 * Expands accidentally single-line collapsed GFM tables (e.g. `| A | B | | :--- | :--- | | 1 | 2 |`)
 * into standard multi-line rows so they render cleanly as tables.
 */
function preprocessMarkdown(content: string): string[] {
  const rawLines = content.replace(/\r\n/g, "\n").split("\n")
  const out: string[] = []

  for (const line of rawLines) {
    const trimmed = line.trim()
    if (trimmed.startsWith("|") && trimmed.endsWith("|") && /\|\s+\|\s*:?-{3,}/.test(trimmed)) {
      const splitRows = trimmed.split(/\|\s+\|/).map((segment, idx, arr) => {
        const prefix = idx === 0 ? "" : "|"
        const suffix = idx === arr.length - 1 ? "" : "|"
        return `${prefix}${segment}${suffix}`.trim()
      })
      out.push(...splitRows)
    } else {
      out.push(line)
    }
  }

  return out
}

function isBlockStarter(line: string, nextLine?: string): boolean {
  const trimmed = line.trim()
  if (!trimmed) return true
  if (trimmed.startsWith("```")) return true
  if (/^#{1,4}\s+/.test(trimmed)) return true
  if (trimmed.startsWith(">")) return true
  if (/^[-*+]\s+/.test(trimmed)) return true
  if (/^\d+\.\s+/.test(trimmed)) return true
  if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) return true
  if (/^!\[([^\]]*)\]\(([^)\s]+)\)$/.test(trimmed)) return true
  if (trimmed.includes("|") && nextLine && isTableSeparatorRow(nextLine)) return true
  return false
}

export function MarkdownBody({ content }: { content: string }) {
  const lines = preprocessMarkdown(content)
  const blocks: React.ReactNode[] = []
  let i = 0
  let blockKey = 0

  while (i < lines.length) {
    const line = lines[i]
    const trimmed = line.trim()

    if (!trimmed) {
      i++
      continue
    }

    // Fenced code block
    if (trimmed.startsWith("```")) {
      const lang = trimmed.slice(3).trim()
      const codeLines: string[] = []
      i++
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i])
        i++
      }
      i++ // skip closing fence
      blocks.push(
        <div key={`pre-${blockKey++}`} className="my-5 overflow-hidden border border-line-dark bg-background/70">
          {lang && (
            <div className="border-b border-line-dark px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-mist">
              {lang}
            </div>
          )}
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#e6edf3]">
            <code>{codeLines.join("\n")}</code>
          </pre>
        </div>,
      )
      continue
    }

    // GFM Table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparatorRow(lines[i + 1])) {
      const headers = splitTableCells(trimmed)
      const alignments = parseTableAlignments(lines[i + 1])
      i += 2

      const bodyRows: string[][] = []
      while (i < lines.length && lines[i].trim().includes("|") && !isTableSeparatorRow(lines[i])) {
        bodyRows.push(splitTableCells(lines[i]))
        i++
      }

      blocks.push(
        <div key={`table-${blockKey++}`} className="my-6 overflow-x-auto border border-line-dark bg-background/35">
          <table className="w-full min-w-[520px] border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-accent/70 bg-background/60">
                {headers.map((header, idx) => (
                  <th
                    key={idx}
                    className={`border-r border-line-dark px-4 py-3 font-mono text-[11px] font-black uppercase tracking-[0.08em] text-[#e6edf3] last:border-r-0 ${alignClass(alignments[idx])}`}
                  >
                    {renderInline(header)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((cells, rowIdx) => (
                <tr
                  key={rowIdx}
                  className={`border-b border-line-dark last:border-b-0 ${rowIdx % 2 === 1 ? "bg-background/25" : ""}`}
                >
                  {headers.map((_, colIdx) => (
                    <td
                      key={colIdx}
                      className={`border-r border-line-dark px-4 py-3 align-top text-xs leading-relaxed text-[#b9b9be] last:border-r-0 md:text-[13px] ${
                        colIdx === 0 ? "font-bold text-[#e6edf3]" : ""
                      } ${alignClass(alignments[colIdx])}`}
                    >
                      {renderInline(cells[colIdx] ?? "")}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      )
      continue
    }

    // Standalone image line
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/)
    if (imgMatch && isSafeHref(imgMatch[2])) {
      blocks.push(
        <figure key={`fig-${blockKey++}`} className="my-5">
          <img
            src={imgMatch[2]}
            alt={imgMatch[1] || "Blog image"}
            loading="lazy"
            className="max-h-[540px] w-auto max-w-full border border-line-dark bg-background/40 object-contain"
          />
          {imgMatch[1] && (
            <figcaption className="mt-2 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mist">
              {imgMatch[1]}
            </figcaption>
          )}
        </figure>,
      )
      i++
      continue
    }

    // Horizontal rule
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${blockKey++}`} className="my-6 border-line-dark" />)
      i++
      continue
    }

    // Headings H1 - H4
    if (trimmed.startsWith("#### ")) {
      blocks.push(
        <h4 key={`h4-${blockKey++}`} className="mt-5 text-base font-black tracking-tight text-[#e6edf3]">
          {renderInline(trimmed.slice(5))}
        </h4>,
      )
      i++
      continue
    }
    if (trimmed.startsWith("### ")) {
      blocks.push(
        <h3 key={`h3-${blockKey++}`} className="mt-6 text-lg font-black tracking-tight text-[#e6edf3]">
          {renderInline(trimmed.slice(4))}
        </h3>,
      )
      i++
      continue
    }
    if (trimmed.startsWith("## ")) {
      blocks.push(
        <h2 key={`h2-${blockKey++}`} className="mt-7 text-xl font-black tracking-tight text-[#e6edf3] md:text-2xl">
          {renderInline(trimmed.slice(3))}
        </h2>,
      )
      i++
      continue
    }
    if (trimmed.startsWith("# ")) {
      blocks.push(
        <h2 key={`h1-${blockKey++}`} className="mt-7 text-2xl font-black tracking-tight text-[#e6edf3] md:text-3xl">
          {renderInline(trimmed.slice(2))}
        </h2>,
      )
      i++
      continue
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ""))
        i++
      }
      blocks.push(
        <blockquote
          key={`quote-${blockKey++}`}
          className="my-4 border-l-2 border-accent bg-background/30 px-4 py-3 text-sm italic leading-relaxed text-[#d4d4d8]"
        >
          {renderInline(quoteLines.filter(Boolean).join(" "))}
        </blockquote>,
      )
      continue
    }

    // Task list (- [ ] / - [x])
    if (/^[-*+]\s+\[[ xX]\]\s+/.test(trimmed)) {
      const taskItems: { checked: boolean; text: string }[] = []
      while (i < lines.length && /^[-*+]\s+\[[ xX]\]\s+/.test(lines[i].trim())) {
        const current = lines[i].trim()
        const checked = /^[-*+]\s+\[[xX]\]/.test(current)
        taskItems.push({ checked, text: current.replace(/^[-*+]\s+\[[ xX]\]\s+/, "") })
        i++
      }
      blocks.push(
        <ul key={`tasks-${blockKey++}`} className="my-3 space-y-2 text-sm leading-relaxed text-[#b9b9be]">
          {taskItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className={`mt-1 inline-flex h-4 w-4 shrink-0 items-center justify-center border font-mono text-[10px] font-black ${
                  item.checked ? "border-accent bg-accent text-accent-foreground" : "border-line-dark bg-background/40"
                }`}
              >
                {item.checked ? "✓" : ""}
              </span>
              <span className={item.checked ? "line-through opacity-70" : ""}>{renderInline(item.text)}</span>
            </li>
          ))}
        </ul>,
      )
      continue
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const listItems: string[] = []
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^[-*+]\s+/, ""))
        i++
      }
      blocks.push(
        <ul key={`ul-${blockKey++}`} className="my-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#b9b9be]">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>,
      )
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const listItems: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        listItems.push(lines[i].trim().replace(/^\d+\.\s+/, ""))
        i++
      }
      blocks.push(
        <ol key={`ol-${blockKey++}`} className="my-3 list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-[#b9b9be]">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ol>,
      )
      continue
    }

    // Normal paragraph
    const paraLines: string[] = []
    while (i < lines.length && !isBlockStarter(lines[i], lines[i + 1])) {
      paraLines.push(lines[i].trim())
      i++
    }

    blocks.push(
      <p key={`p-${blockKey++}`} className="my-3 text-sm leading-relaxed text-[#b9b9be] md:text-[15px]">
        {renderInline(paraLines.join(" "))}
      </p>,
    )
  }

  return <div className="space-y-1">{blocks}</div>
}
