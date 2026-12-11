export type StoreAsset = {
  code: string
  title: string
  subtitle: string
  description: string
  url: string
  embedUrl: string
  embedWidth: number
  embedHeight: number
  status: "NEW RELEASE" | "LIVE" | "COMING SOON"
  specs: string[]
  engines: string[]
}

export const STORE_PROFILE_URL = "https://f4p1e.itch.io"

export const storeAssets: StoreAsset[] = [
  {
    code: "ASSET-01",
    title: "Low-Poly Formula Race Car Pack — 16 Liveries",
    subtitle: "Stylized open-wheel race car pack for indie games",
    description:
      "A game-ready low-poly formula race car pack featuring 16 distinct team-inspired liveries. Built with clean topology so you can drop it straight into arcade racers, prototypes, or stylized 3D scenes.",
    url: "https://f4p1e.itch.io/low-poly-formula-race-car-pack-16-liveries",
    embedUrl: "https://itch.io/embed/5576575",
    embedWidth: 552,
    embedHeight: 167,
    status: "NEW RELEASE",
    specs: ["16 Liveries", "Low-Poly 3D", "Game-Ready", "Formula / F1"],
    engines: ["Unity", "Godot", "Unreal", "Three.js / WebGL"],
  },
]
