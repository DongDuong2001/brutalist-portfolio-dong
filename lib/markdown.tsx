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
    /(!\[([^\]]*)\]\(([^)\s]+)\)|\[([^\]]+)\]\(([^)\s]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|~~([^~]+)~~|\*([^*]+)\*)/g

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
        <strong key={`bold-${key++}`} className="font-black text-[#e6edf3]">
          {match[7]}
        </strong>,
      )
    } else if (match[8]) {
      tokens.push(
        <del key={`del-${key++}`} className="opacity-65">
          {match[8]}
        </del>,
      )
    } else if (match[9]) {
      tokens.push(
        <em key={`em-${key++}`} className="italic text-[#e6edf3]/90">
          {match[9]}
        </em>,
      )
    }

    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) {
    tokens.push(text.slice(lastIndex))
  }

  return tokens
}

export function MarkdownBody({ content }: { content: string }) {
  const lines = content.replace(/\r\n/g, "\n").split("\n")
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
        <div key={`pre-${blockKey++}`} className="my-4 overflow-hidden border border-line-dark bg-background/70">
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
    if (/^(-{3,}|\*{3,})$/.test(trimmed)) {
      blocks.push(<hr key={`hr-${blockKey++}`} className="my-6 border-line-dark" />)
      i++
      continue
    }

    // Headings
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
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = []
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2))
        i++
      }
      blocks.push(
        <blockquote
          key={`quote-${blockKey++}`}
          className="my-4 border-l-2 border-accent bg-background/30 px-4 py-3 text-sm italic leading-relaxed text-[#d4d4d8]"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>,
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

    // Normal paragraph (group consecutive plain lines)
    const paraLines: string[] = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("> ") &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^!\[([^\]]*)\]\(([^)\s]+)\)$/.test(lines[i].trim())
    ) {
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
