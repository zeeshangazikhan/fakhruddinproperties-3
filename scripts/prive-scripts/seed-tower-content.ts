import {
  defaultTowerHeroContent,
  defaultTowerOverviewContent,
} from "../../lib/tower-strapi";

const STRAPI_URL = "http://localhost:1337";

async function seedTowerContent(apiToken: string) {
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiToken}`,
  };

  console.log("Seeding Treppan Tower content...\n");

  try {
    const heroRes = await fetch(`${STRAPI_URL}/api/tower-hero`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ data: defaultTowerHeroContent }),
    });

    if (!heroRes.ok) {
      console.error("Tower Hero error:", await heroRes.text());
    } else {
      await fetch(`${STRAPI_URL}/api/tower-hero`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          data: { ...defaultTowerHeroContent, publishedAt: new Date().toISOString() },
        }),
      });
      console.log("Tower Hero seeded and published");
    }
  } catch (error) {
    console.error("Tower Hero error:", error);
  }

  try {
    const overviewRes = await fetch(`${STRAPI_URL}/api/tower-overview`, {
      method: "PUT",
      headers,
      body: JSON.stringify({ data: defaultTowerOverviewContent }),
    });

    if (!overviewRes.ok) {
      console.error("Tower Overview error:", await overviewRes.text());
    } else {
      await fetch(`${STRAPI_URL}/api/tower-overview`, {
        method: "PUT",
        headers,
        body: JSON.stringify({
          data: { ...defaultTowerOverviewContent, publishedAt: new Date().toISOString() },
        }),
      });
      console.log("Tower Overview seeded and published");
    }
  } catch (error) {
    console.error("Tower Overview error:", error);
  }

  console.log("\nDone.");
}

const apiToken = process.argv[2] || process.env.STRAPI_API_TOKEN;

if (!apiToken) {
  console.log("Pass STRAPI API token: npx tsx scripts/prive-scripts/seed-tower-content.ts YOUR_API_TOKEN");
} else {
  seedTowerContent(apiToken);
}
