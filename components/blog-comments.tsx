"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { ChevronDown, MessageSquare, Send } from "lucide-react"

import type { BlogComment } from "@/app/api/blog-comments/route"

const commentDateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
})

export function BlogComments({ slug, defaultOpen = false }: { slug: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const [comments, setComments] = useState<BlogComment[]>([])
  const [loading, setLoading] = useState(true)
  const [author, setAuthor] = useState("")
  const [message, setMessage] = useState("")
  const [website, setWebsite] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: "error" | "success"; text: string } | null>(null)

  useEffect(() => {
    let active = true

    const load = async () => {
      try {
        const res = await fetch(`/api/blog-comments?slug=${encodeURIComponent(slug)}`, { cache: "no-store" })
        if (!res.ok) return
        const data = (await res.json()) as { comments?: BlogComment[] }
        if (active && Array.isArray(data.comments)) {
          setComments(data.comments)
        }
      } catch (err) {
        console.error("Failed to fetch comments:", err)
      } finally {
        if (active) setLoading(false)
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [slug])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setFeedback(null)

    try {
      const res = await fetch("/api/blog-comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, author, message, website }),
      })

      const data = (await res.json()) as { comment?: BlogComment; error?: string }

      if (!res.ok || !data.comment) {
        setFeedback({ type: "error", text: data.error ?? "Could not post comment. Please try again." })
        return
      }

      setComments((prev) => [data.comment!, ...prev])
      setAuthor("")
      setMessage("")
      setFeedback({ type: "success", text: "Comment posted." })
    } catch (err) {
      console.error("Failed to post comment:", err)
      setFeedback({ type: "error", text: "Network error. Please try again." })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mt-6 border-t border-line-dark pt-5">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-mist transition-colors hover:text-accent"
      >
        <MessageSquare className="h-3.5 w-3.5 text-accent" strokeWidth={2.2} aria-hidden="true" />
        <span>Comments ({loading ? "…" : comments.length})</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="mt-5 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-3 border border-line-dark bg-background/35 p-4">
            {/* Honeypot field hidden from humans */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <div className="grid gap-3 sm:grid-cols-[220px_1fr]">
              <div>
                <label
                  htmlFor={`comment-author-${slug}`}
                  className="mb-1 block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-mist"
                >
                  Your Name
                </label>
                <input
                  id={`comment-author-${slug}`}
                  type="text"
                  required
                  minLength={2}
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Alex"
                  className="w-full border border-line-dark bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label
                    htmlFor={`comment-message-${slug}`}
                    className="block font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-mist"
                  >
                    Comment
                  </label>
                  <span className="font-mono text-[10px] text-mist">{message.length}/600</span>
                </div>
                <textarea
                  id={`comment-message-${slug}`}
                  required
                  minLength={2}
                  maxLength={600}
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Leave feedback, questions, or requests..."
                  className="w-full resize-none border border-line-dark bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              {feedback ? (
                <p
                  role="status"
                  className={`font-mono text-[11px] font-bold ${
                    feedback.type === "success" ? "text-emerald-400" : "text-[#ff8a99]"
                  }`}
                >
                  {feedback.text}
                </p>
              ) : (
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-mist">
                  Public comment · Be respectful
                </span>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="chamfer inline-flex min-h-9 cursor-pointer items-center gap-2 bg-accent px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-3 w-3" strokeWidth={2.5} aria-hidden="true" />
                {submitting ? "Posting..." : "Post Comment"}
              </button>
            </div>
          </form>

          {loading ? (
            <p className="font-mono text-xs text-mist">Loading comments...</p>
          ) : comments.length === 0 ? (
            <p className="font-mono text-xs text-mist">No comments yet — be the first to leave a note.</p>
          ) : (
            <ul className="space-y-3">
              {comments.map((item) => (
                <li key={item.id} className="border border-line-dark bg-background/25 px-4 py-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-black tracking-tight text-[#e6edf3]">{item.author}</span>
                    <time
                      dateTime={item.createdAt}
                      className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mist"
                    >
                      {commentDateFormat.format(new Date(item.createdAt))}
                    </time>
                  </div>
                  <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[#b9b9be]">{item.message}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
