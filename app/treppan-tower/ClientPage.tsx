"use client"

import { useEffect, useState } from "react"
import { Hero } from "@/components/hero"
import { Overview } from "@/components/overview"
import { VisualTour } from "@/components/visual-tour"
import { CallToAction } from "@/components/call-to-action"
import { Amenities } from "@/components/amenities"
import { FloorPlans } from "@/components/floor-plans"
import { Location } from "@/components/location"
import { ContactForm } from "@/components/contact-form"
import StickyFooter from "@/components/sticky-footer"
import { HeroSkeleton, OverviewSkeleton } from "@/components/skeletons"
import {
  TowerHeroContent,
  TowerOverviewContent,
  defaultTowerHeroContent,
  defaultTowerOverviewContent,
} from "@/lib/tower-strapi"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"

// Resolve uploaded Strapi media or fall back to the CMS string / hardcoded default
function resolveMedia(media: any, fallback?: string): string | undefined {
  if (media?.url) {
    const u = media.url as string
    return u.startsWith("http") ? u : `${STRAPI_URL}${u}`
  }
  return fallback
}

const TOWER_POPULATE = [
  "populate[hero][populate]=*",
  "populate[overview][populate]=*",
  "populate[exteriorImages][populate]=*",
  "populate[interiorImages][populate]=*",
  "populate[amenitiesImages][populate]=*",
  "populate[amenities][populate]=*",
  "populate[floorPlanTabs][populate]=*",
  "populate[locationItems][populate]=*",
  "populate[locationStats][populate]=*",
  "populate[contactBgImageFile][fields][0]=url",
  "populate[stickyFooterItems]=*",
].join("&")

export default function TreppanTowerClientPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [heroContent, setHeroContent] = useState<TowerHeroContent | null>(null)
  const [overviewContent, setOverviewContent] = useState<TowerOverviewContent | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pageData, setPageData] = useState<any>(null)

  useEffect(() => {
    async function fetchContent() {
      try {
        const pageRes = await fetch(
          `${STRAPI_URL}/api/treppan-tower-page?${TOWER_POPULATE}`
        )

        if (!pageRes.ok) {
          throw new Error(`Failed to fetch: ${pageRes.status} ${pageRes.statusText}`)
        }

        const json = await pageRes.json()
        const data = json?.data

        if (!data) {
          throw new Error("No data returned from Strapi")
        }

        setPageData(data)
        if (data.hero) {
          // Override string paths with uploaded media when available
          if (data.hero.backgroundImageFile?.url) {
            data.hero.backgroundImage = resolveMedia(data.hero.backgroundImageFile)
          }
          if (data.hero.brochurePdfFile?.url) {
            data.hero.brochurePdf = resolveMedia(data.hero.brochurePdfFile)
          }
          setHeroContent(data.hero)
        }
        if (data.overview) {
          if (data.overview.heroImageFile?.url) {
            data.overview.heroImage = resolveMedia(data.overview.heroImageFile)
          }
          if (data.overview.brochurePdfFile?.url) {
            data.overview.brochurePdf = resolveMedia(data.overview.brochurePdfFile)
          }
          setOverviewContent(data.overview)
        }
        setError(null)
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : "Unknown error fetching content"
        console.error("Error fetching Treppan Tower content from Strapi:", err)
        setError(errorMsg)
        setPageData(null)
        setHeroContent(null)
        setOverviewContent(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchContent()
  }, [])

  if (isLoading) {
    return (
      <main className="min-h-screen">
        <HeroSkeleton />
        <OverviewSkeleton />
      </main>
    )
  }

  if (error) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Unable to Load Content</h1>
          <p className="text-gray-700 mb-6">{error}</p>
          <p className="text-sm text-gray-500">Please check if Strapi is running at {STRAPI_URL}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </main>
    )
  }

  if (!pageData) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">No Content Available</h1>
          <p className="text-gray-600">Please refresh the page or contact support.</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen">
      <Hero content={heroContent} />
      <Overview content={overviewContent} />
      <VisualTour
        heading={pageData?.visualTourHeading}
        exteriorImages={pageData?.exteriorImages}
        interiorImages={pageData?.interiorImages}
        amenitiesImages={pageData?.amenitiesImages}
      />
      <CallToAction
        badge={pageData?.ctaBadge}
        heading={pageData?.ctaHeading}
        description1={pageData?.ctaDescription1}
        description2={pageData?.ctaDescription2}
        pdfUrl={overviewContent?.brochurePdf}
      />
      <FloorPlans
        heading={pageData?.floorPlansHeading}
        description={pageData?.floorPlansDescription}
        tabs={pageData?.floorPlanTabs}
      />
      <Location
        tagline={pageData?.locationTagline}
        heading={pageData?.locationHeading}
        subheading={pageData?.locationSubheading}
        mapEmbed={pageData?.locationMapEmbed}
        directionUrl={pageData?.locationDirectionUrl}
        items={pageData?.locationItems}
        stats={pageData?.locationStats}
      />
      <Amenities
        tagline={pageData?.amenitiesTagline}
        heading={pageData?.amenitiesHeading}
        amenities={pageData?.amenities}
      />
      <ContactForm bgImage={resolveMedia(pageData?.contactBgImageFile, pageData?.contactBgImage) || "/modern-luxury-apartment-building-exterior-at-night.jpg"} />
      <StickyFooter
        items={pageData?.stickyFooterItems}
        whatsappUrl={pageData?.whatsappUrl}
        phoneUrl={pageData?.phoneUrl}
      />
    </main>
  )
}
