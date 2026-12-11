import { neon } from "@neondatabase/serverless"

import { blogPosts as staticBlogPosts } from "@/data/blog"

export type StoredBlogPost = {
  slug: string
  date: string // YYYY-MM-DD
  title: string
  summary: string
  bodyMarkdown: string
  externalUrl?: string
  externalLabel?: string
  category: string
  tags: string[]
  pinned?: boolean
  source: "static" | "db"
  createdAt?: string
}

export type StoredBlogImage = {
  id: string
  mimeType: string
  dataBase64: string
  sizeBytes: number
  createdAt: string
}

export const DEFAULT_CATEGORIES = ["SALE", "RELEASE", "UPDATE", "NOTE"]

type MemoryBlogState = {
  posts: Map<string, StoredBlogPost>
  categories: Set<string>
  images: Map<string, StoredBlogImage>
}

const globalForBlogDb = globalThis as typeof globalThis & {
  __blogDbMemory?: MemoryBlogState
  __blogDbTablesReady?: Promise<void>
}

const databaseUrl = process.env.DATABASE_URL
export const blogSql = databaseUrl ? neon(databaseUrl) : null

function getMemory(): MemoryBlogState {
  if (!globalForBlogDb.__blogDbMemory) {
    globalForBlogDb.__blogDbMemory = {
      posts: new Map(),
      categories: new Set(DEFAULT_CATEGORIES),
      images: new Map(),
    }
  }
  return globalForBlogDb.__blogDbMemory
}

