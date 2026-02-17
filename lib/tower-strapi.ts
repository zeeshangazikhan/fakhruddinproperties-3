const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"

export interface TowerHeroStat {
  value: string
  label: string
}

export interface TowerHeroContent {
  title: string
  subtitle: string
  backgroundImage: string
  brochurePdf: string
  stats: TowerHeroStat[]
}

export interface TowerOverviewFeature {
  title: string
  desc: string
  icon: "Sparkles" | "Waves" | "TreePalm" | "Droplets" | "Wind" | "Brain" | "Zap" | "Home"
}

export interface TowerOverviewContent {
  sectionTitle: string
  heroImage: string
  welcomeLine1: string
  welcomeLine2: string
  descriptionCard1: string
  descriptionCard2: string
  featuresTitle: string
  features: TowerOverviewFeature[]
  startingFromLabel: string
  startingPrice: string
  startingPriceGlobal?: string
  priceCaption: string
  brochurePdf: string
  paymentPlanEyebrow: string
  paymentPlanTitle: string
  paymentPlanFirstValue: string
  paymentPlanFirstLabel: string
  paymentPlanSecondValue: string
  paymentPlanSecondLabel: string
}

interface TowerPageResponse {
  data?: {
    hero?: TowerHeroContent
    overview?: TowerOverviewContent
  }
}

export const defaultTowerHeroContent: TowerHeroContent = {
  title: "Treppan Tower",
  subtitle: "Step Inside A Tranquil Retreat in the Heart of JVT",
  backgroundImage: "/treppantower-hero-banner.jpg",
  brochurePdf: "/Treppan-Tower-Brochure.pdf",
  stats: [
    { value: "G+5P+14", label: "Storeys" },
    { value: "JVT", label: "Prime Location" },
    { value: "AED 1.15M", label: "Starting Price" },
  ],
}

export const defaultTowerHeroGlobalStats: TowerHeroStat[] = [
  { value: "G+5P+14", label: "Storeys" },
  { value: "JVT", label: "Prime Location" },
  { value: "$ 313K", label: "Starting Price" },
]

export const defaultTowerOverviewContent: TowerOverviewContent = {
  sectionTitle: "A Haven of Curated Urban Living",
  heroImage: "/treppan-tower-overview.webp",
  welcomeLine1: "Welcome to Treppan Tower, a curated wellness residence in JVT.",
  welcomeLine2: "Designed with modern comfort, premium amenities, and smart living in mind.",
  descriptionCard1:
    "With wellness-inspired layouts and calming architecture, Treppan Tower supports balanced daily living for families and professionals.",
  descriptionCard2:
    "From smart home features to premium concierge support, every detail is planned for effortless urban life.",
  featuresTitle: "Experience Exceptional Living",
  features: [
    { title: "Resort Amenities", desc: "Wellness-first amenities for everyday comfort.", icon: "Sparkles" },
    { title: "Prime JVT Address", desc: "Connected location with easy access across Dubai.", icon: "Waves" },
    { title: "Nature-Inspired Spaces", desc: "Biophilic elements blended with modern design.", icon: "TreePalm" },
    { title: "Clean Water Systems", desc: "Advanced filtration and healthy living support.", icon: "Droplets" },
    { title: "Fresh Indoor Air", desc: "Thoughtful ventilation for indoor air quality.", icon: "Wind" },
    { title: "Smart Homes", desc: "AI-enabled features for convenient daily routines.", icon: "Brain" },
  ],
  startingFromLabel: "Starting From",
  startingPrice: "AED 1.15M",
  startingPriceGlobal: "$ 313K",
  priceCaption: "Premium Residences",
  brochurePdf: "/Treppan-Tower-Brochure.pdf",
  paymentPlanEyebrow: "Flexible Payment",
  paymentPlanTitle: "60/40 Post Handover Plan",
  paymentPlanFirstValue: "60",
  paymentPlanFirstLabel: "During Construction",
  paymentPlanSecondValue: "40",
  paymentPlanSecondLabel: "Post Handover",
}

async function fetchTowerPageContent(): Promise<TowerPageResponse> {
  const response = await fetch(`${STRAPI_URL}/api/treppan-tower-page`, {
    headers: {
      "Content-Type": "application/json",
    },
    next: { revalidate: 60 },
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Treppan Tower page: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

export async function fetchTowerHeroContent(): Promise<TowerHeroContent> {
  const data = await fetchTowerPageContent()
  return data.data?.hero || defaultTowerHeroContent
}

export async function fetchTowerOverviewContent(): Promise<TowerOverviewContent> {
  const data = await fetchTowerPageContent()
  return data.data?.overview || defaultTowerOverviewContent
}
