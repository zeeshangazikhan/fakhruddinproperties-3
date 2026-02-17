"use client"

import { useEffect, useRef, useState } from "react"
import { Modal } from "./form-modals/common-form-modal"

interface ResortLivingProps {
  tagline?: string
  heading?: string
  description1?: string
  description2?: string
  description3?: string
  image?: string
  imageCaption?: string
  priceText?: string
  features?: { icon: string; title: string; description?: string }[]
  stats?: { value: string; label: string }[]
  pdfUrl?: string
}

export function ResortLiving({
  tagline = "A Wellness Home",
  heading = "With Resort Living Built In",
  description1 = "Treppan Living Privé is a residential project by Fakhruddin Properties, designed for people who want comfort, privacy, and a calmer pace of living.",
  description2 = "It brings together 46 amenities and biohacking-focused experiences, so wellness feels close, easy, and part of daily routine.",
  description3 = "Homes are supported by clean indoor air, mineralised drinking water, AI-enabled features, and service-led operations.",
  image = "/john-treppan-living.webp",
  imageCaption = "Experience Wellness Living",
  priceText = "Price To Be Announced",
  features: featuresProp,
  stats: statsProp,
  pdfUrl = "/Treppan-Living-Prive-Brochure.pdf",
}: ResortLivingProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const features = featuresProp ?? [
    { icon: "/New Icons/Icons_png_Infinity swimming pool.svg", title: "Prime Location", description: "Beachside living" },
    { icon: "/New Icons/Icons_png_Majlis.svg", title: "Luxury Experience", description: "5-star standards" },
    { icon: "/New Icons/Icons_png_Clubhouse .svg", title: "Premium Architecture", description: "Modern design" },
    { icon: "/New Icons/Icons_png_Meditation Pod.svg", title: "5 Star Living", description: "Resort lifestyle" },
    { icon: "/New Icons/Icons_png_Working Pod.svg", title: "Classy Amenities", description: "46+ facilities" },
    { icon: "/New Icons/Icons_png_Meditation Zone.svg", title: "Cohesive Community", description: "Wellness focused" },
  ]

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 overflow-hidden bg-[#334058]"
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-[#DAAA97]/20 via-[#DAAA97]/10 to-transparent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-gradient-to-tl from-[#DAAA97]/15 via-[#DAAA97]/5 to-transparent rounded-full blur-3xl translate-x-1/3 translate-y-1/3" />
        
        {/* Decorative Lines */}
        <div className="absolute top-20 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#DAAA97]/20 to-transparent" />
        <div className="absolute bottom-20 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#DAAA97]/20 to-transparent" />
        
        {/* Floating Elements - Pure CSS Decorations */}
        <div className="absolute top-1/4 right-10 md:right-20 w-8 h-8 border border-[#DAAA97]/20 rounded-full animate-pulse" style={{ animationDuration: '3s' }} />
        <div className="absolute bottom-1/4 left-10 md:left-20 w-8 h-8 border border-[#DAAA97]/20 rounded-full animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-1/2 right-1/4 w-6 h-6 border border-[#DAAA97]/15 rounded-full animate-spin" style={{ animationDuration: '20s' }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Main Content */}
        <div className="max-w-7xl mx-auto">
          {/* Two Column Layout - Content Left, Image Right */}
          <div className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            
            {/* Left - Content */}
            <div className="space-y-6 order-2 lg:order-1">
              {/* Header */}
              <div>
                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DAAA97]/15 border border-[#DAAA97]/30 mb-6 backdrop-blur-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#DAAA97] animate-pulse" />
                  <span className="text-xs sm:text-sm font-semibold text-[#DAAA97] uppercase tracking-widest">{tagline}</span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-4">
                  {heading}
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-[#DAAA97] via-[#DAAA97]/60 to-transparent" />
              </div>

              {/* Description */}
              <div className="space-y-4">
                <p className="text-white/80 text-base md:text-lg leading-relaxed">
                  {description1}
                </p>
                <p className="text-white/70 text-base md:text-lg leading-relaxed">
                  {description2}
                </p>
                <p className="text-white/70 text-base md:text-lg leading-relaxed">
                  {description3}
                </p>
              </div>

              {/* Price & CTA */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-6 border-t border-white/10">
                <div>
                  <p className="text-xl sm:text-2xl font-semibold text-white">{priceText}</p>
                </div>
                <Modal title="Download Brochure" pdfUrl={pdfUrl} />
              </div>
            </div>

            {/* Right - Highlighted Image */}
            <div className={`order-1 lg:order-2 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}>
              <div className="relative">
                {/* Decorative Glow Behind Image */}
                <div className="absolute -inset-4 bg-gradient-to-r from-[#DAAA97]/30 via-[#DAAA97]/20 to-[#DAAA97]/30 rounded-3xl blur-2xl opacity-60" />
                
                {/* Image Container */}
                <div className="relative group">
                  {/* Decorative Frame */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#DAAA97] via-[#DAAA97]/60 to-[#DAAA97] rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Main Image */}
                  <div className="relative rounded-xl overflow-hidden">
                    <img
                      src={image}
                      alt="Treppan Living Privé - A Wellness Home"
                      className="w-full h-auto object-cover rounded-xl"
                    />
                    
                    {/* Subtle Overlay Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#334058]/40 via-transparent to-transparent pointer-events-none" />
                    
                    {/* Corner Accents */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 w-6 h-6 sm:w-8 sm:h-8 border-l-2 border-t-2 border-[#DAAA97] rounded-tl-lg opacity-80" />
                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 border-r-2 border-t-2 border-[#DAAA97] rounded-tr-lg opacity-80" />
                    <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 w-6 h-6 sm:w-8 sm:h-8 border-l-2 border-b-2 border-[#DAAA97] rounded-bl-lg opacity-80" />
                    <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 w-6 h-6 sm:w-8 sm:h-8 border-r-2 border-b-2 border-[#DAAA97] rounded-br-lg opacity-80" />
                  </div>
                </div>
                
                {/* Caption Badge */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 sm:px-6 py-2 bg-[#334058] border border-[#DAAA97]/40 rounded-full shadow-lg">
                  <p className="text-xs sm:text-sm text-[#DAAA97] font-semibold whitespace-nowrap">{imageCaption}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid - Below */}
          <div className={`mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group relative p-4 sm:p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-[#DAAA97]/40 hover:bg-[#DAAA97]/10 transition-all duration-500 text-center"
                style={{ transitionDelay: `${400 + idx * 80}ms` }}
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#DAAA97]/0 to-[#DAAA97]/0 group-hover:from-[#DAAA97]/10 group-hover:to-transparent transition-all duration-500" />
                
                <div className="relative z-10">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#DAAA97]/20 to-[#DAAA97]/5 flex items-center justify-center mb-3 mx-auto group-hover:scale-110 transition-transform duration-300">
                    <img src={feature.icon} alt={feature.title} className="w-5 h-5 sm:w-6 sm:h-6 object-contain" />
                  </div>
                  <h3 className="text-white font-semibold text-xs sm:text-sm mb-1">{feature.title}</h3>
                  <p className="text-white/50 text-[10px] sm:text-xs">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Stats */}
          <div className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-1000 delay-500 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            {(statsProp ?? [
              { value: "46+", label: "Premium Amenities" },
              { value: "24/7", label: "Concierge Service" },
              { value: "100%", label: "Wellness Focused" },
              { value: "5★", label: "Living Standard" },
            ]).map((stat, idx) => (
              <div key={idx} className="text-center p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#DAAA97]/30 transition-all duration-300">
                <p className="text-2xl sm:text-3xl font-bold text-[#DAAA97] mb-1">{stat.value}</p>
                <p className="text-xs sm:text-sm text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