export function slugifyBlogTitle(input: string): string {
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

export function normalizeCategory(input: string): string {
  return input.trim().replace(/\s+/g, " ").toUpperCase().slice(0, 32)
}

export function verifyBlogAdminSecret(secret: string | null | undefined): { ok: boolean; error?: string } {
  const configured = process.env.BLOG_ADMIN_SECRET?.trim()
  if (!configured) {
    // Allow local dev without setting env var, but require BLOG_ADMIN_SECRET in production
    if (process.env.NODE_ENV === "production") {
      return { ok: false, error: "BLOG_ADMIN_SECRET is not configured on the server." }
    }
    return { ok: true }
  }
  if (!secret || secret.trim() !== configured) {
    return { ok: false, error: "Invalid admin passphrase." }
  }
  return { ok: true }
}

export async function ensureBlogTables() {
  if (!blogSql) return

  if (!globalForBlogDb.__blogDbTablesReady) {
    globalForBlogDb.__blogDbTablesReady = (async () => {
      await blogSql`
        CREATE TABLE IF NOT EXISTS blog_categories (
          name TEXT PRIMARY KEY,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      for (const cat of DEFAULT_CATEGORIES) {
        await blogSql`
          INSERT INTO blog_categories (name)
          VALUES (${cat})
          ON CONFLICT (name) DO NOTHING
        `
      }
      await blogSql`
        CREATE TABLE IF NOT EXISTS blog_posts (
          slug TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          summary TEXT NOT NULL DEFAULT '',
          body_markdown TEXT NOT NULL,
          category TEXT NOT NULL DEFAULT 'NOTE',
          tags JSONB NOT NULL DEFAULT '[]'::jsonb,
          external_url TEXT,
          external_label TEXT,
          pinned BOOLEAN NOT NULL DEFAULT FALSE,
          published_date TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
      await blogSql`
        CREATE TABLE IF NOT EXISTS blog_images (
          id TEXT PRIMARY KEY,
          mime_type TEXT NOT NULL,
          data_base64 TEXT NOT NULL,
          size_bytes INTEGER NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `
    })()
  }

  await globalForBlogDb.__blogDbTablesReady
}

function mapStaticPost(post: (typeof staticBlogPosts)[number]): StoredBlogPost {
  return {
    slug: post.slug,
    date: post.date,
    title: post.title,
    summary: post.summary,
    bodyMarkdown: post.body.join("\n\n"),
    externalUrl: post.externalUrl,
    externalLabel: post.externalLabel,
    category: normalizeCategory(post.category),
    tags: post.tags,
    pinned: post.pinned,
    source: "static",
  }
}

export async function getAllBlogPosts(categoryFilter?: string): Promise<StoredBlogPost[]> {
  const staticList = staticBlogPosts.map(mapStaticPost)
  let dbList: StoredBlogPost[] = []

  if (blogSql) {
    try {
      await ensureBlogTables()
      const rows = await blogSql`
        SELECT slug, title, summary, body_markdown, category, tags, external_url, external_label, pinned, published_date, created_at
        FROM blog_posts
        ORDER BY pinned DESC, published_date DESC, created_at DESC
      `
      dbList = rows.map((row) => {
        const r = row as Record<string, unknown>
        const rawTags = r.tags
        const tags = Array.isArray(rawTags)
          ? rawTags.map(String)
          : typeof rawTags === "string"
            ? (JSON.parse(rawTags) as string[])
            : []
        return {
          slug: String(r.slug),
          title: String(r.title),
          summary: String(r.summary ?? ""),
          bodyMarkdown: String(r.body_markdown ?? ""),
          category: normalizeCategory(String(r.category ?? "NOTE")),
          tags,
          externalUrl: r.external_url ? String(r.external_url) : undefined,
          externalLabel: r.external_label ? String(r.external_label) : undefined,
          pinned: Boolean(r.pinned),
          date: String(r.published_date),
          source: "db" as const,
          createdAt: r.created_at ? new Date(String(r.created_at)).toISOString() : undefined,
        }
      })
    } catch (error) {
      console.error("Failed to fetch DB blog posts:", error)
    }
  } else {
    dbList = Array.from(getMemory().posts.values())
  }

  // DB posts override static posts if same slug
  const mergedMap = new Map<string, StoredBlogPost>()
  for (const p of staticList) mergedMap.set(p.slug, p)
  for (const p of dbList) mergedMap.set(p.slug, p)

  let all = Array.from(mergedMap.values()).sort((a, b) => {
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1
    return b.date.localeCompare(a.date)
  })

  if (categoryFilter && categoryFilter !== "ALL") {
    const target = normalizeCategory(categoryFilter)
    all = all.filter((p) => normalizeCategory(p.category) === target)
  }

  return all
}

export async function getBlogPostBySlug(slug: string): Promise<StoredBlogPost | null> {
  const all = await getAllBlogPosts()
  return all.find((p) => p.slug === slug) ?? null
}

export async function upsertBlogPost(post: Omit<StoredBlogPost, "source" | "createdAt">): Promise<StoredBlogPost> {
  const normalizedCategory = normalizeCategory(post.category || "NOTE")
  await addBlogCategory(normalizedCategory)

  if (blogSql) {
    await ensureBlogTables()
    await blogSql`
      INSERT INTO blog_posts (
        slug, title, summary, body_markdown, category, tags, external_url, external_label, pinned, published_date, updated_at
      )
      VALUES (
        ${post.slug},
        ${post.title},
        ${post.summary},
        ${post.bodyMarkdown},
        ${normalizedCategory},
        ${JSON.stringify(post.tags)}::jsonb,
        ${post.externalUrl ?? null},
        ${post.externalLabel ?? null},
        ${Boolean(post.pinned)},
        ${post.date},
        NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        summary = EXCLUDED.summary,
        body_markdown = EXCLUDED.body_markdown,
        category = EXCLUDED.category,
        tags = EXCLUDED.tags,
        external_url = EXCLUDED.external_url,
        external_label = EXCLUDED.external_label,
        pinned = EXCLUDED.pinned,
        published_date = EXCLUDED.published_date,
        updated_at = NOW()
    `
    return { ...post, category: normalizedCategory, source: "db" }
  }

  const saved: StoredBlogPost = {
    ...post,
    category: normalizedCategory,
    source: "db",
    createdAt: new Date().toISOString(),
  }
  getMemory().posts.set(saved.slug, saved)
  return saved
}

export async function deleteBlogPost(slug: string): Promise<boolean> {
  if (blogSql) {
    await ensureBlogTables()
    const deleted = await blogSql`DELETE FROM blog_posts WHERE slug = ${slug} RETURNING slug`
    return deleted.length > 0
  }
  return getMemory().posts.delete(slug)
}

export async function getAllBlogCategories(): Promise<string[]> {
  const set = new Set<string>(DEFAULT_CATEGORIES)
  for (const p of staticBlogPosts) set.add(normalizeCategory(p.category))

  if (blogSql) {
    try {
      await ensureBlogTables()
      const rows = await blogSql`SELECT name FROM blog_categories ORDER BY name ASC`
      for (const row of rows) {
        set.add(normalizeCategory(String((row as { name: string }).name)))
      }
    } catch (error) {
      console.error("Failed to fetch blog categories:", error)
    }
  } else {
    for (const c of getMemory().categories) set.add(c)
  }

  return Array.from(set).sort()
}

export async function addBlogCategory(name: string): Promise<string> {
  const normalized = normalizeCategory(name)
  if (!normalized) return "NOTE"

  if (blogSql) {
    await ensureBlogTables()
    await blogSql`
      INSERT INTO blog_categories (name)
      VALUES (${normalized})
      ON CONFLICT (name) DO NOTHING
    `
  } else {
    getMemory().categories.add(normalized)
  }

  return normalized
}

export async function saveBlogImage(image: Omit<StoredBlogImage, "createdAt">): Promise<StoredBlogImage> {
  if (blogSql) {
    await ensureBlogTables()
    await blogSql`
      INSERT INTO blog_images (id, mime_type, data_base64, size_bytes)
      VALUES (${image.id}, ${image.mimeType}, ${image.dataBase64}, ${image.sizeBytes})
    `
    return { ...image, createdAt: new Date().toISOString() }
  }

  const stored: StoredBlogImage = { ...image, createdAt: new Date().toISOString() }
  getMemory().images.set(stored.id, stored)
  return stored
}

export async function getBlogImage(id: string): Promise<StoredBlogImage | null> {
  if (blogSql) {
    await ensureBlogTables()
    const rows = await blogSql`
      SELECT id, mime_type, data_base64, size_bytes, created_at
      FROM blog_images
      WHERE id = ${id}
      LIMIT 1
    `
    const r = rows[0] as Record<string, unknown> | undefined
    if (!r) return null
    return {
      id: String(r.id),
      mimeType: String(r.mime_type),
      dataBase64: String(r.data_base64),
      sizeBytes: Number(r.size_bytes),
      createdAt: new Date(String(r.created_at)).toISOString(),
    }
  }

  return getMemory().images.get(id) ?? null
}
