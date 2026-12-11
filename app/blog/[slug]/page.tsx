import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, PenLine, Pin, Tag } from "lucide-react"

import { BlogComments } from "@/components/blog-comments"
import { getBlogPostBySlug } from "@/lib/blog-db"
import { MarkdownBody } from "@/lib/markdown"

export const dynamic = "force-dynamic"

type PageProps = {
  params: Promise<{ slug: string }>
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) {
    return { title: "Post Not Found | Blog" }
  }

  return {
    title: `${post.title} | Blog · Duong Phu Dong`,
    description: post.summary,
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params
  const post = await getBlogPostBySlug(slug)

  if (!post) notFound()

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[900px]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/blog"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All blog posts
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex min-h-10 items-center border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Portfolio
            </Link>
            <Link
              href="/blog/write"
              className="inline-flex min-h-10 items-center gap-1.5 border border-accent/60 bg-accent/10 px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              Write
            </Link>
          </div>
        </div>

        {/* Full Article */}
        <article className="mt-10 border border-line-dark border-t-2 border-t-accent bg-ink p-6 text-[#e6edf3] shadow-[0_18px_40px_-24px_rgba(255,31,61,0.4)] md:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className="border border-accent/60 bg-accent/15 px-2.5 py-0.5 text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                {post.category}
              </Link>
              {post.pinned && (
                <span className="inline-flex items-center gap-1 text-mist">
                  <Pin className="h-3 w-3 text-accent" aria-hidden="true" />
                  PINNED
                </span>
              )}
            </div>
            <time dateTime={post.date} className="text-mist">
              {dateFormat.format(new Date(post.date))}
            </time>
          </div>

          <h1 className="mt-5 text-3xl font-black leading-tight tracking-tight md:text-4xl">{post.title}</h1>

          {post.summary && (
            <p className="mt-4 border-l-2 border-accent pl-4 text-base font-medium leading-relaxed text-[#e6edf3]/90">
              {post.summary}
            </p>
          )}

          {post.externalUrl && (
            <div className="mt-6">
              <a
                href={post.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="chamfer inline-flex min-h-11 items-center gap-2 bg-accent px-5 font-mono text-xs font-extrabold uppercase tracking-[0.1em] text-accent-foreground transition-opacity hover:opacity-90"
              >
                {post.externalLabel ?? "Open external link"}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
              </a>
            </div>
          )}

          <div className="mt-8 border-t border-line-dark pt-6">
            <MarkdownBody content={post.bodyMarkdown} />
          </div>

          {post.tags.length > 0 && (
            <ul aria-label="Tags" className="mt-8 flex flex-wrap items-center gap-2 border-t border-line-dark pt-5">
              <Tag className="h-3.5 w-3.5 text-mist" aria-hidden="true" />
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-line-dark bg-background/30 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mist"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}

          <BlogComments slug={post.slug} defaultOpen />
        </article>
      </div>
    </main>
  )
}
