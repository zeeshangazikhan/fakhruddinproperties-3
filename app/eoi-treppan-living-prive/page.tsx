import type { Metadata } from "next"
import EoiTreppanClient from "./ClientPage"
import {
  HeroContent,
  OverviewContent,
  EOIFormContent,
  defaultHeroContent,
  defaultOverviewContent,
  defaultEOIFormContent,
} from "@/lib/strapi"

export const metadata: Metadata = {
  title: "Expression of Interest | Treppan Living Privé by Fakhruddin Properties",
  description: "Submit your Expression of Interest for Treppan Living Privé. Reserve your luxury wellness residence with flexible payment options and priority unit allocation.",
  themeColor: "#ffffff",
};


export default function Page() {
  return <EoiTreppanClient />
}
