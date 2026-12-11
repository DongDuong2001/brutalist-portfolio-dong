import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { BlogEditor } from "@/components/blog-editor"
import { getAllBlogCategories } from "@/lib/blog-db"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Write Blog Post | Duong Phu Dong",
  description: "Rich-text and Markdown studio for authoring blog posts with custom categories and image uploads.",
}

export default async function BlogWritePage() {
  const categories = await getAllBlogCategories()

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[1240px]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to blog
          </Link>

          <Link
            href="/"
            className="inline-flex min-h-10 items-center border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            Portfolio
          </Link>
        </div>

        <header className="mb-10 mt-8">
          <span className="file-label mb-3">
            {"// "}Author Studio <span className="font-jp text-accent">執筆</span>
          </span>
          <h1 className="text-[clamp(36px,6vw,72px)] font-black leading-[0.9] tracking-tighter">
            WRITE NEW POST
          </h1>
        </header>

        <BlogEditor initialCategories={categories} />
      </div>
    </main>
  )
}
