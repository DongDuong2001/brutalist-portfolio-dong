"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Box, Store } from "lucide-react"

import { ScrollReveal } from "@/components/ui/scroll-reveal"
import { DURATION, EASE_OUT } from "@/lib/motion"

const specs = ["16 Liveries", "Low-Poly 3D", "Game-Ready", "itch.io"]

export function AssetStore() {
  return (
    <section id="store" className="scroll-mt-16 border-t border-border px-4 py-28 md:px-14">
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="leading-[0.88]">
            <span className="file-label mb-3.5">
              3D Assets // Game Store <span className="font-jp text-accent">素材</span>
            </span>
            <ScrollReveal className="text-[clamp(48px,5.8vw,90px)] font-light tracking-tighter">
              GAME MODEL
            </ScrollReveal>
            <ScrollReveal delay={0.08} className="text-[clamp(48px,5.8vw,90px)] font-black tracking-tighter">
              STORE
            </ScrollReveal>
          </h2>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-[380px] text-sm leading-relaxed text-muted-foreground md:text-right">
              Stylized low-poly 3D models and game-ready asset packs I create and publish on itch.io for indie devs and prototypes.
            </p>
            <a
              href="https://f4p1e.itch.io"
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer inline-flex min-h-11 items-center gap-2 bg-accent px-5 text-xs font-extrabold tracking-wider text-accent-foreground transition-opacity hover:opacity-90"
            >
              <Store className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
              VISIT ITCH.IO STORE
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.6} aria-hidden="true" />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: DURATION.item, ease: EASE_OUT }}
          className="relative grid items-center gap-8 border border-line-dark border-t-2 border-t-accent bg-ink p-6 text-[#e6edf3] shadow-[0_18px_40px_-24px_rgba(255,31,61,0.45)] md:p-8 lg:grid-cols-[1fr_auto]"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-1.5 text-accent">
                <Box className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                ASSET-01
              </span>
              <span className="text-line-dark">/</span>
              <span className="border border-accent/50 bg-accent/15 px-2 py-0.5 text-[9px] text-accent">
                NEW RELEASE
              </span>
            </div>

            <h3 className="text-2xl font-black leading-tight tracking-tight md:text-3xl">
              Low-Poly Formula Race Car Pack — 16 Liveries
            </h3>

            <p className="max-w-[54ch] text-sm leading-relaxed text-[#b9b9be]">
              A stylized low-poly formula race car pack featuring 16 distinct team-inspired liveries — ready to drop into Unity, Godot, Unreal, or web 3D racing projects.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {specs.map((spec) => (
                <span
                  key={spec}
                  className="border border-line-dark bg-background/30 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-mist"
                >
                  {spec}
                </span>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="https://f4p1e.itch.io/low-poly-formula-race-car-pack-16-liveries"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-accent hover:underline"
              >
                Open product page on itch.io
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="w-full overflow-x-auto lg:w-auto">
            <div className="mx-auto w-full max-w-[552px] border border-line-dark bg-background/40 p-2">
              <iframe
                title="Low-Poly Formula Race Car Pack — 16 Liveries by DongDuong2001"
                src="https://itch.io/embed/5576575"
                width={552}
                height={167}
                className="block w-full max-w-[552px] border-0"
                loading="lazy"
              >
                <a href="https://f4p1e.itch.io/low-poly-formula-race-car-pack-16-liveries">
                  Low-Poly Formula Race Car Pack — 16 Liveries by DongDuong2001
                </a>
              </iframe>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
