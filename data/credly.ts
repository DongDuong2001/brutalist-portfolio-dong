export type CredlyBadge = {
  id: string
  name: string
  issuer: string
  issuedAt: string
  imageUrl: string
  verifyUrl: string
}

export const CREDLY_PROFILE_URL = "https://www.credly.com/users/dong-phu-duong"

export const FALLBACK_CREDLY_BADGES: CredlyBadge[] = [
  {
    id: "7ffabf36-f85a-475a-ada6-764fb4418271",
    name: "AI Agent Builder",
    issuer: "Make",
    issuedAt: "2026-12-16",
    imageUrl: "https://images.credly.com/images/c36dbe8a-2910-4f39-ac19-4c4dcc279832/blob",
    verifyUrl: "https://www.credly.com/badges/7ffabf36-f85a-475a-ada6-764fb4418271",
  },
  {
    id: "518ec922-a70e-4108-9844-c5b2e8e14605",
    name: "Project Management Fundamentals",
    issuer: "IBM SkillsBuild",
    issuedAt: "2026-03-10",
    imageUrl:
      "https://images.credly.com/images/a4f13de3-9fc7-4d94-8f31-076999c2d06e/BadgeEmblem_ProjectManagementFundamentals.png",
    verifyUrl: "https://www.credly.com/badges/518ec922-a70e-4108-9844-c5b2e8e14605",
  },
  {
    id: "bf3f0387-0379-4334-8f50-dabe4f7f2bc8",
    name: "Fundamentals of Predictive Project Management",
    issuer: "Project Management Institute",
    issuedAt: "2026-02-16",
    imageUrl: "https://images.credly.com/images/37f7183c-9a25-4c72-916d-0c21572f5875/image.png",
    verifyUrl: "https://www.credly.com/badges/bf3f0387-0379-4334-8f50-dabe4f7f2bc8",
  },
  {
    id: "9b25e2e2-0ef6-4b79-9fe2-1ead099b4701",
    name: "Enterprise Design Thinking Practitioner",
    issuer: "IBM SkillsBuild",
    issuedAt: "2025-11-04",
    imageUrl:
      "https://images.credly.com/images/520b12b6-dac0-4731-a4f6-e41427201422/BadgeEmblem_EnterpriseDesignThinkingPractitioner.png",
    verifyUrl: "https://www.credly.com/badges/9b25e2e2-0ef6-4b79-9fe2-1ead099b4701",
  },
]
