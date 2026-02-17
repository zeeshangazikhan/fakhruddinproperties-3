import type { Metadata } from "next"
import TreppanLivingPriveClientPage from "./ClientPage"

export const metadata: Metadata = {
  title: "Treppan Living Privé | Luxury Wellness Residence by Fakhruddin Properties",
  description: "A fully serviced wellness residence designed for balanced living, smart-home ease, and everyday comfort near the beach. Explore amenities, floor plans, and available units.",
  themeColor: "#ffffff",
};

export default function TreppanLivingPriveLanding() {
  return <TreppanLivingPriveClientPage />
}
