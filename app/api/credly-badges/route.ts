import { NextResponse } from "next/server"

import { CREDLY_PROFILE_URL, FALLBACK_CREDLY_BADGES, withExtraBadges, type CredlyBadge } from "@/data/credly"

export const runtime = "nodejs"

type CredlyRawBadge = {
  id?: string
  issued_at_date?: string
  image_url?: string
  badge_template?: { name?: string }
  issuer?: { entities?: { entity?: { name?: string } }[] }
}

export async function GET() {
  try {
    const response = await fetch(`${CREDLY_PROFILE_URL}/badges.json`, {
      headers: { "User-Agent": "DuongPhuDongPortfolio/1.0" },
      next: { revalidate: 3600 },
    })

    if (!response.ok) {
      return NextResponse.json({ badges: withExtraBadges(FALLBACK_CREDLY_BADGES), live: false })
    }

    const payload = (await response.json()) as { data?: CredlyRawBadge[] }
    const rawList = Array.isArray(payload.data) ? payload.data : []

    const badges: CredlyBadge[] = rawList
      .filter((item): item is CredlyRawBadge & { id: string } => Boolean(item?.id && item?.badge_template?.name))
      .map((item) => ({
        id: item.id,
        name: item.badge_template?.name ?? "Verified Badge",
        issuer: item.issuer?.entities?.[0]?.entity?.name ?? "Credly",
        issuedAt: item.issued_at_date ?? "",
        imageUrl: item.image_url ?? "",
        verifyUrl: `https://www.credly.com/badges/${item.id}`,
      }))

    return NextResponse.json(
      { badges: withExtraBadges(badges.length > 0 ? badges : FALLBACK_CREDLY_BADGES), live: badges.length > 0 },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    )
  } catch (error) {
    console.error("Failed to fetch Credly badges:", error)
    return NextResponse.json({ badges: withExtraBadges(FALLBACK_CREDLY_BADGES), live: false })
  }
}
