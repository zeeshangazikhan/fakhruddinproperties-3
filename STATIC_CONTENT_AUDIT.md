# Comprehensive Static/Hardcoded Content Audit

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [Current Strapi Schema (What's Already in CMS)](#2-current-strapi-schema)
3. [Tower Components Audit (`components/`)](#3-tower-components)
4. [Prive Components Audit (`components/treppan-living-prive/`)](#4-prive-components)
5. [EOI/Prive Components Audit (`prive-components/`)](#5-eoi-prive-components)
6. [Shared / Cross-Cutting Hardcoded Content](#6-shared-content)
7. [Bugs & Misconfigurations Found](#7-bugs-found)
8. [New Strapi Fields/Components Needed](#8-new-strapi-fields)
9. [Priority Ranking](#9-priority-ranking)

---

## 1. Executive Summary

This project has **three page variants** built with Next.js, backed by Strapi CMS:

| Page | Route | Component Dir | Status |
|------|-------|---------------|--------|
| Treppan Tower | `/treppan-tower` | `components/` | Hero + Overview use Strapi; 13 other sections fully hardcoded |
| Treppan Living Privé | `/treppan-living-prive` | `components/treppan-living-prive/` | Hero + Overview + EOI use Strapi; 15 other sections fully hardcoded |
| EOI Privé (duplicate) | `/eoi-treppan-living-prive` | `prive-components/` | Identical to above; same issues |

**Current Strapi coverage: ~15% of content.** Only Hero, Overview, and EOI Form sections use CMS data. Everything else is hardcoded.

### Integration IDs (hardcoded everywhere)
- **HubSpot Portal**: `49053274`
- **HubSpot Form (main contact)**: `4409cad0-4c2d-4fd2-9482-25315148f96f`
- **HubSpot Form (meeting/interest)**: `afc90f6a-759d-44b9-9420-38e62a1ee22a`
- **HubSpot Form (legacy embed)**: `09a128eb-2ba8-4163-b316-9d7e8d6a07cb`
- **Google Ads Conversion**: `AW-17840114502/A1p3COiJ2tkbEMaW6rpC`

---

## 2. Current Strapi Schema

### Page Content Types (Single Types)

**treppan-tower-page** → `hero` (tower-hero-content) + `overview` (tower-overview-content)

**treppan-living-prive-page** → `hero` (hero-content) + `overview` (overview-content)

**eoi-treppan-living-prive-page** → `hero` (hero-content) + `overview` (overview-content) + `eoiForm` (eoi-form-content)

### Shared Components

| Component | Fields |
|-----------|--------|
| `shared.tower-hero-content` | title, subtitle, backgroundImage, brochurePdf, stats[] |
| `shared.tower-overview-content` | sectionTitle, heroImage, welcomeLine1/2, descriptionCard1/2, featuresTitle, features[], startingFromLabel, startingPrice, startingPriceGlobal, priceCaption, brochurePdf, paymentPlan* (8 fields) |
| `shared.tower-feature` | title, desc, icon (enum) |
| `shared.hero-content` | tagline, title, subtitle, description, buttonText, stats[] |
| `shared.overview-content` | sectionTitle, totalUnitsLabel, totalUnits, projectName, units[] |
| `shared.unit-item` | title, size, count, price |
| `shared.stat-item` | value, label |
| `shared.eoi-form-content` | sectionTitle, depositAmount, depositDescription, developerInfo, eoiSteps[], processDescription, unitAllocationNote, refundNote, termsAndConditions, downPaymentOptions[], unitNumberOptions[], salesManagers[], formSections[] |
| `shared.developer-info` | name, address, telephone, email, reraNumber, logo |
| `shared.eoi-step` | step, order |
| `shared.dropdown-option` | value, label, isDefault |
| `shared.sales-manager` | name, email, phone, isActive |
| `shared.form-section` | title, subtitle, icon (enum), order |

---

## 3. Tower Components (`components/`)

### 3.1 hero.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** title, subtitle, backgroundImage, brochurePdf, stats  
**Still hardcoded (fallback defaults in `lib/tower-strapi.ts`):**

| Content | Value |
|---------|-------|
| Default title | `"Treppan Tower"` |
| Default subtitle | `"Step Inside A Tranquil Retreat in the Heart of JVT"` |
| Default backgroundImage | `"/treppantower-hero-banner.jpg"` |
| Default brochurePdf | `"/Treppan-Tower-Brochure.pdf"` |
| Default stats | `[{G+5P+14, Storeys}, {JVT, Prime Location}, {AED 1.15M, Starting Price}]` |
| Global stats variant | Starting Price = `"$ 313K"` |

### 3.2 overview.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** sectionTitle, heroImage, welcomeLines, descriptions, features, startingPrice, paymentPlan, brochurePdf  
**Still hardcoded (fallback defaults in `lib/tower-strapi.ts`):**

| Content | Value |
|---------|-------|
| Default sectionTitle | `"A Haven of Curated Urban Living"` |
| Default heroImage | `"/treppan-tower-overview.webp"` |
| 2 welcome line texts | Long marketing copy |
| 2 description card texts | Long marketing copy |
| 6 features | Wellness Focus, Infinity Pool..., Premium Location, Smart Design, Nature Integration, Longevity Living |
| Starting price | `"AED 1.15M"` / `"$ 313K"` (global) |
| Payment plan | `60/40` |
| Brochure PDF | `"/Treppan-Tower-Brochure.pdf"` |

### 3.3 amenities.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Section title | `"A Lifestyle Enriched by Exceptional Amenities"` |
| Badge text | `"Features & Amenities"` |
| Amenities list | **14 items**: Infinity Pool, Gym, Outdoor Calisthenics, Yoga Deck, Greenhouse Cafe, Kids Play Area, Outdoor Theatre, Party Deck, Barbeque, Pergola Seating, Library, Green Lounge, Swimming Pool, Kids Pool |
| Icon mapping | 14 entries mapping to `/aminities/*.svg` paths |

### 3.4 visual-tour.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Explore Treppan Tower"` |
| Tab labels | `"Exterior"`, `"Interior"`, `"Amenities"` |
| Exterior images | **7 items**: `/Treppan-Tower-exterior-{1-7}.webp` |
| Interior images | **9 items**: `/Treppan-Tower-interior-{1-9}.webp` |
| Amenities images | **7 items**: `/Treppan-Tower-amenities-{1-7}.webp` |

### 3.5 call-to-action.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Badge | `"UAE's First Longevity Living Community"` |
| Heading | `"Ready to Experience Treppan Tower?"` |
| 2 description paragraphs | Marketing text about sustainable living, amenities |
| PDF URL | `"/Treppan-Tower-Brochure.pdf"` |

### 3.6 floor-plans.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Discover the Floor Plans"` |
| Description | `"1–3 bedroom residences..."` |
| Tab labels | `"1 Bedroom"`, `"2 Bedroom"`, `"3 Bedroom"` |
| 1-Bed images | **5 items**: `/treppan-tower-1-bed-{1-5}.webp` |
| 2-Bed images | **4 items**: `/treppan-tower-2-bed-{1-4}.webp` |
| 3-Bed images | **4 items**: `/treppan-tower-3-bed-{1-4}.webp` |
| Table data | `1 Bedroom: 628-1,165 sq.ft.`, `2 Bedroom: 1,028-1,571 sq.ft.`, `3 Bedroom Skyvilla: 2,640-2,915 sq.ft.` |

### 3.7 location.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Centre of Dubai with Seamless Connectivity"` |
| Description | Long marketing text about JVT location |
| Landmarks | **5 items** with name/time/distance + SVG icons from `/location/landmark/*.svg` |
| Amenities | **5 items** with SVG icons from `/location/amenities/*.svg` |
| Transport | **5 items** with SVG icons from `/location/transport/*.svg` |
| Google Maps embed URL | Full embed URL with coordinates for JVT |
| Google Maps link | `"https://maps.app.goo.gl/TVYyzVARqRdYdWdf6"` |
| Quick stats | Beach 12min, Airport 22min, Business Bay 28min |

### 3.8 contact-form.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| HubSpot Portal ID | `"49053274"` |
| HubSpot Form ID | `"4409cad0-4c2d-4fd2-9482-25315148f96f"` |
| Persona field | `"sales_contact_type"` |
| Personas | `["Buyer", "Broker"]` |
| Heading | `"Request Call Back"` |
| Subheading | `"Our team will contact you within 24 hours"` |
| Badge | `"Get In Touch"` |
| Background image | `"/modern-luxury-apartment-building-exterior-at-night.jpg"` |
| Trust badges | `["🔒 Secure & Confidential", "⚡ Quick Response", "🎯 Expert Guidance"]` |

### 3.9 sticky-footer.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Logo | `"/fakhruddin-logo.webp"` |
| Text line 1 | `"1, 2 & 3 BR Furnished Residences"` |
| Text line 2 | `"Starting from AED 1.15M"` / `"$ 313K"` (global) |
| Text line 3 | `"60/40 post handover payment plan"` |
| WhatsApp | `"https://wa.me/9718005253"` |
| Phone | `"tel:+9718005253"` |

### 3.10 header.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Logo | `"/fakhruddin-properties-logo.jpg"` |
| Nav items | About Us, Projects, Media Center, Contact Us (all anchor links) |
| Phone | `"800 5253"` / `"tel:+9718005253"` |

### 3.11 footer.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Logo | `"/fakhruddin-properties-logo-white.jpg"` |
| Phone | `"800 5253"` |
| Social links | Facebook, Instagram, LinkedIn, YouTube (all `href="#"` — incomplete) |

### 3.12 download-brochure-modal.tsx / modal2.tsx / modal3.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| HubSpot Portal | `"49053274"` |
| HubSpot Form | `"4409cad0-4c2d-4fd2-9482-25315148f96f"` |
| Google Ads conversion | `"AW-17840114502/A1p3COiJ2tkbEMaW6rpC"` |
| Default PDF | `"/Treppan-Tower-Brochure.pdf"` (modal2/3) |
| Download filename | `"Treppan-Tower-Brochure.pdf"` |
| Heading | `"Download Brochure"` |

### 3.13 download-floorplan-modal.tsx ❌ FULLY HARDCODED (old version commented out, uses ContactForm now)

| Content Type | Details |
|-------------|---------|
| Default PDF | `"/Treppan-Tower-Colored-Floor-Plans.pdf"` |

### 3.14 form-modals/book-meeting-modal.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| HubSpot Portal | `"49053274"` |
| HubSpot Form | `"afc90f6a-759d-44b9-9420-38e62a1ee22a"` |
| Heading | `"Book a Meeting"` |
| Subheading | `"Schedule a call with our team."` |

### 3.15 form-modals/express-interest-modal.tsx ❌ FULLY HARDCODED
Identical structure to book-meeting-modal.tsx (same form ID)

### 3.16 form-modals/register-interest-modal.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Register Interest"` |
| Subheading | `"We will get back to you soon."` |
| Same HubSpot form as above |

---

## 4. Prive Components (`components/treppan-living-prive/`)

### 4.1 hero.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** tagline, title, subtitle, description, buttonText, stats  
**Still hardcoded:**

| Content Type | Details |
|-------------|---------|
| Video URL | `/video/Treppan%20Living%20Priv%C3%A9%20-%20Fakhruddin%20Properties.mp4` |
| EOI background | `/treppan-living-prive-images/treppan-living-prive-hero.webp` |
| SVG logo | `/treppan-living-prive-svg2.svg` |
| Brochure PDF | `/Treppan-Living-Prive-Brochure.pdf` |
| Default subtitle | `"Expression of Interest"` (from lib/strapi.ts defaults) |

### 4.2 overview.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** sectionTitle, totalUnits, totalUnitsLabel, projectName, units  
**Still hardcoded:**

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"A Wellness Home"` |
| Section heading | `"With Resort Living Built In"` |
| 3 description paragraphs | Marketing text about Treppan Living Privé |
| Price text | `"Price To Be Announced"` |
| 6 feature boxes | Prime Location, Inspired For Luxury Experience, Premium Architecture, 5 Star Life Standard, Classy Spaces & Amenities, Cohesive Life Humanitarian Community (with Lucide icons) |

### 4.3 available-units.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** sectionTitle, units (title/size/count/price)  
**Still hardcoded:**

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"Choose Your Home"` |
| Default units | `[{1 Bed Suite, 1028-1103 sqft, 20 units}, {2 Bed Suite, 1617-2127 sqft, 43 units}, {4 Bed Penthouse, 3592-3647 sqft, 2 units}]` |
| Icon mapping | `1 Bed Suite → Home, 2 Bed Suite → Building2, 4 Bed Penthouse → Castle` |

### 4.4 resort-living.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"A Wellness Home"` |
| Heading | `"With Resort Living Built In"` |
| 3 description paragraphs | Marketing text about Fakhruddin Properties |
| Price | `"Price To Be Announced"` |
| 6 features | icon paths from `/New Icons/*.svg` + labels (Indoor Air Quality, Mineralised Drinking Water, etc.) |
| 4 bottom stats | `[46+ Premium Amenities, 24/7 Concierge Service, 100% Wellness Focused, 5★ Living Standard]` |
| Image | `/john-treppan-living.webp` |
| Brochure PDF | `/Treppan-Living-Prive-Brochure.pdf` |

### 4.5 treppan-living-features.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"Smart Living"` |
| Heading | `"Treppan Living Features"` |
| 8 features | Each with icon path (`/New Icons/*.svg`), title, and description paragraph |
| Feature titles | AI-Enabled Smart Homes, Purest Indoor Air Quality, Mineralised Drinking Water, Efficient Waste Management, Radiant Cooled Greenhouse Cafe, Master Control Mobile App, Robot Delivery And Facial Access, Service-Led Living |

### 4.6 core-services.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"Included With Every Home"` |
| Heading | `"Core Services"` |
| Description | Long paragraph about serviced community |
| 10 services | 24/7 Security, Common Area Maintenance, Common Area Housekeeping, Utilities for Common Areas, Property Insurance, Residence Bellboy Services, General & Admin Support, Residence Lounge WiFi, Lobby Coffee Machine, Clubhouse/Lounge Staff |

### 4.7 alacarte-services.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"On-Demand"` |
| Heading | `"À La Carte Services"` |
| Description | Marketing paragraph about on-demand services |
| 11 services | Chauffeur Driven Transportation, Private Boating With Captain, In-House Island Transfers, Vehicle Care And Refuelling, In-Residence Maintenance, In-Home Massage Services, Health Consultations, Grocery And Shopping Assistance, Childcare Assistance, Pet Services, 24-Hour Emergency Repair |
| Bottom stats | `"11+ Services", "24/7 Availability", "1 App To Access All"` |

### 4.8 amenities.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"Features & Amenities"` |
| Heading | `"40+ Amenities for Wellness, Comfort and Ease"` |
| 30 amenities | Pool, Aqua Gym, Endless Pool, Water Loungers, Sun Beds, Cabanas, BBQ Seating, Hangout Area, Working Pods, Club House, Misting Majlis, Green House Cafe, Gym, Outdoor Gym, Steam, Sauna, Hot Plunge, Cryotherapy, Hyperbaric Chamber, Massage Bed, Red Light Therapy, Kids Pool, Kids Adventure Wall, Kids Play Area, Zip Lines, Sand Pit Playground, Infinity Pool, Roof Top Water Lounger, Open Shower, Roof Deck Sun Beds |
| Icon mapping | 30 entries mapping to `/New Icons/*.svg` paths |

### 4.9 amenities-gallery.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Eyebrow | `"Premium Living"` |
| Heading | `"Amenities"` |
| Description | `"The unity of innovative technologies and natural motifs in the modern architecture"` |
| 15 gallery images | Each with src, title, subtitle, description from `/treppan-living-prive-images/exterior/*.webp` |

### 4.10 visual-tour.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Explore Treppan Living Prive"` |
| Tab labels | `"Exterior"`, `"Interior"` (2 tabs, no Amenities) |
| Exterior images | **27 items** from `/treppan-living-prive-images/exterior/*.webp` |
| Interior images | **9 items** — ⚠️ Uses Tower images: `/Treppan-Tower-interior-{1-9}.webp` |

### 4.11 call-to-action.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Badge | `"UAE's First Longevity Living Community"` |
| Heading | `"Ready to Experience Treppan Living Prive?"` |
| 2 description paragraphs | Marketing text |
| PDF URL | ⚠️ `"/Treppan-Tower-Brochure.pdf"` — **BUG: Uses Tower PDF instead of Prive PDF!** |

### 4.12 floor-plans.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Explore the Layouts"` |
| Description | `"1, 2, and 4-bedroom residences..."` |
| Tab labels | `"1 Bedroom"`, `"2 Bedroom"`, `"4 Bedroom"` |
| 1-Bed images | ⚠️ Uses Tower images: `/treppan-tower-1-bed-{1-5}.webp` |
| 2-Bed images | ⚠️ Uses Tower images: `/treppan-tower-2-bed-{1-4}.webp` |
| 4-Bed images | ⚠️ Uses Tower 3-bed images: `/treppan-tower-3-bed-{1-4}.webp` |
| Table data | `1 Bedroom: 1,028-1,103 sq.ft.`, `2 Bedroom: 1,617-2,127 sq.ft.`, `4 Bedroom Penthouse: 3,592-3,647 sq.ft.` |

### 4.13 location.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Heading | `"Beachside Address With Everyday City Connections"` |
| Description | Short marketing text |
| Landmarks | **4 items**: Dubai Islands Beach (90sec/500m), Dubai Islands Marina (4min/2.1km), Downtown Dubai and DIFC (20min/21km), Dubai International Airport (23min/21km) |
| Amenities | **6 items**: Waterfront Market, Water sports, Centara Mirage Beach Resort, Dubai Islands Marina, Dubai Islands Mall, Golf Course & Country Club |
| Transport | **5 items**: Gold Souq Metro Station, Jumeirah Street, Sheikh Zayed Road, Sheikh Mohammed Bin Zayed Road, Al Khail Road |
| Google Maps embed URL | For Treppan Serenique Residences (Dubai Islands) |
| Google Maps link | `"https://maps.app.goo.gl/Ra5oUe3sNQrKeu336"` |
| Quick stats | Beach 2min, Downtown 20min, Airport 23min |

### 4.14 contact-form.tsx ❌ FULLY HARDCODED
Identical to Tower contact-form.tsx — same HubSpot config, same form fields, same hardcoded text.

### 4.15 sticky-footer.tsx ❌ FULLY HARDCODED

| Content Type | Details |
|-------------|---------|
| Logo | `"/fakhruddin-logo.webp"` |
| Text line 1 | `"1, 2 & 4 BR Wellness Residences"` |
| Text line 2 | `"Smart Home Technology Enabled"` |
| Text line 3 | `"Resort Living Lifestyle Experience"` |
| WhatsApp | `"https://wa.me/9718005253"` |
| Phone | `"tel:+9718005253"` |

### 4.16 header.tsx ❌ FULLY HARDCODED
Identical to Tower header.tsx.

### 4.17 footer.tsx ❌ FULLY HARDCODED
Identical to Tower footer.tsx.

### 4.18 eoi-form.tsx ✅ PARTIALLY CMS-DRIVEN

**Already from Strapi:** sectionTitle, depositAmount, depositDescription, developerInfo, eoiSteps, processDescription, unitAllocationNote, refundNote, termsAndConditions, downPaymentOptions, unitNumberOptions, salesManagers, formSections  
**Still hardcoded:**

| Content Type | Details |
|-------------|---------|
| Fallback salesManagers | 10 names |
| Fallback downPaymentOptions | `["100%", "50%", "20%"]` |
| Fallback unitNumberOptions | `["1"..."10"]` |
| Preferred Unit options | `["1BR", "2BR", "3BR", "Studio", "Penthouse"]` (always hardcoded, not from Strapi) |
| Section titles (fallback) | "Interested Party", "Unit Preferences", "EOI Value", etc. |
| Section heading | `"Developer Information"` |
| Submit button text | `"Submit Expression of Interest"` |
| Redirect URL | `"/eoi-treppan-living-prive/thank-you"` |

### 4.19 download-brochure-modal*.tsx, form-modals/* ❌ FULLY HARDCODED
Identical to Tower versions. Same HubSpot IDs, same Google Ads conversion, same hardcoded download filenames.

---

## 5. EOI/Prive Components (`prive-components/`)

**These are near-identical copies of `components/treppan-living-prive/`.** Key differences:

| Component | Difference from `components/treppan-living-prive/` |
|-----------|-----------------------------------------------------|
| hero.tsx | Uses different background image for non-EOI: `"/aminities-1.webp"` instead of video. No video playback. Imports `Modal` from `@/components/form-modals/common-form-modal` |
| overview.tsx | Includes the "With Resort Living Built In" text inline. Uses `@/components/download-brochure-modal` import |
| resort-living.tsx | Uses Lucide icons instead of SVG file icons. No image (`/john-treppan-living.webp`). Slightly different layout/copy |
| treppan-living-features.tsx | Uses Lucide icons (Cpu, Wind, Droplets, etc.) instead of SVG file paths |
| amenities.tsx | Uses `/aminities/*.svg` with different icon file mapping (more SVG files) |
| All others | Identical content, same hardcoded values |

**All the same hardcoded content issues apply.**

---

## 6. Shared / Cross-Cutting Hardcoded Content

### Images & Media (public directory)

| Category | Paths |
|----------|-------|
| Tower hero | `/treppantower-hero-banner.jpg` |
| Tower overview | `/treppan-tower-overview.webp` |
| Tower exterior | `/Treppan-Tower-exterior-{1-7}.webp` |
| Tower interior | `/Treppan-Tower-interior-{1-9}.webp` |
| Tower amenities | `/Treppan-Tower-amenities-{1-7}.webp` |
| Tower floor plans | `/treppan-tower-{1,2,3}-bed-{1-5}.webp` |
| Prive hero | `/treppan-living-prive-images/treppan-living-prive-hero.webp` |
| Prive hero alt | `/aminities-1.webp` |
| Prive exterior | 27 files in `/treppan-living-prive-images/exterior/*.webp` |
| Prive video | `/video/Treppan%20Living%20Privé%20-%20Fakhruddin%20Properties.mp4` |
| Prive SVG logo | `/treppan-living-prive-svg2.svg` |
| Prive resort image | `/john-treppan-living.webp` |
| Amenity icons (Tower) | `/aminities/*.svg` (14+ files) |
| Amenity icons (Prive) | `/New Icons/*.svg` (30+ files) |
| Location icons (Tower) | `/location/landmark/*.svg`, `/location/amenities/*.svg`, `/location/transport/*.svg` |
| Logos | `/fakhruddin-logo.webp`, `/fakhruddin-properties-logo.jpg`, `/fakhruddin-properties-logo-white.jpg` |
| Contact BG | `/modern-luxury-apartment-building-exterior-at-night.jpg` |
| PDFs | `/Treppan-Tower-Brochure.pdf`, `/Treppan-Living-Prive-Brochure.pdf`, `/Treppan-Tower-Colored-Floor-Plans.pdf` |
| Favicons | `/favicons/*` |

### Contact Details

| Detail | Value | Used In |
|--------|-------|---------|
| Phone | `800 5253` / `+9718005253` | header, footer, sticky-footer (all 3 variants) |
| WhatsApp | `https://wa.me/9718005253` | sticky-footer (all 3 variants) |

### Navigation Items

| Item | Link | Used In |
|------|------|---------|
| About Us | `#about` | header (all 3 variants) |
| Projects | `#projects` | header (all 3 variants) |
| Media Center | `#media` | header (all 3 variants) |
| Contact Us | `#contact` | header (all 3 variants) |

---

## 7. Bugs & Misconfigurations Found

### 🔴 Critical

1. **Prive CTA uses Tower brochure PDF**  
   - File: `components/treppan-living-prive/call-to-action.tsx` & `prive-components/call-to-action.tsx`  
   - Bug: `pdfUrl="/Treppan-Tower-Brochure.pdf"` instead of `"/Treppan-Living-Prive-Brochure.pdf"`  

2. **Prive floor-plans use Tower floor plan images**  
   - File: `components/treppan-living-prive/floor-plans.tsx` & `prive-components/floor-plans.tsx`  
   - Bug: All floor plan images reference `/treppan-tower-*-bed-*.webp` instead of Prive floor plans  
   - The "4 Bedroom" tab uses `/treppan-tower-3-bed-*.webp` images  

3. **Prive visual-tour interior images use Tower images**  
   - File: `components/treppan-living-prive/visual-tour.tsx` & `prive-components/visual-tour.tsx`  
   - Bug: Interior tab shows `/Treppan-Tower-interior-{1-9}.webp`  

### 🟡 Medium

4. **Download modals hardcode `Treppan-Tower-Brochure.pdf` as download filename**  
   - All download-brochure-modal*.tsx files in Prive use `link.download = 'Treppan-Tower-Brochure.pdf'`  
   - Should be dynamic based on pdfUrl parameter  

5. **Social media links are placeholder `#` in footer**  
   - All three footer variants have `href="#"` for Facebook, Instagram, LinkedIn, YouTube  

6. **HubSpot region inconsistency**  
   - Download modals use `region: "eu1"`  
   - Book meeting / register interest modals use `region: "na1"`  
   - Contact form uses no region (API direct submission)  

7. **Massive code duplication**  
   - `prive-components/` is a near-complete copy of `components/treppan-living-prive/`  
   - ~25 duplicated files with minor differences  

---

## 8. New Strapi Fields/Components Needed

### A. New Shared Components to Create

#### `shared.amenity-item`
```json
{
  "attributes": {
    "name": { "type": "string", "required": true },
    "icon": { "type": "media" },
    "iconName": { "type": "string" },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.gallery-image`
```json
{
  "attributes": {
    "image": { "type": "media", "required": true },
    "title": { "type": "string" },
    "subtitle": { "type": "string" },
    "description": { "type": "string" },
    "category": { "type": "enumeration", "enum": ["exterior", "interior", "amenities"] },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.location-item`
```json
{
  "attributes": {
    "name": { "type": "string", "required": true },
    "time": { "type": "string", "required": true },
    "distance": { "type": "string", "required": true },
    "iconName": { "type": "string" },
    "category": { "type": "enumeration", "enum": ["landmark", "amenity", "transport"] },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.floor-plan-type`
```json
{
  "attributes": {
    "tabLabel": { "type": "string", "required": true },
    "typeName": { "type": "string", "required": true },
    "areaRange": { "type": "string", "required": true },
    "images": { "type": "media", "multiple": true },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.service-item`
```json
{
  "attributes": {
    "title": { "type": "string", "required": true },
    "description": { "type": "text" },
    "iconName": { "type": "string" },
    "icon": { "type": "media" },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.feature-item`
```json
{
  "attributes": {
    "title": { "type": "string", "required": true },
    "description": { "type": "text" },
    "iconName": { "type": "string" },
    "icon": { "type": "media" },
    "order": { "type": "integer", "default": 0 }
  }
}
```

#### `shared.contact-info`
```json
{
  "attributes": {
    "phone": { "type": "string" },
    "phoneDisplay": { "type": "string" },
    "whatsappUrl": { "type": "string" },
    "email": { "type": "email" },
    "socialFacebook": { "type": "string" },
    "socialInstagram": { "type": "string" },
    "socialLinkedin": { "type": "string" },
    "socialYoutube": { "type": "string" }
  }
}
```

### B. Fields to Add to Existing Page Types

#### Add to `treppan-tower-page`:
```
amenities: { component: "shared.amenity-item", repeatable: true }
amenitiesSectionTitle: string
amenitiesBadge: string
visualTourHeading: string
visualTourImages: { component: "shared.gallery-image", repeatable: true }
ctaBadge: string
ctaHeading: string
ctaDescription1: text
ctaDescription2: text
ctaBrochurePdf: string
floorPlanHeading: string
floorPlanDescription: text
floorPlanTypes: { component: "shared.floor-plan-type", repeatable: true }
floorPlanPdf: string
locationHeading: string
locationDescription: text
locationItems: { component: "shared.location-item", repeatable: true }
locationMapEmbedUrl: text
locationDirectionsUrl: string
locationQuickStats: { component: "shared.stat-item", repeatable: true }
contactHeading: string
contactSubheading: string
contactBackgroundImage: media
stickyFooterText1: string
stickyFooterText2: string
stickyFooterText3: string
contactInfo: { component: "shared.contact-info" }
```

#### Add to `treppan-living-prive-page`:
```
heroVideo: media
heroBackgroundImage: media  
heroLogo: media
heroBrochurePdf: string
resortLivingEyebrow: string
resortLivingHeading: string
resortLivingDescriptions: richtext
resortLivingPrice: string
resortLivingFeatures: { component: "shared.feature-item", repeatable: true }
resortLivingStats: { component: "shared.stat-item", repeatable: true }
resortLivingImage: media
resortLivingBrochurePdf: string
livingFeatures: { component: "shared.feature-item", repeatable: true }
livingFeaturesHeading: string
livingFeaturesEyebrow: string
coreServices: { component: "shared.service-item", repeatable: true }
coreServicesHeading: string
coreServicesEyebrow: string
coreServicesDescription: text
alaCarteServices: { component: "shared.service-item", repeatable: true }
alaCarteHeading: string
alaCarteEyebrow: string
alaCarteDescription: text
alaCarteStats: { component: "shared.stat-item", repeatable: true }
amenities: { component: "shared.amenity-item", repeatable: true }
amenitiesSectionTitle: string
amenitiesBadge: string
amenitiesGallery: { component: "shared.gallery-image", repeatable: true }
amenitiesGalleryHeading: string
amenitiesGalleryDescription: text
visualTourHeading: string
visualTourImages: { component: "shared.gallery-image", repeatable: true }
ctaBadge: string
ctaHeading: string
ctaDescription1: text
ctaDescription2: text
ctaBrochurePdf: string
floorPlanHeading: string
floorPlanDescription: text
floorPlanTypes: { component: "shared.floor-plan-type", repeatable: true }
floorPlanPdf: string
locationHeading: string
locationDescription: text
locationItems: { component: "shared.location-item", repeatable: true }
locationMapEmbedUrl: text
locationDirectionsUrl: string
locationQuickStats: { component: "shared.stat-item", repeatable: true }
contactHeading: string
contactSubheading: string
contactBackgroundImage: media
stickyFooterText1: string
stickyFooterText2: string
stickyFooterText3: string
contactInfo: { component: "shared.contact-info" }
overviewEyebrow: string
overviewDescriptions: richtext
overviewPrice: string
overviewFeatureBoxes: { component: "shared.feature-item", repeatable: true }
```

### C. Global/Site-Wide Content Type (New)

Create a **`site-settings`** single type for shared content:

```
headerLogo: media
footerLogo: media  
stickyFooterLogo: media
phone: string
phoneDisplay: string
whatsappUrl: string
socialFacebook: string
socialInstagram: string
socialLinkedin: string
socialYoutube: string
navItems: JSON
hubspotPortalId: string
hubspotContactFormId: string
hubspotMeetingFormId: string
googleAdsConversionId: string
trustBadges: JSON
```

---

## 9. Priority Ranking

### P0 — Fix Bugs Now
1. Fix Prive CTA brochure PDF URL (`/Treppan-Tower-Brochure.pdf` → `/Treppan-Living-Prive-Brochure.pdf`)
2. Fix Prive floor plan images (Tower images used for Prive page)
3. Fix Prive interior images in visual tour (Tower images used)
4. Fix download filename hardcoding in Prive download modals

### P1 — High-Value CMS Migration (Most content edits will be here)
5. Location section → Strapi (landmarks, amenities, transport, map URL, quick stats)
6. Amenities lists → Strapi (14 Tower + 30 Prive items with icons)
7. Floor plans → Strapi (images, table data, tab labels)
8. Visual tour → Strapi (gallery images with categories)
9. CTA section → Strapi (heading, descriptions, badge, PDF URL)
10. Resort living / overview descriptions → Strapi (marketing copy that changes often)

### P2 — Medium-Value CMS Migration
11. Core services → Strapi (10 items)
12. À la carte services → Strapi (11 items)
13. Treppan Living Features → Strapi (8 items with descriptions)
14. Amenities gallery → Strapi (15 items with titles/descriptions)
15. Contact form config → Strapi (HubSpot IDs, headings)
16. Sticky footer content → Strapi (text lines, pricing)

### P3 — Low-Value / Global Settings
17. Header/footer content → Strapi site-settings (logos, nav items, social links, phone)
18. HubSpot & Google Ads IDs → Strapi site-settings
19. Trust badges → Strapi site-settings
20. Eliminate `prive-components/` duplication (share components with props)

---

*Generated: Comprehensive audit of all static content across 60+ component files and 16 Strapi schema files.*
