"use client"

import { Plus } from "lucide-react"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"

interface AmenitiesProps {
  tagline?: string
  heading?: string
  amenities?: { name: string; icon?: string }[]
}

export function Amenities({
  tagline = "Features & Amenities",
  heading = "40+ Amenities for Wellness, Comfort and Ease",
  amenities: amenitiesProp,
}: AmenitiesProps) {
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

  const amenitiesList = [
    "Pool",
    "Aqua Gym",
    "Endless Pool",
    "Water Loungers",
    "Sun Beds",
    "Cabanas",
    "BBQ Seating",
    "Hangout Area",
    "Working Pods",
    "Club House",
    "Misting Majlis",
    "Green House Cafe",
    "Gym",
    "Outdoor Gym",
    "Steam",
    "Sauna",
    "Hot Plunge",
    "Cryotherapy",
    "Hyperbaric Chamber",
    "Massage Bed",
    "Red Light Therapy",
    "Kids Pool",
    "Kids Adventure Wall",
    "Kids Play Area",
    "Zip Lines",
    "Sand Pit Playground",
    "Infinity Pool",
    "Roof Top Water Lounger",
    "Open Shower",
    "Roof Deck Sun Beds",
  ]

  // Helper to map amenity name to icon file name from New Icons folder
  function getAmenityIcon(amenity: string): string {
    const map: Record<string, string> = {
      "Pool": "Icons_png_splash pool.svg",
      "Aqua Gym": "Icons_png_Aqua Gym.svg",
      "Endless Pool": "Icons_png_Infinity swimming pool.svg",
      "Water Loungers": "Icons_png_Poolside Deck.svg",
      "Sun Beds": "Icons_png_Poolside Deck.svg",
      "Cabanas": "Icons_png_Cabana seating.svg",
      "BBQ Seating": "Icons_png_BBQ Pits.svg",
      "Hangout Area": "Icons_png_Poolside Deck.svg",
      "Working Pods": "Icons_png_Working Pod.svg",
      "Club House": "Icons_png_Clubhouse .svg",
      "Misting Majlis": "Icons_png_Majlis.svg",
      "Green House Cafe": "Icons_png_Greenhouse cafe.svg",
      "Gym": "Icons_png_Indoor Gym.svg",
      "Outdoor Gym": "Icons_png_Outdoor Gym.svg",
      "Steam": "Icons_png_Steam RVoom.svg",
      "Sauna": "Icons_png_Himalayan Salt brick sauna.svg",
      "Hot Plunge": "Icons_png_Cold Plunge.svg",
      "Cryotherapy": "Icons_png_Cryotherapy.svg",
      "Hyperbaric Chamber": "Icons_png_Hyperbaric Oxygen Therapy.svg",
      "Massage Bed": "Icons_png_Massage Bed.svg",
      "Red Light Therapy": "Icons_png_Red Light Therapy.svg",
      "Kids Pool": "Icons_png_Kids pool icon.svg",
      "Kids Adventure Wall": "Icons_png_Kids adventure wall.svg",
      "Kids Play Area": "Icons_png_Kids Play Area.svg",
      "Zip Lines": "Icons_png_Skating loop.svg",
      "Sand Pit Playground": "Icons_png_Sand Pit Playground.svg",
      "Infinity Pool": "Icons_png_Infinity swimming pool.svg",
      "Roof Top Water Lounger": "Icons_png_Rooftop sea view infinity pool.svg",
      "Open Shower": "Icons_png_Open Shower.svg",
      "Roof Deck Sun Beds": "Icons_png_Poolside Deck.svg",
    }
    return map[amenity] || "Icons_png-07.svg"
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-32 bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0a0a0a] text-white overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="absolute top-1/4 left-10 w-96 h-96 bg-[#DAAA97]/10 rounded-[4px] blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#334058]/10 rounded-[4px] blur-3xl animate-pulse-slow animation-delay-700" />

      <div className="container mx-auto px-6 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#DAAA97]/15 border border-[#DAAA97]/30 mb-6 backdrop-blur-sm">
            <div className="w-1.5 h-1.5 rounded-full bg-[#DAAA97] animate-pulse" />
            <span className="text-xs sm:text-sm font-semibold text-[#DAAA97] uppercase tracking-widest">{tagline}</span>
          </div>
        </div>

        <section>
          <h2
            className={`text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-16 leading-tight transition-all duration-1000 delay-100 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <span className="text-white">{heading}</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 max-w-6xl mx-auto">
            {/* Amenities List */}
            {(amenitiesProp ?? amenitiesList.map(a => ({ name: a, icon: `/New Icons/${getAmenityIcon(a)}` }))).map((amenity, index) => (
              <div
                key={index}
                className={`group relative p-6 rounded-[4px] hover:bg-white/10 border border-white/10 hover:border-[#DAAA97]/50 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#DAAA97]/20 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                  }`}
                style={{ transitionDelay: `${200 + index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#DAAA97]/0 to-[#DAAA97]/10 rounded-[4px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative flex items-center gap-4">
                  <div className="p-2 rounded-[4px] bg-[#DAAA97]/10 group-hover:bg-[#DAAA97]/20 transition-colors duration-300 flex items-center justify-center">
                    <Image
                      src={amenity.icon || "/New Icons/Icons_png-07.svg"}
                      alt={amenity.name + " icon"}
                      width={28}
                      height={28}
                      className="group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-white/90 group-hover:text-white font-medium transition-colors duration-300">
                    {amenity.name}
                  </span>
                </div>
              </div>
            ))}

            {/* --- NEW: "& Many More" Card --- */}
            <div
              className={`group relative p-6 rounded-[4px] hover:bg-white/10 border border-white/10 hover:border-[#DAAA97]/50 cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#DAAA97]/20 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${200 + amenitiesList.length * 50}ms` }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-[#DAAA97]/0 to-[#DAAA97]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative flex items-center gap-4">
                <div className="p-2 rounded-[4px] bg-[#DAAA97]/10 group-hover:bg-[#DAAA97]/20 transition-colors duration-300 flex items-center justify-center h-[44px] w-[44px]"> {/* Fixed dimensions to match icon container size */}
                  <Plus className="w-7 h-7 text-[#e2a793] group-hover:scale-110 transition-transform duration-300" />
                </div>
                <span className="text-white/90 group-hover:text-white font-medium transition-colors duration-300">
                  & Many More
                </span>
              </div>
            </div>

          </div>
        </section>
      </div>
    </section>
  )
}