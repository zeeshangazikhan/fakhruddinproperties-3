import type { Core } from "@strapi/strapi"
import {
  TREPPAN_LIVING_PRIVE_PAGE_SEED,
  EOI_TREPPAN_LIVING_PRIVE_PAGE_SEED,
  TREPPAN_TOWER_PAGE_SEED,
} from "./seed-data"

const PUBLIC_ACTIONS = [
  "api::treppan-living-prive-page.treppan-living-prive-page.find",
  "api::eoi-treppan-living-prive-page.eoi-treppan-living-prive-page.find",
  "api::treppan-tower-page.treppan-tower-page.find",
]

async function ensureSingleTypeSeed(strapi: Core.Strapi, uid: string, data: Record<string, unknown>) {
  const documents = (strapi as any).documents(uid)

  // Delete existing data first (schema may have changed)
  try {
    const existing = await documents.findFirst()
    if (existing) {
      await documents.delete({ documentId: existing.documentId })
    }
  } catch (e) {
    // Ignore errors if no data exists
  }

  await documents.create({
    data,
    status: "published",
  })
  strapi.log.info(`Seeded ${uid} with published data`)
}

export default {
  register() {},
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    // Set up public API permissions
    const publicRole = await strapi.db.query("plugin::users-permissions.role").findOne({
      where: { type: "public" },
    })

    if (publicRole) {
      for (const action of PUBLIC_ACTIONS) {
        const permission = await strapi.db.query("plugin::users-permissions.permission").findOne({
          where: {
            action,
            role: publicRole.id,
          },
        })

        if (!permission) {
          await strapi.db.query("plugin::users-permissions.permission").create({
            data: {
              action,
              role: publicRole.id,
              enabled: true,
            },
          })
          continue
        }

        if (!permission.enabled) {
          await strapi.db.query("plugin::users-permissions.permission").update({
            where: { id: permission.id },
            data: { enabled: true },
          })
        }
      }
    } else {
      strapi.log.warn("Public role not found. Skipping API permission setup.")
    }

    // Seed all three page types
    await ensureSingleTypeSeed(
      strapi,
      "api::treppan-living-prive-page.treppan-living-prive-page",
      TREPPAN_LIVING_PRIVE_PAGE_SEED,
    )
    await ensureSingleTypeSeed(
      strapi,
      "api::eoi-treppan-living-prive-page.eoi-treppan-living-prive-page",
      EOI_TREPPAN_LIVING_PRIVE_PAGE_SEED,
    )
    await ensureSingleTypeSeed(
      strapi,
      "api::treppan-tower-page.treppan-tower-page",
      TREPPAN_TOWER_PAGE_SEED,
    )
  },
}
