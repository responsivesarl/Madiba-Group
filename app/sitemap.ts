import type { MetadataRoute } from "next";
import { createAdminClient } from "@/lib/supabase";
import { PROJECTS_DATA } from "@/app/(site)/projets/_data";
import { PROPERTIES_DATA } from "@/app/(site)/opportunites/_data";
import { ARTICLES_DATA } from "@/app/(site)/actualites/_data";

const BASE = "https://madiba-group.com";

const STATIC_ROUTES: MetadataRoute.Sitemap = [
  { url: BASE,                    changeFrequency: "weekly",  priority: 1    },
  { url: `${BASE}/a-propos`,      changeFrequency: "monthly", priority: 0.8  },
  { url: `${BASE}/services`,      changeFrequency: "monthly", priority: 0.9  },
  { url: `${BASE}/projets`,       changeFrequency: "weekly",  priority: 0.9  },
  { url: `${BASE}/opportunites`,  changeFrequency: "daily",   priority: 0.9  },
  { url: `${BASE}/actualites`,    changeFrequency: "daily",   priority: 0.8  },
  { url: `${BASE}/contact`,       changeFrequency: "monthly", priority: 0.7  },
];

const SERVICE_SLUGS = [
  "promotion-immobiliere",
  "vente-de-biens",
  "gestion-locative",
  "construction-btp",
  "conseil-immobilier",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const serviceRoutes: MetadataRoute.Sitemap = SERVICE_SLUGS.map((slug) => ({
    url: `${BASE}/services/${slug}`,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  // Try to fetch live slugs from Supabase, fall back to static data
  let projectRoutes: MetadataRoute.Sitemap = PROJECTS_DATA.map((p) => ({
    url: `${BASE}/projets/${p.slug}`,
    lastModified: p.updated_at,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  let propertyRoutes: MetadataRoute.Sitemap = PROPERTIES_DATA.map((p) => ({
    url: `${BASE}/opportunites/${p.slug}`,
    changeFrequency: "daily",
    priority: 0.8,
  }));

  let articleRoutes: MetadataRoute.Sitemap = ARTICLES_DATA.filter(
    (a) => a.published
  ).map((a) => ({
    url: `${BASE}/actualites/${a.slug}`,
    lastModified: a.published_at,
    changeFrequency: "weekly",
    priority: 0.65,
  }));

  try {
    const supabase = createAdminClient();
    const [projects, properties, articles] = await Promise.all([
      supabase.from("projects").select("slug, updated_at"),
      supabase.from("properties").select("slug"),
      supabase.from("articles").select("slug, published_at").eq("published", true),
    ]);

    if (projects.data?.length) {
      projectRoutes = projects.data.map((p) => ({
        url: `${BASE}/projets/${p.slug}`,
        lastModified: p.updated_at as string | undefined,
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    }

    if (properties.data?.length) {
      propertyRoutes = properties.data.map((p) => ({
        url: `${BASE}/opportunites/${p.slug}`,
        changeFrequency: "daily",
        priority: 0.8,
      }));
    }

    if (articles.data?.length) {
      articleRoutes = articles.data.map((a) => ({
        url: `${BASE}/actualites/${a.slug}`,
        lastModified: a.published_at as string | undefined,
        changeFrequency: "weekly",
        priority: 0.65,
      }));
    }
  } catch {
    // Supabase not available during build — using static fallback above
  }

  return [
    ...STATIC_ROUTES,
    ...serviceRoutes,
    ...projectRoutes,
    ...propertyRoutes,
    ...articleRoutes,
  ];
}
