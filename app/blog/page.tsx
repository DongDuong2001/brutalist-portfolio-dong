import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, PenLine, Pin, Store, Tag } from "lucide-react"

import { getAllBlogCategories, getAllBlogPosts, normalizeCategory } from "@/lib/blog-db"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
  title: "Blog | Duong Phu Dong",
  description: "Articles, 3D asset releases, sales, and community notes from Duong Phu Dong.",
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

type PageProps = {
  searchParams: Promise<{ category?: string }>
}

export default async function BlogPage({ searchParams }: PageProps) {
  const { category } = await searchParams
  const activeCategory = category ? normalizeCategory(category) : "ALL"

  const [allPosts, categories] = await Promise.all([getAllBlogPosts(), getAllBlogCategories()])

  const posts =
    activeCategory === "ALL"
      ? allPosts
      : allPosts.filter((post) => normalizeCategory(post.category) === activeCategory)

  const countByCategory = new Map<string, number>()
  for (const post of allPosts) {
    const key = normalizeCategory(post.category)
    countByCategory.set(key, (countByCategory.get(key) ?? 0) + 1)
  }

  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[1040px]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/store"
              className="inline-flex min-h-10 items-center gap-1.5 border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              <Store className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              3D Store
            </Link>
            <Link
              href="/devlog"
              className="inline-flex min-h-10 items-center border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Devlog
            </Link>
            <Link
              href="/blog/write"
              className="chamfer inline-flex min-h-10 items-center gap-2 bg-accent px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              <PenLine className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
              Write Post
            </Link>
          </div>
        </div>

        {/* Hero header */}
        <header className="mt-10 grid gap-6 pb-10 md:grid-cols-[1fr_auto] md:items-end">
          <h1 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              {"// "}Dispatches &amp; Articles <span className="font-jp text-accent">記事</span>
            </span>
            <span className="block text-[clamp(56px,10vw,112px)] font-black tracking-tighter">BLOG</span>
          </h1>
          <p className="max-w-[380px] text-sm leading-relaxed text-muted-foreground md:text-right">
            Release announcements, itch.io deals, engineering notes, and shared links. Open any post to read in full and leave a comment.
          </p>
        </header>

        {/* Category Filter Bar */}
        <nav aria-label="Filter posts by category" className="mb-8 flex flex-wrap items-center gap-2 border-y border-border py-4">
          <Link
            href="/blog"
            className={`inline-flex min-h-9 items-center gap-1.5 border px-3 font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
              activeCategory === "ALL"
                ? "chamfer border-accent bg-accent text-accent-foreground"
                : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground"
            }`}
          >
            ALL
            <span className={activeCategory === "ALL" ? "opacity-85" : "text-muted-foreground/70"}>
              {allPosts.length}
            </span>
          </Link>

          {categories.map((cat) => {
            const selected = activeCategory === cat
            const count = countByCategory.get(cat) ?? 0
            return (
              <Link
                key={cat}
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className={`inline-flex min-h-9 items-center gap-1.5 border px-3 font-mono text-[11px] font-extrabold uppercase tracking-[0.08em] transition-colors ${
                  selected
                    ? "chamfer border-accent bg-accent text-accent-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground"
                }`}
              >
                {cat}
                <span className={selected ? "opacity-85" : "text-muted-foreground/70"}>{count}</span>
              </Link>
            )
          })}
        </nav>

        {/* Posts Feed */}
        {posts.length === 0 ? (
          <div className="border border-border bg-card/60 p-10 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground">
              No posts in category &ldquo;{activeCategory}&rdquo; yet.
            </p>
            <div className="mt-4 flex justify-center gap-3">
              <Link
                href="/blog"
                className="border border-border bg-background px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.1em] hover:border-accent hover:text-accent"
              >
                View all posts
              </Link>
              <Link
                href="/blog/write"
                className="chamfer bg-accent px-4 py-2 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-accent-foreground"
              >
                Write first post
              </Link>
            </div>
          </div>
        ) : (
          <section aria-label="Blog posts" className="grid gap-6">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group border border-line-dark border-t-2 border-t-accent bg-ink p-6 text-[#e6edf3] shadow-[0_18px_40px_-24px_rgba(255,31,61,0.4)] transition-colors hover:border-accent/70 md:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/blog?category=${encodeURIComponent(post.category)}`}
                      className="border border-accent/60 bg-accent/15 px-2 py-0.5 text-accent hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      {post.category}
                    </Link>
                    {post.pinned && (
                      <span className="inline-flex items-center gap-1 text-mist">
                        <Pin className="h-3 w-3 text-accent" aria-hidden="true" />
                        PINNED
                      </span>
                    )}
                    <span className="text-mist/70">/{post.slug}</span>
                  </div>
                  <time dateTime={post.date} className="text-mist">
                    {dateFormat.format(new Date(post.date))}
                  </time>
                </div>

                <Link href={`/blog/${post.slug}`} className="mt-4 block">
                  <h2 className="text-2xl font-black leading-tight tracking-tight transition-colors group-hover:text-accent md:text-3xl">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-3 max-w-[68ch] text-sm leading-relaxed text-[#b9b9be] md:text-[15px]">
                  {post.summary}
                </p>

                {post.tags.length > 0 && (
                  <ul aria-label="Tags" className="mt-4 flex flex-wrap items-center gap-2">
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

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line-dark pt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="chamfer inline-flex min-h-10 items-center gap-2 bg-accent px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-accent-foreground transition-opacity hover:opacity-90"
                  >
                    Read &amp; Comment
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </Link>

                  {post.externalUrl && (
                    <a
                      href={post.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 border border-line-dark bg-background/30 px-4 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#e6edf3] transition-colors hover:border-accent hover:text-accent"
                    >
                      {post.externalLabel ?? "External Link"}
                      <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  )
}
