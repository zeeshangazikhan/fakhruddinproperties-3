export {}

const STRAPI_URL = process.env.STRAPI_URL || "http://localhost:1337"
const API_TOKEN = process.env.STRAPI_API_TOKEN || process.argv[2]

const heroData = {
  tagline: "Luxury Living Experience",
  title: "Treppan Living Prive",
  subtitle: "Expression of Interest",
  description:
    "This EOI is simply a declaration of interest to purchase a property within the Project and is not intended to create a legally binding contract.",
  buttonText: "Express Interest",
  stats: [
    { value: "46+", label: "Resort Amenities" },
    { value: "2 Min", label: "to the Beach" },
    { value: "1, 2 & 4 BR", label: "Fully Furnished" },
  ],
}

const overviewData = {
  sectionTitle: "Luxury Residences",
  totalUnitsLabel: "Total Available",
  totalUnits: 65,
  projectName: "Treppan Living Prive",
  units: [
    { title: "1 Bed Suite", size: "1,028 sq ft - 1,103 sq ft", count: 20, price: "" },
    { title: "2 Bed Suite", size: "1,617 sq ft - 2,127 sq ft", count: 43, price: "" },
    { title: "4 Bed Penthouse", size: "3,592 sq ft - 3,647 sq ft", count: 2, price: "" },
  ],
}

const eoiFormData = {
  sectionTitle: "Expression of Interest Form",
  depositAmount: "AED 50,000 (Fifty Thousand Dirhams)",
  depositDescription: "This amount is refundable if you choose not to proceed",
  developerInfo: {
    name: "Fakhruddin Properties",
    address: "Office 123, ABC DEF AAAA 3, Dubai, UAE",
    telephone: "+971 1 234 5678 or 800 ABCD (7236)",
    email: "EOI@fakhruddinproperties.com",
    reraNumber: "1234",
  },
  eoiSteps: [
    {
      step: "The EOI Deposit Cheque will not be cashed and is fully refundable should a Client choose not to proceed with booking a Unit in the Project.",
      order: 1,
    },
    {
      step: "An acknowledgement receipt for the EOI Deposit Cheque will be issued by Fakhruddin Properties.",
      order: 2,
    },
    {
      step: "The EOI Deposit Cheque should mention Fakhruddin Properties as the beneficiary.",
      order: 3,
    },
  ],
  processDescription:
    "The Interested Party should submit a EOI Deposit Cheque in favour of Fakhruddin Properties within 5 working days of completing this EOI Form in order to finalize their EOI.",
  unitAllocationNote:
    "Upon confirmation of Unit Allocation for successful EOIs, the Interested Party must complete payment of 10% of the Property Purchase Price and submit all required documents and information requested by Fakhruddin Properties.",
  refundNote:
    "Should the Interested Party choose not to proceed with booking a Unit in the Project, the EOI Deposit Cheque will be returned to the Interested Party within 5 working days.",
  termsAndConditions:
    "The information mentioned in this EOI is not an offer or contract and does not constitute an interest in land. The purpose of this EOI is to provide customers the opportunity to express an interest prior to the official launch.",
  downPaymentOptions: [
    { value: "100", label: "100%", isDefault: false },
    { value: "50", label: "50%", isDefault: false },
    { value: "20", label: "20%", isDefault: true },
  ],
  unitNumberOptions: [
    { value: "1", label: "1", isDefault: true },
    { value: "2", label: "2", isDefault: false },
    { value: "3", label: "3", isDefault: false },
  ],
  salesManagers: [
    { name: "Ahmed Al Maktoum", isActive: true },
    { name: "Sarah Johnson", isActive: true },
    { name: "Mohammed Rashid", isActive: true },
  ],
  formSections: [
    { title: "Interested Party", subtitle: "Primary applicant details", icon: "user", order: 1 },
    { title: "Unit Preferences", subtitle: "Select your preferred options", icon: "building", order: 2 },
    { title: "EOI Value", subtitle: "Expression of Interest deposit amount", icon: "dollar", order: 3 },
    { title: "Fakhruddin Sales Manager", subtitle: "Select your assigned sales manager", icon: "users", order: 4 },
    {
      title: "Agency Information",
      subtitle: "If applicable, provide agency details",
      icon: "briefcase",
      order: 5,
      isOptional: true,
    },
  ],
}

const towerHeroData = {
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

const towerOverviewData = {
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

async function upsertSingleType(endpoint: string, data: unknown, token: string) {
  const response = await fetch(`${STRAPI_URL}/api/${endpoint}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      data: {
        ...((data as Record<string, unknown>) || {}),
        publishedAt: new Date().toISOString(),
      },
    }),
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`${endpoint} failed: ${response.status} ${text}`)
  }
}

async function run() {
  if (!API_TOKEN) {
    console.error("Missing STRAPI_API_TOKEN. Pass it as env or first CLI arg.")
    process.exit(1)
  }

  console.log("Setting up Strapi content for 3 page single types...")

  await upsertSingleType("treppan-living-prive-page", { hero: heroData, overview: overviewData }, API_TOKEN)
  await upsertSingleType(
    "eoi-treppan-living-prive-page",
    { hero: heroData, overview: overviewData, eoiForm: eoiFormData },
    API_TOKEN,
  )
  await upsertSingleType("treppan-tower-page", { hero: towerHeroData, overview: towerOverviewData }, API_TOKEN)

  console.log(
    "Done. Content available on /api/treppan-living-prive-page, /api/eoi-treppan-living-prive-page and /api/treppan-tower-page",
  )
}

run().catch((error) => {
  console.error("Setup failed:", error)
  process.exit(1)
})
