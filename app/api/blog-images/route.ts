import crypto from "crypto"
import { NextResponse } from "next/server"

import { saveBlogImage, verifyBlogAdminSecret } from "@/lib/blog-db"

export const runtime = "nodejs"

const MAX_BYTES = 5 * 1024 * 1024 // 5 MB
const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp", "image/gif"])

function jsonNoStore(body: unknown, init?: ResponseInit) {
  const response = NextResponse.json(body, init)
  response.headers.set("Cache-Control", "no-store")
  return response
}

export async function POST(request: Request) {
  const auth = verifyBlogAdminSecret(request.headers.get("x-admin-secret"))
  if (!auth.ok) {
    return jsonNoStore({ error: auth.error }, { status: 401 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return jsonNoStore({ error: "Expected multipart/form-data with an image file." }, { status: 400 })
  }

  const file = formData.get("file")
  if (!(file instanceof File)) {
    return jsonNoStore({ error: "Missing image file." }, { status: 400 })
  }

  if (!ALLOWED_MIME.has(file.type)) {
    return jsonNoStore({ error: "Only JPG, PNG, WEBP, and GIF images are supported." }, { status: 400 })
  }

  if (file.size === 0) {
    return jsonNoStore({ error: "Uploaded file is empty." }, { status: 400 })
  }

  if (file.size > MAX_BYTES) {
    return jsonNoStore({ error: "Image must be 5 MB or smaller." }, { status: 413 })
  }

  try {
    const arrayBuffer = await file.arrayBuffer()
    const base64 = Buffer.from(arrayBuffer).toString("base64")
    const id = crypto.randomUUID()

    await saveBlogImage({
      id,
      mimeType: file.type,
      dataBase64: base64,
      sizeBytes: file.size,
    })

    return jsonNoStore(
      {
        id,
        url: `/api/blog-images/${id}`,
        sizeBytes: file.size,
        mimeType: file.type,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Failed to upload blog image:", error)
    return jsonNoStore({ error: "Could not store image." }, { status: 500 })
  }
}
