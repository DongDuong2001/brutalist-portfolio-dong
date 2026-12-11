"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Bold,
  Code,
  Columns2,
  Eye,
  FileCode,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link2,
  List,
  Lock,
  Plus,
  Quote,
  Send,
  Strikethrough,
  Table2,
  Upload,
} from "lucide-react"

import { MarkdownBody } from "@/lib/markdown"

const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB
const ADMIN_SECRET_KEY = "portfolio-blog-admin-secret"

function clientSlugify(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 96)
}

type ViewMode = "split" | "write" | "preview"

export function BlogEditor({ initialCategories }: { initialCategories: string[] }) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [adminSecret, setAdminSecret] = useState("")
  const [title, setTitle] = useState("")
  const [slug, setSlug] = useState("")
  const [slugTouched, setSlugTouched] = useState(false)
  const [summary, setSummary] = useState("")
  const [bodyMarkdown, setBodyMarkdown] = useState(
    "## Overview\n\nWrite in **Markdown** or use the rich-text toolbar above. You can also **drag & drop / paste** images (up to 5 MB) directly into this editor.\n",
  )

  const [categories, setCategories] = useState<string[]>(initialCategories)
  const [category, setCategory] = useState<string>(initialCategories[0] ?? "NOTE")
  const [newCategory, setNewCategory] = useState("")
  const [creatingCategory, setCreatingCategory] = useState(false)

  const [tagsInput, setTagsInput] = useState("")
  const [externalUrl, setExternalUrl] = useState("")
  const [externalLabel, setExternalLabel] = useState("")
  const [pinned, setPinned] = useState(false)

  const [viewMode, setViewMode] = useState<ViewMode>("split")
  const [uploadingImage, setUploadingImage] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [status, setStatus] = useState<{ type: "error" | "success"; text: string; publishedSlug?: string } | null>(null)

  useEffect(() => {
    const saved = window.sessionStorage.getItem(ADMIN_SECRET_KEY)
    if (saved) setAdminSecret(saved)
  }, [])

  const handleSecretChange = (value: string) => {
    setAdminSecret(value)
    window.sessionStorage.setItem(ADMIN_SECRET_KEY, value)
  }

  const handleTitleChange = (value: string) => {
    setTitle(value)
    if (!slugTouched) {
      setSlug(clientSlugify(value))
    }
  }

  const insertAtCursor = (before: string, after = "", placeholder = "") => {
    const el = textareaRef.current
    if (!el) {
      setBodyMarkdown((prev) => `${prev}${before}${placeholder}${after}`)
      return
    }

    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = bodyMarkdown.slice(start, end) || placeholder
    const next = bodyMarkdown.slice(0, start) + before + selected + after + bodyMarkdown.slice(end)
    setBodyMarkdown(next)

    requestAnimationFrame(() => {
      el.focus()
      const cursorStart = start + before.length
      el.setSelectionRange(cursorStart, cursorStart + selected.length)
    })
  }

  const uploadImageFile = async (file: File) => {
    if (!["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type)) {
      setStatus({ type: "error", text: "Only JPG, PNG, WEBP, and GIF images are supported." })
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setStatus({ type: "error", text: "Image exceeds 5 MB limit. Please compress or resize it first." })
      return
    }

    setUploadingImage(true)
    setStatus(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const res = await fetch("/api/blog-images", {
        method: "POST",
        headers: adminSecret ? { "x-admin-secret": adminSecret } : undefined,
        body: formData,
      })

      const data = (await res.json()) as { url?: string; error?: string }
      if (!res.ok || !data.url) {
        setStatus({ type: "error", text: data.error ?? "Failed to upload image." })
        return
      }

      const caption = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ")
      insertAtCursor(`\n![${caption}](${data.url})\n`)
      setStatus({ type: "success", text: `Uploaded ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB).` })
    } catch (err) {
      console.error("Image upload failed:", err)
      setStatus({ type: "error", text: "Network error while uploading image." })
    } finally {
      setUploadingImage(false)
      if (fileInputRef.current) fileInputRef.current.value = ""
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) void uploadImageFile(file)
  }

  const handleDrop = (e: React.DragEvent<HTMLTextAreaElement>) => {
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith("image/")) {
      e.preventDefault()
      void uploadImageFile(file)
    }
  }

  const handlePaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = Array.from(e.clipboardData.items)
    const imageItem = items.find((item) => item.type.startsWith("image/"))
    if (imageItem) {
      const file = imageItem.getAsFile()
      if (file) {
        e.preventDefault()
        void uploadImageFile(file)
      }
    }
  }

  const handleCreateCategory = async () => {
    const trimmed = newCategory.trim()
    if (trimmed.length < 2) return

    setCreatingCategory(true)
    setStatus(null)
    try {
      const res = await fetch("/api/blog-categories", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(adminSecret ? { "x-admin-secret": adminSecret } : {}),
        },
        body: JSON.stringify({ name: trimmed }),
      })
      const data = (await res.json()) as { category?: string; categories?: string[]; error?: string }
      if (!res.ok || !data.category) {
        setStatus({ type: "error", text: data.error ?? "Could not create category." })
        return
      }
      if (data.categories) setCategories(data.categories)
      setCategory(data.category)
      setNewCategory("")
      setStatus({ type: "success", text: `Category "${data.category}" created.` })
    } catch (err) {
      console.error("Category creation failed:", err)
      setStatus({ type: "error", text: "Network error creating category." })
    } finally {
      setCreatingCategory(false)
    }
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault()
    setPublishing(true)
    setStatus(null)

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean)

    try {
      const res = await fetch("/api/blog-posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(adminSecret ? { "x-admin-secret": adminSecret } : {}),
        },
        body: JSON.stringify({
          title,
          slug: slug || undefined,
          summary: summary || undefined,
          bodyMarkdown,
          category,
          tags,
          externalUrl: externalUrl || "",
          externalLabel: externalLabel || undefined,
          pinned,
        }),
      })

      const data = (await res.json()) as { post?: { slug: string; title: string }; error?: string }
      if (!res.ok || !data.post) {
        setStatus({ type: "error", text: data.error ?? "Could not publish post." })
        return
      }

      setStatus({
        type: "success",
        text: `Published "${data.post.title}"!`,
        publishedSlug: data.post.slug,
      })
    } catch (err) {
      console.error("Publish failed:", err)
      setStatus({ type: "error", text: "Network error while publishing post." })
    } finally {
      setPublishing(false)
    }
  }

  const toolbarButtons = [
    { label: "Heading 2", icon: Heading2, action: () => insertAtCursor("\n## ", "", "Section Heading") },
    { label: "Heading 3", icon: Heading3, action: () => insertAtCursor("\n### ", "", "Subheading") },
    { label: "Bold", icon: Bold, action: () => insertAtCursor("**", "**", "bold text") },
    { label: "Italic", icon: Italic, action: () => insertAtCursor("*", "*", "italic text") },
    { label: "Strikethrough", icon: Strikethrough, action: () => insertAtCursor("~~", "~~", "strikethrough") },
    { label: "Quote", icon: Quote, action: () => insertAtCursor("\n> ", "", "Quoted note") },
    { label: "Bullet List", icon: List, action: () => insertAtCursor("\n- ", "", "List item") },
    { label: "Inline Code", icon: Code, action: () => insertAtCursor("`", "`", "code") },
    { label: "Code Block", icon: FileCode, action: () => insertAtCursor("\n```ts\n", "\n```\n", "// code") },
    {
      label: "Table",
      icon: Table2,
      action: () =>
        insertAtCursor(
          "\n| Column A | Column B | Column C |\n| :--- | :--- | :--- |\n| Value 1 | Value 2 | Value 3 |\n",
          "",
          "",
        ),
    },
    { label: "Link", icon: Link2, action: () => insertAtCursor("[", "](https://example.com)", "link text") },
  ]

  return (
    <form onSubmit={handlePublish} className="space-y-6">
      {/* Author passphrase bar */}
      <div className="flex flex-col gap-3 border border-line-dark border-l-2 border-l-accent bg-ink p-4 text-[#e6edf3] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Lock className="h-4 w-4 text-accent shrink-0" aria-hidden="true" />
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              Author Authentication
            </p>
            <p className="text-xs text-mist">
              Enter <code className="text-[#e6edf3]">BLOG_ADMIN_SECRET</code> to publish posts, create categories &amp; upload images.
            </p>
          </div>
        </div>
        <input
          type="password"
          value={adminSecret}
          onChange={(e) => handleSecretChange(e.target.value)}
          placeholder="Admin passphrase..."
          aria-label="Admin passphrase"
          className="w-full border border-line-dark bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none sm:w-64"
        />
      </div>

      {/* Title & Slug */}
      <div className="grid gap-4 border border-line-dark bg-ink p-5 text-[#e6edf3] md:grid-cols-[1.4fr_1fr]">
        <div>
          <label
            htmlFor="post-title"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            Post Title *
          </label>
          <input
            id="post-title"
            type="text"
            required
            minLength={3}
            maxLength={180}
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="e.g. Behind the Scenes: Modeling 8 Endurance Hypercars"
            className="w-full border border-line-dark bg-background px-3.5 py-2.5 text-base font-bold text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="post-slug"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            Custom Slug (URL)
          </label>
          <div className="flex items-center border border-line-dark bg-background focus-within:border-accent">
            <span className="border-r border-line-dark px-2.5 py-2.5 font-mono text-xs text-muted-foreground">/blog/</span>
            <input
              id="post-slug"
              type="text"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true)
                setSlug(clientSlugify(e.target.value))
              }}
              placeholder="auto-generated-slug"
              className="w-full bg-transparent px-2.5 py-2.5 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>
        </div>

        {/* Category selector + Create custom category */}
        <div>
          <label
            htmlFor="post-category"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            Category *
          </label>
          <div className="flex flex-wrap gap-2">
            <select
              id="post-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="min-w-[160px] flex-1 border border-line-dark bg-background px-3 py-2 font-mono text-xs font-bold uppercase text-foreground focus:border-accent focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="flex flex-1 items-center gap-1.5 min-w-[200px]">
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="New category..."
                aria-label="New category name"
                className="w-full border border-line-dark bg-background px-3 py-2 font-mono text-xs uppercase text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                disabled={creatingCategory || newCategory.trim().length < 2}
                onClick={handleCreateCategory}
                className="inline-flex min-h-[34px] shrink-0 cursor-pointer items-center gap-1 border border-accent/60 bg-accent/15 px-3 font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                Add
              </button>
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="post-tags"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            Tags (comma separated)
          </label>
          <input
            id="post-tags"
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="itch.io, 3D Assets, Devlog"
            className="w-full border border-line-dark bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor="post-summary"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            Short Summary (optional — auto-extracted if left blank)
          </label>
          <input
            id="post-summary"
            type="text"
            maxLength={320}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="A crisp 1-2 sentence overview shown on /blog cards..."
            className="w-full border border-line-dark bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="post-external-url"
            className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
          >
            External Link URL (optional)
          </label>
          <input
            id="post-external-url"
            type="url"
            value={externalUrl}
            onChange={(e) => setExternalUrl(e.target.value)}
            placeholder="https://itch.io/..."
            className="w-full border border-line-dark bg-background px-3 py-2 font-mono text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label
              htmlFor="post-external-label"
              className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-mist"
            >
              External Button Label
            </label>
            <input
              id="post-external-label"
              type="text"
              value={externalLabel}
              onChange={(e) => setExternalLabel(e.target.value)}
              placeholder="View on itch.io"
              className="w-full border border-line-dark bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none"
            />
          </div>

          <label className="inline-flex min-h-[34px] cursor-pointer items-center gap-2 border border-line-dark bg-background px-3 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-foreground">
            <input
              type="checkbox"
              checked={pinned}
              onChange={(e) => setPinned(e.target.checked)}
              className="accent-[var(--accent)]"
            />
            Pin
          </label>
        </div>
      </div>

      {/* Rich-Text Toolbar + Split Markdown / Live Preview Editor */}
      <div className="border border-line-dark border-t-2 border-t-accent bg-ink text-[#e6edf3]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-dark bg-background/30 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1">
            {toolbarButtons.map(({ label, icon: Icon, action }) => (
              <button
                key={label}
                type="button"
                title={label}
                aria-label={label}
                onClick={action}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-transparent text-mist transition-colors hover:border-line-dark hover:bg-background/60 hover:text-accent"
              >
                <Icon className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            ))}

            <span aria-hidden="true" className="mx-1 h-5 w-px bg-line-dark" />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingImage}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 border border-accent/50 bg-accent/10 px-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
            >
              {uploadingImage ? (
                <Upload className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
              ) : (
                <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {uploadingImage ? "Uploading..." : "Upload Image (≤5MB)"}
            </button>
          </div>

          {/* View mode toggle */}
          <div className="inline-flex border border-line-dark bg-background/50 p-0.5 font-mono text-[10px] font-bold uppercase">
            <button
              type="button"
              onClick={() => setViewMode("write")}
              className={`cursor-pointer px-2.5 py-1 transition-colors ${
                viewMode === "write" ? "bg-accent text-accent-foreground" : "text-mist hover:text-[#e6edf3]"
              }`}
            >
              Markdown
            </button>
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 transition-colors ${
                viewMode === "split" ? "bg-accent text-accent-foreground" : "text-mist hover:text-[#e6edf3]"
              }`}
            >
              <Columns2 className="h-3 w-3" aria-hidden="true" />
              Split
            </button>
            <button
              type="button"
              onClick={() => setViewMode("preview")}
              className={`inline-flex cursor-pointer items-center gap-1 px-2.5 py-1 transition-colors ${
                viewMode === "preview" ? "bg-accent text-accent-foreground" : "text-mist hover:text-[#e6edf3]"
              }`}
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
              Preview
            </button>
          </div>
        </div>

        {/* Editor & Live Rich Preview */}
        <div className={`grid min-h-[420px] ${viewMode === "split" ? "lg:grid-cols-2" : "grid-cols-1"}`}>
          {viewMode !== "preview" && (
            <div className={`flex flex-col ${viewMode === "split" ? "border-b border-line-dark lg:border-b-0 lg:border-r" : ""}`}>
              <div className="border-b border-line-dark px-4 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-mist">
                Markdown Source · Drag &amp; drop or paste images (≤ 5MB)
              </div>
              <textarea
                ref={textareaRef}
                required
                minLength={10}
                value={bodyMarkdown}
                onChange={(e) => setBodyMarkdown(e.target.value)}
                onDrop={handleDrop}
                onPaste={handlePaste}
                placeholder="Write your post in Markdown..."
                className="min-h-[380px] w-full flex-1 resize-y bg-transparent p-4 font-mono text-xs leading-relaxed text-[#e6edf3] placeholder:text-mist/60 focus:outline-none"
              />
            </div>
          )}

          {viewMode !== "write" && (
            <div className="flex flex-col bg-background/15">
              <div className="border-b border-line-dark px-4 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-accent">
                Rich-Text Live Preview
              </div>
              <div className="flex-1 overflow-y-auto p-5">
                {title && <h2 className="mb-4 text-2xl font-black tracking-tight text-[#e6edf3]">{title}</h2>}
                <MarkdownBody content={bodyMarkdown} />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Feedback & Publish */}
      <div className="flex flex-wrap items-center justify-between gap-4 border border-line-dark bg-ink p-4 text-[#e6edf3]">
        <div className="text-xs">
          {status ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className={`font-mono font-bold ${status.type === "success" ? "text-emerald-400" : "text-[#ff8a99]"}`}>
                {status.text}
              </span>
              {status.publishedSlug && (
                <Link
                  href={`/blog/${status.publishedSlug}`}
                  className="inline-flex items-center gap-1 font-mono font-bold uppercase text-accent hover:underline"
                >
                  Open /blog/{status.publishedSlug}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </div>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-mist">
              Images up to 5 MB · Saved to Neon PostgreSQL
            </span>
          )}
        </div>

        <button
          type="submit"
          disabled={publishing || uploadingImage}
          className="chamfer inline-flex min-h-11 cursor-pointer items-center gap-2 bg-accent px-6 font-mono text-xs font-extrabold uppercase tracking-[0.12em] text-accent-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          {publishing ? "Publishing..." : "Publish Post"}
        </button>
      </div>
    </form>
  )
}
