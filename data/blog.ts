export type BlogCategory = "SALE" | "RELEASE" | "UPDATE" | "NOTE"

export type BlogPost = {
  slug: string
  date: string // YYYY-MM-DD
  title: string
  summary: string
  body: string[]
  externalUrl?: string
  externalLabel?: string
  category: BlogCategory
  tags: string[]
  pinned?: boolean
}

// Add a new post anywhere in this list; /blog displays pinned posts first, then newest by date.
export const blogPosts: BlogPost[] = [
  {
    slug: "low-poly-formula-race-car-pack-year-end-sale",
    date: "2026-12-11",
    title: "Low-Poly Formula Race Car Pack — 16 Liveries: Year-End Sale (28% Off until Dec 31)",
    summary:
      "My first 3D asset pack on itch.io is now 28% off for the Year-End Sale through December 31. Grab all 16 stylized formula liveries for your indie racing game or prototype.",
    body: [
      "The Low-Poly Formula Race Car Pack — 16 Liveries is officially part of the Year-End Sale on itch.io with 28% off until December 31.",
      "Every car is modeled with clean low-poly geometry so you can drop the whole grid straight into Unity, Godot, Unreal, or Three.js projects. Check out the full community thread on itch.io below, or leave a comment right here if you have feedback or livery requests for future packs!",
    ],
    externalUrl:
      "https://itch.io/t/7697144/low-poly-formula-race-car-pack-16-liveries-year-end-sale-28-off-until-dec-31#post-18210022",
    externalLabel: "View Year-End Sale Post on itch.io",
    category: "SALE",
    tags: ["itch.io", "3D Assets", "Formula", "Year-End Sale"],
    pinned: true,
  },
]
