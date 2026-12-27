export type StoreAsset = {
  code: string
  title: string
  subtitle: string
  description: string
  url: string
  embedUrl: string
  embedWidth: number
  embedHeight: number
  allowFullScreen?: boolean
  status: "NEW RELEASE" | "LIVE" | "COMING SOON"
  specs: string[]
  engines: string[]
}

export const STORE_PROFILE_URL = "https://f4p1e.itch.io"

export const storeAssets: StoreAsset[] = [
  {
    code: "ASSET-05",
    title: "Low-Poly Tank Pack — 9 Modern Tanks",
    subtitle: "Low-poly battle tanks with turning turrets and moving guns",
    description:
      "9 low-poly modern battle tanks with turning turrets, guns that raise and lower, hatches that open and wheels that turn. Clean UVs and painted 4K textures, with a repeating track texture you can scroll to make them roll. GLB, FBX and Blender files, with a free Facet tank demo.",
    url: "https://f4p1e.itch.io/low-poly-tank-pack",
    embedUrl: "https://itch.io/embed/5775602",
    embedWidth: 552,
    embedHeight: 167,
    status: "NEW RELEASE",
    specs: ["9 Modern Tanks","Low-Poly 3D","Moving Parts","Free Demo"],
    engines: ["Godot", "Blender", "GLB / FBX"],
  },
  {
    code: "ASSET-04",
    title: "Low-Poly Jet Pack — 8 Original Jets",
    subtitle: "Cold War-style low-poly jets with folding landing gear",
    description:
      "8 original low-poly jets with a Cold War feel: opening canopies, landing gear that folds into its bays, wheels that turn, clean UVs and painted 4K textures. Empty points mark the pylons and engine nozzles for your own weapons and flames. GLB, FBX and Blender files, with a free First-Generation Jet demo.",
    url: "https://f4p1e.itch.io/low-poly-jet-pack",
    embedUrl: "https://itch.io/embed/5767163",
    embedWidth: 552,
    embedHeight: 167,
    status: "LIVE",
    specs: ["8 Original Jets","Low-Poly 3D","Moving Parts","Free Demo"],
    engines: ["Godot", "Blender", "GLB / FBX"],
  },
  {
    code: "ASSET-03",
    title: "Low-Poly Truck Pack — 10 Trucks + 2 Trailers",
    subtitle: "Low-poly trucks with moving parts and one shared painted texture",
    description:
      "10 low-poly trucks and 2 trailers with hand-laid-out UVs, moving parts and one shared 4K painted texture. Dump bed, mixer drum, crane, car-carrier deck and more are separate objects ready to animate, and any tractor can pull any trailer. GLB, FBX and Blender files, with a free City Box Truck demo.",
    url: "https://f4p1e.itch.io/low-poly-truck-pack",
    embedUrl: "https://itch.io/embed/5762394",
    embedWidth: 552,
    embedHeight: 167,
    status: "LIVE",
    specs: ["10 Trucks + 2 Trailers", "Low-Poly 3D", "Moving Parts", "Free Demo"],
    engines: ["Godot", "Blender", "GLB / FBX"],
  },
  {
    code: "ASSET-02",
    title: "Low-Poly Endurance Hypercar Pack — 8 Unique Chassis",
    subtitle: "WEC-inspired endurance hypercar prototypes for indie games",
    description:
      "A stylized low-poly endurance hypercar pack with 8 unique prototype chassis inspired by modern WEC & Le Mans racing. Clean low-poly topology ready to drop into Unity, Godot, Unreal, or web 3D projects.",
    url: "https://f4p1e.itch.io/low-poly-endurance-hypercar-pack-8-chassis",
    embedUrl: "https://itch.io/embed/5578585",
    embedWidth: 552,
    embedHeight: 167,
    status: "LIVE",
    specs: ["8 Unique Chassis", "Low-Poly 3D", "Game-Ready", "Endurance / WEC"],
    engines: ["Unity", "Godot", "Unreal", "Three.js / WebGL"],
  },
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
    status: "LIVE",
    specs: ["16 Liveries", "Low-Poly 3D", "Game-Ready", "Formula / F1"],
    engines: ["Unity", "Godot", "Unreal", "Three.js / WebGL"],
  },
]
