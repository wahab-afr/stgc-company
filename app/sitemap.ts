import type { MetadataRoute } from "next"
import { getContent } from "@/lib/content"

// always list the latest services and projects
export const dynamic = "force-dynamic"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { services, projects } = await getContent()
  const paths = ["/", ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/projects/${p.slug}`), "/privacy", "/terms", "/cookies"]
  return paths.map((path) => ({ url: `https://www.stgcuae.com${path}` }))
}
