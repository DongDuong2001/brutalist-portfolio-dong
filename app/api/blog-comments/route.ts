import { NextResponse } from "next/server"
import { neon } from "@neondatabase/serverless"
import { z } from "zod"

import { getBlogPostBySlug } from "@/lib/blog-db"

export const runtime = "nodejs"

export type BlogComment = {
  id: number
  slug: string
  author: string
  message: string
  createdAt: string
}

const createCommentSchema = z.object({
  slug: z.string().trim().min(1).max(120),
  author: z.string().trim().min(2, "Name must be at least 2 characters.").max(40, "Name must be at most 40 characters."),
  message: z
    .string()
    .trim()
    .min(2, "Comment must be at least 2 characters.")
    .max(600, "Comment must be at most 600 characters."),
  website: z.string().optional(), // honeypot
})

type MemoryStore = {
  nextId: number
  bySlug: Map<string, BlogComment[]>
  rateLimit: Map<string, number[]>
}

const globalForBlogComments = globalThis as typeof globalThis & {
  __blogCommentStore?: MemoryStore
  __blogCommentsTableReady?: Promise<void>
}

const databaseUrl = process.env.DATABASE_URL
const sql = databaseUrl ? neon(databaseUrl) : null

function getMemoryStore(): MemoryStore {
  if (!globalForBlogComments.__blogCommentStore) {
    globalForBlogComments.__blogCommentStore = {
      nextId: 1,
      bySlug: new Map(),
      rateLimit: new Map(),
    }
  }
  return globalForBlogComments.__blogCommentStore
}

async function ensureCommentsTable() {
  if (!sql) return

  if (!globalForBlogComments.__blogCommentsTableReady) {
    globalForBlogComments.__blogCommentsTableReady = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS blog_comments (
          id SERIAL PRIMARY KEY,
          slug TEXT NOT NULL,
          author TEXT NOT NULL,
          message TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await sql`
        CREATE INDEX IF NOT EXISTS idx_blog_comments_slug_created
        ON blog_comments (slug, created_at DESC)
      `
    })()
  }

  await globalForBlogComments.__blogCommentsTableReady
}

function isRateLimited(ip: string): boolean {
  const store = getMemoryStore()
  const now = Date.now()
  const windowMs = 10 * 60 * 1000 // 10 minutes
  const maxRequests = 5
  const recent = (store.rateLimit.get(ip) ?? []).filter((ts) => now - ts < windowMs)

  if (recent.length >= maxRequests) {
    store.rateLimit.set(ip, recent)
    return true
  }

  recent.push(now)
  store.rateLimit.set(ip, recent)
  return false
}

function jsonNoStore(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init)
  response.headers.set("Cache-Control", "no-store")
  return response
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const slug = searchParams.get("slug")?.trim()

  if (!slug) {
    return jsonNoStore({ error: "Invalid or missing blog post slug." }, { status: 400 })
  }

  const post = await getBlogPostBySlug(slug)
  if (!post) {
    return jsonNoStore({ error: "Blog post not found." }, { status: 404 })
  }

  if (sql) {
    try {
      await ensureCommentsTable()
      const rows = await sql`
        SELECT id, slug, author, message, created_at
        FROM blog_comments
        WHERE slug = ${slug}
        ORDER BY created_at DESC
        LIMIT 100
      `
      const comments: BlogComment[] = rows.map((row) => ({
        id: Number((row as { id: number | string }).id),
        slug: String((row as { slug: string }).slug),
        author: String((row as { author: string }).author),
        message: String((row as { message: string }).message),
        createdAt: new Date(String((row as { created_at: string | Date }).created_at)).toISOString(),
      }))
      return jsonNoStore({ comments })
    } catch (error) {
      console.error("Error fetching blog comments:", error)
      return jsonNoStore({ error: "Could not load comments right now." }, { status: 500 })
    }
  }

  const store = getMemoryStore()
  return jsonNoStore({ comments: store.bySlug.get(slug) ?? [] })
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")
  const ip = forwardedFor?.split(",")[0]?.trim() || "local"

  if (isRateLimited(ip)) {
    return jsonNoStore({ error: "Too many comments recently. Please wait a few minutes." }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonNoStore({ error: "Invalid JSON payload." }, { status: 400 })
  }

  const parsed = createCommentSchema.safeParse(body)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Invalid comment fields."
    return jsonNoStore({ error: firstIssue }, { status: 400 })
  }

  const { slug, author, message, website } = parsed.data

  if (website && website.trim().length > 0) {
    return jsonNoStore({ error: "Rejected." }, { status: 400 })
  }

  const post = await getBlogPostBySlug(slug)
  if (!post) {
    return jsonNoStore({ error: "Blog post not found." }, { status: 404 })
  }

  if (sql) {
    try {
      await ensureCommentsTable()
      const rows = await sql`
        INSERT INTO blog_comments (slug, author, message)
        VALUES (${slug}, ${author}, ${message})
        RETURNING id, slug, author, message, created_at
      `
      const row = rows[0] as { id: number | string; slug: string; author: string; message: string; created_at: string | Date }
      const comment: BlogComment = {
        id: Number(row.id),
        slug: String(row.slug),
        author: String(row.author),
        message: String(row.message),
        createdAt: new Date(String(row.created_at)).toISOString(),
      }
      return jsonNoStore({ comment }, { status: 201 })
    } catch (error) {
      console.error("Error saving blog comment:", error)
      return jsonNoStore({ error: "Could not save your comment right now." }, { status: 500 })
    }
  }

  const store = getMemoryStore()
  const comment: BlogComment = {
    id: store.nextId++,
    slug,
    author,
    message,
    createdAt: new Date().toISOString(),
  }
  const existing = store.bySlug.get(slug) ?? []
  store.bySlug.set(slug, [comment, ...existing].slice(0, 100))

  return jsonNoStore({ comment }, { status: 201 })
}
