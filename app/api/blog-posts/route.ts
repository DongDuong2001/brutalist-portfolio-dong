import { NextResponse } from "next/server"
import { z } from "zod"

import {
  deleteBlogPost,
  getAllBlogPosts,
  normalizeCategory,
  slugifyBlogTitle,
  upsertBlogPost,
  verifyBlogAdminSecret,
} from "@/lib/blog-db"

export const runtime = "nodejs"

const createPostSchema = z.object({
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(180),
  slug: z.string().trim().max(100).optional(),
  summary: z.string().trim().max(320).optional(),
  bodyMarkdown: z.string().trim().min(10, "Body must be at least 10 characters.").max(50000),
  category: z.string().trim().min(1, "Category is required.").max(32),
  tags: z.array(z.string().trim().min(1).max(32)).max(12).optional(),
  externalUrl: z.string().trim().url("External URL must be a valid URL.").or(z.literal("")).optional(),
  externalLabel: z.string().trim().max(80).optional(),
  pinned: z.boolean().optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
})

function jsonNoStore(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init)
  response.headers.set("Cache-Control", "no-store")
  return response
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const category = searchParams.get("category") ?? undefined
  const posts = await getAllBlogPosts(category)
  return jsonNoStore({ posts })
}

export async function POST(request: Request) {
  const auth = verifyBlogAdminSecret(request.headers.get("x-admin-secret"))
  if (!auth.ok) {
    return jsonNoStore({ error: auth.error }, { status: 401 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonNoStore({ error: "Invalid JSON payload." }, { status: 400 })
  }

  const parsed = createPostSchema.safeParse(body)
  if (!parsed.success) {
    return jsonNoStore({ error: parsed.error.issues[0]?.message ?? "Invalid post fields." }, { status: 400 })
  }

  const data = parsed.data
  const slug = slugifyBlogTitle(data.slug && data.slug.length > 0 ? data.slug : data.title)
  if (!slug || slug.length < 2) {
    return jsonNoStore({ error: "Could not derive a valid slug from the title." }, { status: 400 })
  }

  const today = new Date().toISOString().slice(0, 10)
  const plainSummary =
    data.summary && data.summary.length > 0
      ? data.summary
      : data.bodyMarkdown
          .replace(/!\[[^\]]*\]\([^)]+\)/g, "")
          .replace(/[#>*_`~-]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 180)

  try {
    const post = await upsertBlogPost({
      slug,
      title: data.title,
      summary: plainSummary,
      bodyMarkdown: data.bodyMarkdown,
      category: normalizeCategory(data.category),
      tags: data.tags ?? [],
      externalUrl: data.externalUrl && data.externalUrl.length > 0 ? data.externalUrl : undefined,
      externalLabel: data.externalLabel && data.externalLabel.length > 0 ? data.externalLabel : undefined,
      pinned: Boolean(data.pinned),
      date: data.date ?? today,
    })

    return jsonNoStore({ post }, { status: 201 })
  } catch (error) {
    console.error("Failed to publish blog post:", error)
    return jsonNoStore({ error: "Could not save blog post." }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  const auth = verifyBlogAdminSecret(request.headers.get("x-admin-secret"))
  if (!auth.ok) {
    return jsonNoStore({ error: auth.error }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const slug = searchParams.get("slug")?.trim()
  if (!slug) {
    return jsonNoStore({ error: "Missing slug parameter." }, { status: 400 })
  }

  const deleted = await deleteBlogPost(slug)
  if (!deleted) {
    return jsonNoStore({ error: "Post not found or is a static seed post." }, { status: 404 })
  }

  return jsonNoStore({ deleted: true, slug })
}
