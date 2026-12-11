import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Box, Layers, Store } from "lucide-react"

import { STORE_PROFILE_URL, storeAssets } from "@/data/store"

export const metadata: Metadata = {
  title: "3D Asset Store | Duong Phu Dong",
  description: "Low-poly 3D game models and stylized asset packs published on itch.io by Duong Phu Dong.",
}

export default function StorePage() {
  return (
    <main className="min-h-dvh bg-background px-4 py-10 text-foreground md:px-14 md:py-16">
      <div className="mx-auto max-w-[1080px]">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-accent hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/blog"
              className="inline-flex min-h-10 items-center border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Blog
            </Link>
            <Link
              href="/devlog"
              className="inline-flex min-h-10 items-center border border-border bg-card px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
            >
              Devlog
            </Link>
            <a
              href={STORE_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer inline-flex min-h-10 items-center gap-2 bg-accent px-4 font-mono text-[11px] font-extrabold uppercase tracking-[0.1em] text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Store className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
              itch.io Profile
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Hero header */}
        <header className="mt-10 grid gap-8 pb-12 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h1 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              {"// "}3D Assets &amp; Game Models <span className="font-jp text-accent">素材</span>
            </span>
            <span className="block text-[clamp(52px,9vw,108px)] font-light tracking-tighter">MODEL</span>
            <span className="block text-[clamp(52px,9vw,108px)] font-black tracking-tighter">STORE</span>
          </h1>

          <div className="space-y-4 md:text-right">
            <p className="text-sm leading-relaxed text-muted-foreground">
              Stylized low-poly 3D models and game-ready asset packs I model, texture, and publish on itch.io for indie developers and racing/arcade prototypes.
            </p>
            <div className="flex flex-wrap gap-2 md:justify-end">
              <span className="border border-border bg-card px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                Platform: itch.io
              </span>
              <span className="border border-accent/50 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-accent">
                {storeAssets.length} Pack{storeAssets.length > 1 ? "s" : ""} Live
              </span>
            </div>
          </div>
        </header>

        {/* Catalog */}
        <section aria-label="Published 3D Asset Packs" className="space-y-6 border-t-2 border-t-accent pt-10">
          {storeAssets.map((asset) => (
            <article
              key={asset.code}
              className="grid items-center gap-8 border border-line-dark border-t-2 border-t-accent bg-ink p-6 text-[#e6edf3] shadow-[0_18px_40px_-24px_rgba(255,31,61,0.45)] md:p-8 lg:grid-cols-[1fr_auto]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
                  <span className="inline-flex items-center gap-1.5 text-accent">
                    <Box className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                    {asset.code}
                  </span>
                  <span className="text-line-dark">/</span>
                  <span className="border border-accent/50 bg-accent/15 px-2 py-0.5 text-[9px] text-accent">
                    {asset.status}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-black leading-tight tracking-tight md:text-3xl">{asset.title}</h2>
                  <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-mist">
                    {asset.subtitle}
                  </p>
                </div>

                <p className="max-w-[54ch] text-sm leading-relaxed text-[#b9b9be]">{asset.description}</p>

                <div className="flex flex-wrap gap-2">
                  {asset.specs.map((spec) => (
                    <span
                      key={spec}
                      className="border border-line-dark bg-background/30 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mist"
                    >
                      {spec}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-dark pt-4">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-mist">
                    <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {asset.engines.join(" · ")}
                  </span>
                  <a
                    href={asset.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase tracking-[0.1em] text-accent hover:underline"
                  >
                    View on itch.io
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="w-full overflow-x-auto lg:w-auto">
                <div
                  className="mx-auto w-full border border-line-dark bg-background/40 p-2"
                  style={{ maxWidth: asset.embedWidth + 16 }}
                >
                  <iframe
                    title={`${asset.title} by DongDuong2001`}
                    src={asset.embedUrl}
                    width={asset.embedWidth}
                    height={asset.embedHeight}
                    allowFullScreen={asset.allowFullScreen}
                    className="block w-full border-0"
                    style={{ maxWidth: asset.embedWidth }}
                    loading="lazy"
                  >
                    <a href={asset.url}>{asset.title} by DongDuong2001</a>
                  </iframe>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Footer note / Commissions */}
        <footer className="mt-12 flex flex-col justify-between gap-4 border border-border bg-card/70 p-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
              More packs incoming
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Need a custom low-poly vehicle pack or stylized 3D asset for your game? Reach out anytime.
            </p>
          </div>
          <Link
            href="/#contact"
            className="chamfer inline-flex min-h-11 shrink-0 items-center justify-center gap-2 border border-foreground bg-background px-5 text-xs font-extrabold uppercase tracking-wider transition-colors hover:bg-foreground hover:text-background"
          >
            Contact me
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
          </Link>
        </footer>
      </div>
    </main>
  )
}
