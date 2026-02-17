"use client"

import { useEffect, useState } from "react"
import { Hero } from "@/components/treppan-living-prive/hero"
import { ResortLiving } from "@/components/treppan-living-prive/resort-living"
import { AvailableUnits } from "@/components/treppan-living-prive/available-units"
import { TreppanLivingFeatures } from "@/components/treppan-living-prive/treppan-living-features"
import { AlaCarteServices } from "@/components/treppan-living-prive/alacarte-services"
import { CoreServices } from "@/components/treppan-living-prive/core-services"
import { VisualTour } from "@/components/treppan-living-prive/visual-tour"
import { CallToAction } from "@/components/treppan-living-prive/call-to-action"
import { AmenitiesGallery } from "@/components/treppan-living-prive/amenities-gallery"
import { Amenities } from "@/components/treppan-living-prive/amenities"
import { FloorPlans } from "@/components/treppan-living-prive/floor-plans"
import { Location } from "@/components/treppan-living-prive/location"
import { ContactForm } from "@/components/treppan-living-prive/contact-form"
import StickyFooter from "@/components/treppan-living-prive/sticky-footer"
import { HeroSkeleton, OverviewSkeleton } from "@/components/treppan-living-prive/skeletons"
import {
  HeroContent,
  OverviewContent,
  defaultHeroContent,
  defaultOverviewContent,
} from "@/lib/strapi"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337"

// Resolve uploaded Strapi media or fall back to the CMS string / hardcoded default
function resolveMedia(media: any, fallback?: string): string | undefined {
  if (media?.url) {
    const u = media.url as string
    return u.startsWith("http") ? u : `${STRAPI_URL}${u}`
  }
  return fallback
}

const PRIVE_POPULATE = [
  "populate[hero][populate]=stats",
  "populate[overview][populate]=units",
  "populate[resortLivingFeatures][populate]=*",
  "populate[resortLivingStats][populate]=*",
  "populate[features][populate]=*",
  "populate[coreServices][populate]=*",
  "populate[alacarteServices][populate]=*",
  "populate[alacarteStats][populate]=*",
  "populate[exteriorImages][populate]=*",
  "populate[interiorImages][populate]=*",
  "populate[amenitiesGalleryImages][populate]=*",
  "populate[amenities][populate]=*",
  "populate[floorPlanTabs][populate]=*",
  "populate[locationItems][populate]=*",
  "populate[locationStats][populate]=*",
  // media upload fields
  "populate[heroVideoFile][fields][0]=url",
  "populate[heroEoiBackgroundImageFile][fields][0]=url",
  "populate[logoImageFile][fields][0]=url",
  "populate[brochurePdfFile][fields][0]=url",
  "populate[resortLivingImageFile][fields][0]=url",
  "populate[contactBgImageFile][fields][0]=url",
  // sticky footer
  "populate[stickyFooterItems]=*",
].join("&")

export default function TreppanLivingPriveClientPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null)
  const [overviewContent, setOverviewContent] = useState<OverviewContent | null>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [pageData, setPageData] = useState<any>(null)

  useEffect(() => {
    async function fetchContent() {
      try {
        const pageRes = await fetch(
          `${STRAPI_URL}/api/treppan-living-prive-page?${PRIVE_POPULATE}`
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
        if (data.hero) setHeroContent(data.hero)
        if (data.overview) setOverviewContent(data.overview)
        setError(null)
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : "Unknown error fetching content"
        console.error("Error fetching Treppan Living Prive content from Strapi:", err)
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
      <Hero
        content={heroContent}
        videoUrl={resolveMedia(pageData?.heroVideoFile, pageData?.heroVideoUrl)}
        heroImageUrl={resolveMedia(pageData?.heroEoiBackgroundImageFile, pageData?.heroEoiBackgroundImage)}
        logoUrl={resolveMedia(pageData?.logoImageFile, pageData?.logoImage)}
        pdfUrl={resolveMedia(pageData?.brochurePdfFile, pageData?.brochurePdf)}
      />
      <ResortLiving
        tagline={pageData?.resortLivingTagline}
        heading={pageData?.resortLivingHeading}
        description1={pageData?.resortLivingDescription1}
        description2={pageData?.resortLivingDescription2}
        description3={pageData?.resortLivingDescription3}
        image={resolveMedia(pageData?.resortLivingImageFile, pageData?.resortLivingImage) || "/john-treppan-living.webp"}
        imageCaption={pageData?.resortLivingImageCaption}
        priceText={pageData?.resortLivingPriceText}
        features={pageData?.resortLivingFeatures}
        stats={pageData?.resortLivingStats}
        pdfUrl={resolveMedia(pageData?.brochurePdfFile, pageData?.brochurePdf) || pageData?.brochurePdf}
      />
      <AvailableUnits content={overviewContent} />
      <TreppanLivingFeatures
        tagline={pageData?.featuresTagline}
        heading={pageData?.featuresHeading}
        features={pageData?.features}
      />
      <CoreServices
        tagline={pageData?.coreServicesTagline}
        heading={pageData?.coreServicesHeading}
        description={pageData?.coreServicesDescription}
        services={pageData?.coreServices}
      />
      <AlaCarteServices
        tagline={pageData?.alacarteTagline}
        heading={pageData?.alacarteHeading}
        description={pageData?.alacarteDescription}
        services={pageData?.alacarteServices}
        stats={pageData?.alacarteStats}
      />
      <VisualTour
        heading={pageData?.visualTourHeading}
        exteriorImages={pageData?.exteriorImages}
        interiorImages={pageData?.interiorImages}
      />
      <CallToAction
        badge={pageData?.ctaBadge}
        heading={pageData?.ctaHeading}
        description1={pageData?.ctaDescription1}
        description2={pageData?.ctaDescription2}
        pdfUrl={resolveMedia(pageData?.brochurePdfFile, pageData?.brochurePdf)}
      />
      <AmenitiesGallery
        tagline={pageData?.amenitiesGalleryTagline}
        heading={pageData?.amenitiesGalleryHeading}
        subheading={pageData?.amenitiesGallerySubheading}
        images={pageData?.amenitiesGalleryImages}
      />
      <FloorPlans
        tagline={pageData?.floorPlansTagline}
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
      <div id="eoi-form">
        <ContactForm bgImage={resolveMedia(pageData?.contactBgImageFile, pageData?.contactBgImage) || "/modern-luxury-apartment-building-exterior-at-night.jpg"} />
      </div>
      <StickyFooter
        items={pageData?.stickyFooterItems}
        whatsappUrl={pageData?.whatsappUrl}
        phoneUrl={pageData?.phoneUrl}
      />
    </main>
  )
}
