"use client"
import { useEffect, useState } from "react"
import { Hero } from "@/components/treppan-living-prive/hero"
import { Overview } from "@/components/treppan-living-prive/overview"
import { EOIForm } from "@/components/treppan-living-prive/eoi-form"
import { PageSkeleton } from "@/components/treppan-living-prive/skeletons"
import {
  HeroContent,
  OverviewContent,
  EOIFormContent,
  defaultHeroContent,
  defaultOverviewContent,
  defaultEOIFormContent,
} from "@/lib/strapi"

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

export default function EoiTreppanClient() {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [heroContent, setHeroContent] = useState<HeroContent | null>(null)
  const [overviewContent, setOverviewContent] = useState<OverviewContent | null>(null)
  const [eoiContent, setEoiContent] = useState<EOIFormContent | null>(null)

  useEffect(() => {
    async function fetchContent() {
      try {
        const pageRes = await fetch(
          `${STRAPI_URL}/api/eoi-treppan-living-prive-page?populate[hero][populate]=stats&populate[overview][populate]=units&populate[eoiForm][populate]=developerInfo,eoiSteps,downPaymentOptions,unitNumberOptions,salesManagers,formSections`
        )

        if (!pageRes.ok) {
          throw new Error(`Failed to fetch: ${pageRes.status} ${pageRes.statusText}`)
        }

        const pageData = await pageRes.json()

        if (!pageData?.data) {
          throw new Error("No data returned from Strapi")
        }

        if (pageData?.data?.hero) {
          setHeroContent(pageData.data.hero)
        }
        if (pageData?.data?.overview) {
          setOverviewContent(pageData.data.overview)
        }
        if (pageData?.data?.eoiForm) {
          const data = pageData.data.eoiForm as EOIFormContent
          if (data.developerInfo) {
            data.developerName = data.developerInfo.name
            data.developerAddress = data.developerInfo.address
            data.developerTel = data.developerInfo.telephone
            data.developerEmail = data.developerInfo.email
            data.reraNumber = data.developerInfo.reraNumber
          }
          setEoiContent(data)
        }
        setError(null)
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : "Unknown error fetching content"
        console.error('Error fetching content from Strapi:', err)
        setError(errorMsg)
        setHeroContent(null)
        setOverviewContent(null)
        setEoiContent(null)
      } finally {
        setIsLoading(false)
      }
    }

    fetchContent()
  }, [])

  if (isLoading) {
    return <PageSkeleton />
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

  if (!heroContent || !overviewContent || !eoiContent) {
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
      <Hero content={heroContent} isEOIPage={true} />
      <Overview content={overviewContent} isEOIPage={true} />
      <div id="eoi-form">
        <EOIForm content={eoiContent} />
      </div>
    </main>
  )
}
