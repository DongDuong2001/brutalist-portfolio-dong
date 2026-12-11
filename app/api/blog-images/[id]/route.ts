import { NextResponse } from "next/server"

import { getBlogImage } from "@/lib/blog-db"

export const runtime = "nodejs"

type RouteContext = {
  params: Promise<{ id: string }>
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params
  if (!id || !/^[a-zA-Z0-9-]+$/.test(id)) {
    return new NextResponse("Not found", { status: 404 })
  }

  const image = await getBlogImage(id)
  if (!image) {
    return new NextResponse("Not found", { status: 404 })
  }

  const buffer = Buffer.from(image.dataBase64, "base64")

  return new NextResponse(buffer, {
    status: 200,
    headers: {
      "Content-Type": image.mimeType,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  })
}
