import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { services } from "@/data/services";

export const dynamic = "force-static";

// Only pages that are finished and linked from the site. The placeholder
// /services/ page and any service without a full description are left out.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about/", "/pricing/", "/contact/", "/privacy/", "/terms/"];
  const servicePages = services
    .filter((s) => s.detail)
    .map((s) => `/services/${s.slug}/`);

  return [...pages, ...servicePages].map((path) => ({
    url: `${SITE_URL}${path}`,
  }));
}
