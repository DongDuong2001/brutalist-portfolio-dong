import { NextResponse } from "next/server"
import { z } from "zod"

import { addBlogCategory, getAllBlogCategories, verifyBlogAdminSecret } from "@/lib/blog-db"

export const runtime = "nodejs"

const createCategorySchema = z.object({
  name: z.string().trim().min(2, "Category must be at least 2 characters.").max(32, "Category must be at most 32 characters."),
})

function jsonNoStore(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init)
  response.headers.set("Cache-Control", "no-store")
  return response
}

export async function GET() {
  const categories = await getAllBlogCategories()
  return jsonNoStore({ categories })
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

  const parsed = createCategorySchema.safeParse(body)
  if (!parsed.success) {
    return jsonNoStore({ error: parsed.error.issues[0]?.message ?? "Invalid category name." }, { status: 400 })
  }

  try {
    const category = await addBlogCategory(parsed.data.name)
    const categories = await getAllBlogCategories()
    return jsonNoStore({ category, categories }, { status: 201 })
  } catch (error) {
    console.error("Failed to create blog category:", error)
    return jsonNoStore({ error: "Could not save category." }, { status: 500 })
  }
}
