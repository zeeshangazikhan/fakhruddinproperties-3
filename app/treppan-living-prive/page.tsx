import type { Metadata } from "next"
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
import { HeroContent, defaultOverviewContent } from "@/lib/strapi"

export const metadata: Metadata = {
  title: "Treppan Living Privé | Luxury Wellness Residence by Fakhruddin Properties",
  description: "A fully serviced wellness residence designed for balanced living, smart-home ease, and everyday comfort near the beach. Explore amenities, floor plans, and available units.",
  themeColor: "#ffffff",
};

const heroContent: HeroContent = {
  tagline: 'Treppan Living Privé',
  title: 'Treppan Living Privé',
  subtitle: '',
  description:
    'A fully serviced wellness residence by Fakhruddin Properties, designed for balanced living, smart-home ease, and everyday comfort near the beach.',
  buttonText: 'Contact Us',
  stats: [],
}

export default function TreppanLivingPriveLanding() {
  const overviewContent = defaultOverviewContent;

  return (
    <main className="min-h-screen">
      <Hero content={heroContent} />
      <ResortLiving />
      <AvailableUnits content={overviewContent} />
      <TreppanLivingFeatures />
      <CoreServices />
      <AlaCarteServices />
   
      <VisualTour />
      <CallToAction />
      <AmenitiesGallery />
      <FloorPlans />
      <Location />
      <Amenities />
      <div id="eoi-form">
        <ContactForm />
      </div>
      <StickyFooter />
    </main>
  )
}
