import type { MetadataRoute } from "next"
import { company } from "@/data/nexstack"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${company.url}/sitemap.xml`,
  }
}
